"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronDown, Clock, Gauge, Info, Lightbulb, Monitor, RefreshCw, Smartphone, Users, Wrench, XCircle } from "lucide-react";
import type { AuditItem, SpeedReport as Report, Strategy } from "@/lib/speedTest";

/**
 * Result of the website speed checker, shown under the "Check Your Website Speed" banner.
 * Everything is taken from Google PageSpeed Insights; missing values show as N/A.
 */

const TEAL = "#0f766e";
const INK = "#0f2923";

/** Google's colour bands: 90-100 good, 50-89 needs improvement, 0-49 poor. */
function tone(score: number | null | undefined) {
  if (score === null || score === undefined) return { color: "#94a3b8", soft: "#f1f5f9", label: "N/A" };
  if (score >= 90) return { color: "#0d9f6e", soft: "#e7f8f1", label: "Good" };
  if (score >= 50) return { color: "#e67e00", soft: "#fff4e5", label: "Needs improvement" };
  return { color: "#e5383b", soft: "#fdecec", label: "Poor" };
}
/** Chrome UX Report categories */
const FIELD_TONE: Record<string, { color: string; soft: string; label: string }> = {
  FAST: { color: "#0d9f6e", soft: "#e7f8f1", label: "Good" },
  AVERAGE: { color: "#e67e00", soft: "#fff4e5", label: "Needs improvement" },
  SLOW: { color: "#e5383b", soft: "#fdecec", label: "Poor" },
};

const fmtMs = (v: number | null) => (v === null ? "N/A" : v >= 1000 ? `${(v / 1000).toFixed(1)} s` : `${Math.round(v)} ms`);
const fmtField = (v: number | null, unit: "ms" | "cls") => (v === null ? "N/A" : unit === "cls" ? v.toFixed(2) : fmtMs(v));

/** Lighthouse descriptions: plain text with [links](https://…) and `code`. Rendered as React, never as HTML. */
function Desc({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)|`([^`]+)`/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer nofollow" className="font-medium text-[#0f766e] underline underline-offset-2">{m[1]}</a>);
    else parts.push(<code key={m.index} className="rounded bg-slate-100 px-1 py-0.5 text-[12px] text-slate-700">{m[3]}</code>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <p className="text-[13px] leading-relaxed text-slate-600">{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</p>;
}

function Ring({ score, size = 96, label }: { score: number | null; size?: number; label: string }) {
  const t = tone(score);
  const r = size / 2 - 7;
  const c = 2 * Math.PI * r;
  const pct = score ?? 0;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill={t.soft} stroke="#e2e8f0" strokeWidth={6} />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={t.color}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (c * pct) / 100 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-[26px] font-black" style={{ color: t.color }}>
          {score ?? "N/A"}
        </span>
      </div>
      <span className="text-center text-[13px] font-bold" style={{ color: INK }}>{label}</span>
    </div>
  );
}

function Panel({ title, icon, note, children }: { title: string; icon: ReactNode; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-[24px] border border-slate-200/70 bg-white p-5 shadow-[0_10px_40px_-24px_rgba(15,41,35,0.25)] sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-2.5 text-[17px] font-black" style={{ color: INK }}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#e2f8f5] text-[#0f766e]">{icon}</span>
          {title}
        </h4>
        {note}
      </div>
      {children}
    </section>
  );
}

function AuditRow({ a, kind }: { a: AuditItem; kind: "opportunity" | "issue" }) {
  const t = tone(a.score);
  const saving = a.savingsMs && a.savingsMs > 0 ? `Save ~${fmtMs(a.savingsMs)}` : a.displayValue;
  return (
    <details className="group rounded-2xl border border-slate-100 bg-[#fafcfb] transition open:bg-white open:shadow-sm">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3">
        {kind === "opportunity" ? (
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: t.color }} />
        ) : (
          <XCircle className="h-4 w-4 shrink-0" style={{ color: t.color }} />
        )}
        <span className="min-w-0 flex-1 text-[14px] font-semibold text-slate-800">{a.title}</span>
        {saving && <span className="hidden shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-bold sm:inline" style={{ background: t.soft, color: t.color }}>{saving}</span>}
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
      </summary>
      <div className="space-y-2 px-4 pb-4 pl-10">
        {saving && <p className="text-[12px] font-bold sm:hidden" style={{ color: t.color }}>{saving}</p>}
        <Desc text={a.description} />
      </div>
    </details>
  );
}

const STAGES = [
  [0, "Connecting to website"],
  [5, "Running performance analysis"],
  [18, "Checking SEO and accessibility"],
  [32, "Preparing your report"],
] as const;

function Loading({ url, strategy }: { url: string; strategy: Strategy }) {
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const stage = [...STAGES].reverse().find(([at]) => secs >= at)![1];
  return (
    <div className="flex flex-col items-center gap-5 rounded-[24px] border border-[#ccf0e8] bg-white px-6 py-12 text-center shadow-[0_10px_40px_-24px_rgba(15,41,35,0.25)]">
      <div className="relative h-16 w-16">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#10b981]/20" />
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[#e2f8f5] text-[#0f766e]">
          <Gauge className="h-7 w-7 animate-pulse" />
        </span>
      </div>
      <div>
        <AnimatePresence mode="wait">
          <motion.p key={stage} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="text-[17px] font-black" style={{ color: INK }}>
            {stage}…
          </motion.p>
        </AnimatePresence>
        <p className="mt-1 max-w-md break-all text-[13px] text-slate-500">
          Testing <b className="text-slate-700">{url}</b> on {strategy === "mobile" ? "mobile" : "desktop"} with Google PageSpeed Insights
        </p>
      </div>
      <p className="flex items-center gap-1.5 text-[12px] text-slate-400">
        <Clock className="h-3.5 w-3.5" /> {secs}s - a full test usually takes 20-60 seconds
      </p>
    </div>
  );
}

export type SpeedState =
  | { status: "idle" }
  | { status: "loading"; url: string; strategy: Strategy }
  | { status: "error"; message: string; url: string; strategy: Strategy }
  | { status: "done"; report: Report };

export default function SpeedReport({
  state,
  strategy,
  onStrategy,
  onRetry,
}: {
  state: SpeedState;
  strategy: Strategy;
  onStrategy: (s: Strategy) => void;
  onRetry: () => void;
}) {
  const busy = state.status === "loading";
  return (
    <AnimatePresence>
      {state.status !== "idle" && (
        <motion.div
          key="speed-report"
          id="speed-report"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-8 scroll-mt-28 space-y-6"
          aria-live="polite"
        >
          {/* device switch + test again */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0f766e]">Speed report</p>
              {state.status === "done" && (
                <p className="truncate text-[14px] text-slate-600">
                  <a href={state.report.finalUrl} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-slate-800 hover:text-[#0f766e]">{state.report.finalUrl}</a>
                  <span className="text-slate-400"> · {new Date(state.report.fetchedAt).toLocaleString()}</span>
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-full bg-[#e2f8f5] p-1" role="tablist" aria-label="Device">
                {(["mobile", "desktop"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="tab"
                    aria-selected={strategy === s}
                    disabled={busy}
                    onClick={() => onStrategy(s)}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-bold transition disabled:cursor-not-allowed ${strategy === s ? "bg-white text-[#0f766e] shadow-sm" : "text-slate-500 hover:text-[#0f2923]"}`}
                  >
                    {s === "mobile" ? <Smartphone className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
                    {s === "mobile" ? "Mobile" : "Desktop"}
                  </button>
                ))}
              </div>
              {state.status === "done" && (
                <button type="button" onClick={onRetry} className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-bold text-slate-600 transition hover:border-[#0f766e]/40 hover:text-[#0f766e]">
                  <RefreshCw className="h-3.5 w-3.5" /> Test again
                </button>
              )}
            </div>
          </div>

          {state.status === "loading" && <Loading key={`${state.url}|${state.strategy}`} url={state.url} strategy={state.strategy} />}

          {state.status === "error" && (
            <div className="flex flex-col items-center gap-3 rounded-[24px] border border-rose-100 bg-white px-6 py-10 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-50 text-rose-500"><AlertTriangle className="h-6 w-6" /></span>
              <p className="max-w-lg text-[15px] font-semibold text-slate-800">{state.message}</p>
              <button type="button" onClick={onRetry} className="mt-1 flex items-center gap-2 rounded-full bg-[#0f766e] px-5 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#0d645e]">
                <RefreshCw className="h-4 w-4" /> Try again
              </button>
            </div>
          )}

          {state.status === "done" && <Results report={state.report} />}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Results({ report }: { report: Report }) {
  const cat = (id: string) => report.categories.find((c) => c.id === id);
  const perf = cat("performance");
  const others = report.categories.filter((c) => c.id !== "performance");
  return (
    <div className="space-y-6">
      {/* scores */}
      <section className="rounded-[24px] border border-slate-200/70 bg-white p-6 shadow-[0_10px_40px_-24px_rgba(15,41,35,0.25)] sm:p-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {report.categories.map((c) => (
            <Ring key={c.id} score={c.score} label={c.title} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-slate-100 pt-4 text-[12px] text-slate-500">
          {[["0-49", "#e5383b"], ["50-89", "#e67e00"], ["90-100", "#0d9f6e"]].map(([r, c]) => (
            <span key={r} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} /> {r}</span>
          ))}
        </div>
      </section>

      {/* core web vitals (real users) */}
      <Panel
        title="Core Web Vitals"
        icon={<Users className="h-4 w-4" />}
        note={
          report.field?.overall ? (
            <span className="rounded-full px-3 py-1 text-[12px] font-bold" style={{ background: report.field.overall === "FAST" ? "#e7f8f1" : "#fdecec", color: report.field.overall === "FAST" ? "#0d9f6e" : "#e5383b" }}>
              Assessment: {report.field.overall === "FAST" ? "Passed" : "Failed"}
            </span>
          ) : null
        }
      >
        {report.field ? (
          <>
            <p className="mb-4 text-[13px] text-slate-500">
              How real Chrome visitors experienced {report.field.originFallback ? "this whole website" : "this page"} over the last 28 days.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {report.field.metrics.map((m) => {
                const t = (m.category && FIELD_TONE[m.category]) || { color: "#94a3b8", soft: "#f1f5f9", label: "N/A" };
                return (
                  <div key={m.key} className="rounded-2xl p-4" style={{ background: t.soft }}>
                    <p className="text-[12px] font-semibold text-slate-600">{m.label}</p>
                    <p className="mt-1 text-[22px] font-black" style={{ color: t.color }}>{fmtField(m.value, m.unit)}</p>
                    <p className="text-[11px] font-bold" style={{ color: t.color }}>{t.label}</p>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <p className="flex items-start gap-2 rounded-2xl bg-slate-50 p-4 text-[13px] text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            Google doesn&apos;t have enough real-visitor data (Chrome UX Report) for this website yet, so Core Web Vitals from real users are N/A. The lab measurements below come from this test.
          </p>
        )}
      </Panel>

      {/* lab metrics */}
      <Panel title="Performance metrics" icon={<Gauge className="h-4 w-4" />} note={<span className="text-[12px] text-slate-400">Measured in this test ({report.strategy})</span>}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {report.lab.map((m) => {
            const t = tone(m.score);
            return (
              <div key={m.key} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-4">
                <span className="h-9 w-1.5 shrink-0 rounded-full" style={{ background: t.color }} />
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-slate-500">{m.label}</p>
                  <p className="text-[20px] font-black" style={{ color: INK }}>{m.display ?? "N/A"}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      {/* opportunities + diagnostics */}
      {perf && (perf.opportunities.length > 0 || perf.diagnostics.length > 0) && (
        <Panel title="How to make it faster" icon={<Lightbulb className="h-4 w-4" />} note={<span className="text-[12px] text-slate-400">Click a row for details</span>}>
          {perf.opportunities.length > 0 && (
            <>
              <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-slate-400">Opportunities</p>
              <div className="mb-5 space-y-2">{perf.opportunities.map((a) => <AuditRow key={a.id} a={a} kind="opportunity" />)}</div>
            </>
          )}
          {perf.diagnostics.length > 0 && (
            <>
              <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-slate-400">Diagnostics</p>
              <div className="space-y-2">{perf.diagnostics.map((a) => <AuditRow key={a.id} a={a} kind="opportunity" />)}</div>
            </>
          )}
        </Panel>
      )}

      {/* accessibility, best practices, SEO */}
      <Panel title="Accessibility, best practices & SEO" icon={<Wrench className="h-4 w-4" />}>
        <div className="space-y-5">
          {others.map((c) => (
            <div key={c.id}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-[14px] font-black" style={{ color: INK }}>{c.title}</p>
                <span className="rounded-full px-2.5 py-0.5 text-[12px] font-bold" style={{ background: tone(c.score).soft, color: tone(c.score).color }}>{c.score ?? "N/A"}</span>
              </div>
              {c.failed.length > 0 ? (
                <div className="space-y-2">{c.failed.map((a) => <AuditRow key={a.id} a={a} kind="issue" />)}</div>
              ) : (
                <p className="flex items-center gap-2 text-[13px] text-emerald-700"><CheckCircle2 className="h-4 w-4" /> No failed checks</p>
              )}
              {c.passed.length > 0 && (
                <details className="group mt-2">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[13px] font-semibold text-slate-500 hover:text-[#0f766e]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {c.passed.length} passed checks
                    <ChevronDown className="h-3.5 w-3.5 transition group-open:rotate-180" />
                  </summary>
                  <ul className="mt-2 grid gap-1 pl-6 text-[13px] text-slate-600 sm:grid-cols-2">
                    {c.passed.map((p) => <li key={p.id} className="list-disc">{p.title}</li>)}
                  </ul>
                </details>
              )}
            </div>
          ))}
          {perf && perf.passed.length > 0 && (
            <details className="group border-t border-slate-100 pt-4">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[13px] font-semibold text-slate-500 hover:text-[#0f766e]">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {perf.passed.length} passed performance checks
                <ChevronDown className="h-3.5 w-3.5 transition group-open:rotate-180" />
              </summary>
              <ul className="mt-2 grid gap-1 pl-6 text-[13px] text-slate-600 sm:grid-cols-2">
                {perf.passed.map((p) => <li key={p.id} className="list-disc">{p.title}</li>)}
              </ul>
            </details>
          )}
        </div>
      </Panel>

      {report.warnings.length > 0 && (
        <p className="flex items-start gap-2 rounded-2xl bg-amber-50 p-4 text-[12px] text-amber-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {report.warnings.join(" ")}
        </p>
      )}

      {/* next step */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-[24px] bg-[#0f2923] px-6 py-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-[17px] font-black text-white">Want these issues fixed?</p>
          <p className="text-[13px] text-white/70">Our team can speed up your website and host it on fast, managed servers.</p>
        </div>
        <Link href="/contact" className="flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-bold transition hover:bg-[#e2f8f5]" style={{ color: TEAL }}>
          Talk to an expert <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <p className="text-center text-[11px] text-slate-400">Results from Google PageSpeed Insights{report.lighthouseVersion ? ` (Lighthouse ${report.lighthouseVersion})` : ""}. Scores can vary a little between runs.</p>
    </div>
  );
}
