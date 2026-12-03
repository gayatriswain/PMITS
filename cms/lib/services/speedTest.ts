import "server-only";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { z } from "zod";
import { HttpError } from "@/lib/api";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, hmac } from "@/lib/security";
import { pagespeedKey } from "./integrations";

/**
 * Website speed checker (web-hosting page): runs Google PageSpeed Insights v5 for a public URL and
 * returns a compact report. Every number comes from Google's response; what Google doesn't return
 * is null (shown as N/A). Results are cached for a few minutes per URL + device.
 */

const PSI = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const TIMEOUT_MS = 100_000;
const CACHE_MS = 10 * 60_000;
const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"] as const;

const input = z.object({
  url: z.string().trim().min(3, "Enter your website address.").max(2000, "That address is too long."),
  strategy: z.enum(["mobile", "desktop"]).default("mobile"),
});

/* ------------------------------ URL safety ------------------------------ */

function privateIPv4(ip: string) {
  const [a, b] = ip.split(".").map(Number);
  return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) || (a === 198 && (b === 18 || b === 19)) || a >= 224;
}
function privateIP(ip: string) {
  if (isIP(ip) === 4) return privateIPv4(ip);
  const v = ip.toLowerCase();
  if (v.startsWith("::ffff:")) return privateIPv4(v.slice(7));
  return v === "::" || v === "::1" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80") || v.startsWith("ff");
}

/** A public http(s) website address, normalised ("yoursite.com" -> "https://yoursite.com/"). */
export async function publicUrl(raw: string): Promise<string> {
  const bad = () => new HttpError(400, "Please enter a valid public website address, e.g. yoursite.com");
  let s = raw.trim();
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = `https://${s}`;
  let u: URL;
  try {
    u = new URL(s);
  } catch {
    throw bad();
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") throw bad();
  if (u.username || u.password) throw bad();
  if (u.port && !["80", "443"].includes(u.port)) throw new HttpError(400, "Please enter the website address without a port number.");
  const host = u.hostname.toLowerCase().replace(/\.$/, "");
  if (isIP(host.replace(/^\[|\]$/g, ""))) throw new HttpError(400, "Please enter the website's domain name, not an IP address.");
  if (!host.includes(".") || /(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|example|invalid)$/.test(host) || !/^[a-z0-9.-]+$/.test(host)) throw bad();
  // the domain must resolve to public addresses only
  let addrs: { address: string }[] = [];
  try {
    addrs = await lookup(host, { all: true });
  } catch {
    throw new HttpError(400, "We couldn't find that website. Please check the address and try again.");
  }
  if (!addrs.length || addrs.some((a) => privateIP(a.address))) throw new HttpError(400, "This address can't be tested. Please enter a public website.");
  u.hash = "";
  return u.toString();
}

/* ------------------------------ report ------------------------------ */

type Audit = { id: string; title?: string; description?: string; score?: number | null; scoreDisplayMode?: string; displayValue?: string; numericValue?: number; details?: { type?: string; overallSavingsMs?: number; overallSavingsBytes?: number } };
type Category = { id: string; title: string; score: number | null; auditRefs: { id: string; group?: string; weight?: number }[] };
type Field = { percentile?: number; category?: string };
type Psi = {
  id?: string;
  lighthouseResult?: {
    finalUrl?: string; finalDisplayedUrl?: string; fetchTime?: string; lighthouseVersion?: string;
    runWarnings?: string[];
    categories?: Record<string, Category>;
    audits?: Record<string, Audit>;
    runtimeError?: { code?: string; message?: string };
  };
  loadingExperience?: { metrics?: Record<string, Field>; overall_category?: string; origin_fallback?: boolean };
  originLoadingExperience?: { metrics?: Record<string, Field>; overall_category?: string };
  error?: { code?: number; message?: string; errors?: { reason?: string }[] };
};

const score100 = (s: number | null | undefined) => (typeof s === "number" ? Math.round(s * 100) : null);
const text = (s: string | undefined, max = 600) => (s ?? "").slice(0, max);

/** Lab metrics from Lighthouse (this test run). */
const LAB = [
  ["fcp", "first-contentful-paint", "First Contentful Paint"],
  ["lcp", "largest-contentful-paint", "Largest Contentful Paint"],
  ["tbt", "total-blocking-time", "Total Blocking Time"],
  ["cls", "cumulative-layout-shift", "Cumulative Layout Shift"],
  ["si", "speed-index", "Speed Index"],
  ["ttfb", "server-response-time", "Server Response Time (TTFB)"],
] as const;

/** Field data (real Chrome users over the last 28 days), when Google has enough of it. */
const FIELD = [
  ["lcp", "LARGEST_CONTENTFUL_PAINT_MS", "Largest Contentful Paint", "ms"],
  ["inp", "INTERACTION_TO_NEXT_PAINT", "Interaction to Next Paint", "ms"],
  ["cls", "CUMULATIVE_LAYOUT_SHIFT_SCORE", "Cumulative Layout Shift", "cls"],
  ["fcp", "FIRST_CONTENTFUL_PAINT_MS", "First Contentful Paint", "ms"],
  ["ttfb", "EXPERIMENTAL_TIME_TO_FIRST_BYTE", "Time to First Byte", "ms"],
] as const;

function auditItem(a: Audit) {
  return {
    id: a.id,
    title: text(a.title, 200),
    description: text(a.description),
    displayValue: a.displayValue ? text(a.displayValue, 120) : null,
    score: score100(a.score),
    savingsMs: typeof a.details?.overallSavingsMs === "number" ? Math.round(a.details.overallSavingsMs) : null,
    savingsBytes: typeof a.details?.overallSavingsBytes === "number" ? Math.round(a.details.overallSavingsBytes) : null,
  };
}

function normalize(data: Psi, strategy: string, testedUrl: string) {
  const lh = data.lighthouseResult ?? {};
  const audits = lh.audits ?? {};
  const categories = CATEGORIES.map((id) => {
    const c = lh.categories?.[id];
    if (!c) return { id, title: id, score: null, failed: [], passed: [], opportunities: [], diagnostics: [] };
    const refs = c.auditRefs.map((r) => ({ ref: r, a: audits[r.id] })).filter((x) => x.a);
    // scored audits only: "notApplicable", "manual" and "informative" audits carry no pass/fail
    const scored = refs.filter(({ a }) => a.score !== null && a.score !== undefined && ["binary", "numeric", "metricSavings"].includes(a.scoreDisplayMode ?? ""));
    const isMetric = (r: { group?: string }) => r.group === "metrics";
    const failed = scored.filter(({ a, ref }) => !isMetric(ref) && (a.score ?? 1) < 0.9).map(({ a }) => auditItem(a));
    const passed = scored.filter(({ a, ref }) => !isMetric(ref) && (a.score ?? 0) >= 0.9).map(({ a }) => ({ id: a.id, title: text(a.title, 200) }));
    const opportunities = id === "performance"
      ? failed.filter((f) => (f.savingsMs ?? 0) > 0 || audits[f.id]?.details?.type === "opportunity").sort((x, y) => (y.savingsMs ?? 0) - (x.savingsMs ?? 0))
      : [];
    const diagnostics = id === "performance" ? failed.filter((f) => !opportunities.includes(f)) : [];
    return { id, title: c.title, score: score100(c.score), failed: id === "performance" ? [] : failed, passed, opportunities, diagnostics };
  });
  const lab = LAB.map(([key, audit, label]) => {
    const a = audits[audit];
    return { key, label, value: typeof a?.numericValue === "number" ? a.numericValue : null, display: a?.displayValue ? text(a.displayValue, 60) : null, score: score100(a?.score) };
  });
  const exp = data.loadingExperience?.metrics ? data.loadingExperience : data.originLoadingExperience?.metrics ? { ...data.originLoadingExperience, origin_fallback: true } : null;
  const field = exp?.metrics
    ? FIELD.map(([key, metric, label, unit]) => {
        const m = exp.metrics?.[metric];
        const value = typeof m?.percentile === "number" ? (unit === "cls" ? m.percentile / 100 : m.percentile) : null;
        return { key, label, value, unit, category: m?.category ?? null };
      })
    : null;
  return {
    url: testedUrl,
    finalUrl: lh.finalDisplayedUrl || lh.finalUrl || testedUrl,
    strategy,
    fetchedAt: lh.fetchTime ?? new Date().toISOString(),
    lighthouseVersion: lh.lighthouseVersion ?? null,
    warnings: (lh.runWarnings ?? []).slice(0, 5).map((w) => text(w, 300)),
    scores: Object.fromEntries(categories.map((c) => [c.id, c.score])) as Record<(typeof CATEGORIES)[number], number | null>,
    lab,
    field: field ? { overall: exp?.overall_category ?? null, originFallback: Boolean((exp as { origin_fallback?: boolean })?.origin_fallback), metrics: field } : null,
    categories,
  };
}

export type SpeedReport = ReturnType<typeof normalize>;

/* ------------------------------ run ------------------------------ */

const cache = new Map<string, { at: number; report: SpeedReport }>();
const running = new Map<string, Promise<SpeedReport>>();

function friendlyError(status: number, data: Psi, hasKey: boolean): HttpError {
  const msg = data.error?.message ?? "";
  const reason = data.error?.errors?.[0]?.reason ?? "";
  if (status === 429 || /quota|rateLimit/i.test(reason + msg)) {
    if (!hasKey) {
      console.warn("[speed-test] No Google PageSpeed API key: add one in Admin -> Settings -> Integrations (or GOOGLE_PAGESPEED_API_KEY).");
      return new HttpError(503, "The speed checker isn't available right now. Please try again later.");
    }
    return new HttpError(503, "The speed checker is very busy right now. Please try again in a few minutes.");
  }
  if (status === 400 && /FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|DNS_FAILURE|NO_FCP|NOT_HTML|INVALID_URL|PROTOCOL_TIMEOUT|DOCUMENT_REQUEST/i.test(msg)) {
    return new HttpError(422, "We couldn't load that website for testing. Please check that the address is correct and the site is online.");
  }
  if (status === 400 || status === 403) {
    console.error("[speed-test] PageSpeed refused the request:", status, reason, msg.slice(0, 300));
    return new HttpError(502, "The speed checker isn't available right now. Please try again later.");
  }
  console.error("[speed-test] PageSpeed error:", status, msg.slice(0, 300));
  return new HttpError(502, "We couldn't complete the speed test. Please try again.");
}

async function runPsi(url: string, strategy: string): Promise<SpeedReport> {
  const key = await pagespeedKey();
  const qs = new URLSearchParams({ url, strategy });
  for (const c of CATEGORIES) qs.append("category", c.toUpperCase().replace("-", "_"));
  if (key) qs.set("key", key);
  let res: Response;
  try {
    res = await fetch(`${PSI}?${qs}`, { signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
  } catch (e) {
    if ((e as Error).name === "TimeoutError" || (e as Error).name === "AbortError") {
      throw new HttpError(504, "The test took too long. Large or slow websites sometimes do - please try again.");
    }
    throw new HttpError(502, "We couldn't reach the speed checking service. Please try again.");
  }
  const data = (await res.json().catch(() => ({}))) as Psi;
  if (!res.ok || data.error) throw friendlyError(res.status, data, Boolean(key));
  if (data.lighthouseResult?.runtimeError?.code && data.lighthouseResult.runtimeError.code !== "NO_ERROR") {
    throw new HttpError(422, "We couldn't load that website for testing. Please check that the address is correct and the site is online.");
  }
  return normalize(data, strategy, url);
}

export async function speedTest(req: Request, body: unknown): Promise<{ report: SpeedReport; cached: boolean }> {
  const { url: raw, strategy } = input.parse(body);
  const url = await publicUrl(raw);
  const id = `${strategy}|${url}`;
  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < CACHE_MS) return { report: hit.report, cached: true };
  // same test already running (double click, two tabs): wait for it instead of starting another
  const inFlight = running.get(id);
  if (inFlight) return { report: await inFlight, cached: false };
  // each visitor: 6 new tests per 10 minutes and 40 per day
  const who = hmac(clientIp(req)).slice(0, 24);
  await rateLimit(`speed:${who}`, 6, 600);
  await rateLimit(`speed-day:${who}`, 40, 86_400);
  const job = runPsi(url, strategy);
  running.set(id, job);
  try {
    const report = await job;
    cache.set(id, { at: Date.now(), report });
    if (cache.size > 300) cache.delete(cache.keys().next().value as string);
    return { report, cached: false };
  } finally {
    running.delete(id);
  }
}
