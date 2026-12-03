/**
 * Client for the website speed checker (CMS `POST /api/speed-test`, Google PageSpeed Insights).
 * The Google API key stays on the CMS server; the browser only sends the URL and device.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type Strategy = "mobile" | "desktop";
export type CategoryId = "performance" | "accessibility" | "best-practices" | "seo";

export type AuditItem = {
  id: string;
  title: string;
  description: string;
  displayValue: string | null;
  score: number | null;
  savingsMs: number | null;
  savingsBytes: number | null;
};

export type SpeedReport = {
  url: string;
  finalUrl: string;
  strategy: Strategy;
  fetchedAt: string;
  lighthouseVersion: string | null;
  warnings: string[];
  scores: Record<CategoryId, number | null>;
  /** Lighthouse lab metrics of this run */
  lab: { key: string; label: string; value: number | null; display: string | null; score: number | null }[];
  /** Chrome UX Report (real users, last 28 days); null when Google has no data for the site */
  field: null | {
    overall: string | null;
    originFallback: boolean;
    metrics: { key: string; label: string; value: number | null; unit: "ms" | "cls"; category: string | null }[];
  };
  categories: {
    id: CategoryId;
    title: string;
    score: number | null;
    failed: AuditItem[];
    passed: { id: string; title: string }[];
    opportunities: AuditItem[];
    diagnostics: AuditItem[];
  }[];
};

export type SpeedResult = { ok: true; report: SpeedReport } | { ok: false; error: string };

/** A quick check before calling the server (the server validates again, strictly). */
export function looksLikeUrl(v: string) {
  const s = v.trim();
  return s.length > 3 && !/\s/.test(s) && /^(https?:\/\/)?[^/\s]+\.[^/\s]{2,}/i.test(s);
}

export async function runSpeedTest(url: string, strategy: Strategy, signal?: AbortSignal): Promise<SpeedResult> {
  try {
    const res = await fetch(`${API_URL}/api/speed-test`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: url.trim(), strategy }),
      signal: signal ?? AbortSignal.timeout(130_000),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string; data?: { report: SpeedReport } };
    if (!res.ok || !json.success || !json.data?.report) return { ok: false, error: json.message || "We couldn't complete the speed test. Please try again." };
    return { ok: true, report: json.data.report };
  } catch (e) {
    if ((e as Error).name === "TimeoutError") return { ok: false, error: "The test took too long. Please try again." };
    if ((e as Error).name === "AbortError") return { ok: false, error: "The test was cancelled." };
    return { ok: false, error: "Could not reach the server. Please check your connection and try again." };
  }
}
