"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ChevronDown, Download, FileCode2, FileJson, FileSpreadsheet, FileUp, Loader2, Upload } from "lucide-react";
import { api, qs } from "@/lib/client/api";
import type { ImportOptions, ImportReport, Progress } from "@/lib/blog-io/types";
import { Badge, Button, Modal, useToast } from "./ui";

type JobState = { status: "running" | "done" | "failed"; progress?: Progress; report?: ImportReport; error?: string };

/** "Import" and "Export" buttons of Admin -> Blogs. */
export function BlogImportExport({ canWrite, exportFilters, onDone }: { canWrite: boolean; exportFilters: Record<string, string>; onDone: () => void }) {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    const close = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setMenu(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menu]);

  const link = (format: string, extra: Record<string, string> = {}) => `/api/admin/blog-io/export${qs({ format, ...exportFilters, ...extra })}`;
  const item = "flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-slate-50";

  return (
    <>
      <div ref={wrap} className="relative">
        <Button variant="secondary" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>
          <Download className="h-4 w-4" /> Export <ChevronDown className="h-3.5 w-3.5" />
        </Button>
        {menu && (
          <div className="absolute right-0 z-30 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.4)]">
            <a href={link("json")} download className={item} onClick={() => setMenu(false)}>
              <FileJson className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              <span>
                <b className="block text-sm text-slate-900">JSON – complete backup</b>
                <span className="text-xs text-slate-500">Everything (text, images, SEO, FAQs). Can be imported again here or in another ProManage CMS.</span>
              </span>
            </a>
            <a href={link("csv")} download className={item} onClick={() => setMenu(false)}>
              <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              <span>
                <b className="block text-sm text-slate-900">CSV – spreadsheet</b>
                <span className="text-xs text-slate-500">Opens in Excel / Google Sheets. Title, text, categories, tags, SEO.</span>
              </span>
            </a>
            {canWrite && (
              <a href={link("csv", { template: "1" })} download className={`${item} border-t border-slate-100`} onClick={() => setMenu(false)}>
                <FileCode2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                <span>
                  <b className="block text-sm text-slate-900">Empty CSV template</b>
                  <span className="text-xs text-slate-500">The right columns with one example row, to fill in and import.</span>
                </span>
              </a>
            )}
            <p className="px-3 pb-1.5 pt-2 text-[11px] text-slate-400">{Object.values(exportFilters).some(Boolean) ? "Only the posts matching the current search/filters are exported." : "All blog posts are exported."}</p>
          </div>
        )}
      </div>
      {canWrite && (
        <Button variant="secondary" onClick={() => setOpen(true)}>
          <Upload className="h-4 w-4" /> Import
        </Button>
      )}
      {open && <ImportDialog onClose={() => setOpen(false)} onDone={onDone} />}
    </>
  );
}

const DEFAULTS: ImportOptions = { status: "keep", images: true, existing: "skip" };

function ImportDialog({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const toast = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [opts, setOpts] = useState<ImportOptions>(DEFAULTS);
  const [preview, setPreview] = useState<ImportReport | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [job, setJob] = useState<JobState | null>(null);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const send = useCallback((f: File, o: ImportOptions, mode: "preview" | "apply") => {
    const form = new FormData();
    form.append("file", f);
    form.append("mode", mode);
    form.append("status", o.status);
    form.append("images", o.images ? "1" : "0");
    form.append("existing", o.existing);
    return form;
  }, []);

  // the preview is made again whenever the file or an option changes
  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      setBusy(true);
      setError("");
      try {
        const r = await api<ImportReport>("/api/admin/blog-io/import", { method: "POST", body: send(file, opts, "preview") });
        if (!cancelled) setPreview(r);
      } catch (e) {
        if (!cancelled) {
          setPreview(null);
          setError((e as Error).message);
        }
      } finally {
        if (!cancelled) setBusy(false);
      }
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [file, opts, send]);

  const pick = (f: File | undefined | null) => {
    if (!f) return;
    setPreview(null);
    setError("");
    setFile(f);
  };

  const start = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const { jobId } = await api<{ jobId: string }>("/api/admin/blog-io/import", { method: "POST", body: send(file, opts, "apply") });
      setJob({ status: "running" });
      timer.current = setInterval(async () => {
        try {
          const j = await api<JobState>(`/api/admin/blog-io/import${qs({ job: jobId })}`);
          setJob(j);
          if (j.status !== "running") {
            if (timer.current) clearInterval(timer.current);
            setBusy(false);
            if (j.status === "done") {
              onDone();
              toast("success", `${j.report?.created ?? 0} blog post(s) imported`);
            }
          }
        } catch {
          /* a failed poll is retried by the next tick */
        }
      }, 1500);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  const running = job?.status === "running";
  const finished = job && job.status !== "running";
  const importCount = preview ? preview.toCreate + preview.toUpdate : 0;
  const pct = job?.progress && job.progress.total ? Math.round((job.progress.done / job.progress.total) * 100) : 0;

  return (
    <Modal title="Import blog posts" size="lg" onClose={() => !running && onClose()}>
      {finished ? (
        <Result job={job} onClose={onClose} />
      ) : running ? (
        <div className="py-6 text-center">
          <Loader2 className="mx-auto h-9 w-9 animate-spin text-teal" />
          <p className="mt-4 text-sm font-semibold text-slate-900">{job?.progress?.phase ?? "Starting"}…</p>
          <div className="mx-auto mt-3 h-2.5 max-w-md overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-teal to-[#0f766e] transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-2 text-xs text-slate-500">{job?.progress ? `${job.progress.done} of ${job.progress.total}` : ""}</p>
          <p className="mt-5 text-xs text-slate-400">The import runs on the server. You can keep this window open until it finishes.</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
            onClick={() => input.current?.click()}
            className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${drag ? "border-teal bg-teal/5" : "border-slate-200 hover:border-teal/50 hover:bg-slate-50"}`}
          >
            <FileUp className="h-8 w-8 text-teal" />
            {file ? (
              <p className="mt-3 text-sm font-semibold text-slate-900">{file.name} <span className="font-normal text-slate-500">({(file.size / 1024).toFixed(0)} KB)</span></p>
            ) : (
              <p className="mt-3 text-sm font-semibold text-slate-900">Drop the file here or click to choose</p>
            )}
            <p className="mt-1 text-xs text-slate-500">WordPress export (.xml) · ProManage export (.json) · spreadsheet (.csv)</p>
            <input ref={input} type="file" accept=".xml,.json,.csv,.txt,text/xml,application/json,text/csv" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
          </div>

          {!file && (
            <div className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
              <b className="text-slate-800">From WordPress:</b> Tools → Export → Posts → Download Export File. Pictures are downloaded from the old site, so it must still be online.
              <br />
              <b className="text-slate-800">From a spreadsheet:</b> use the <i>Empty CSV template</i> in the Export menu (columns: title, slug, status, published_at, excerpt, categories, tags, author, featured_image, seo_title, seo_description, content).
            </div>
          )}

          {error && (
            <p className="flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </p>
          )}

          {file && busy && !preview && <p className="flex items-center gap-2 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Reading the file…</p>}

          {preview && (
            <>
              <div className="rounded-2xl border border-slate-200">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-slate-100 bg-slate-50/70 px-4 py-3 text-sm">
                  <span className="font-semibold text-slate-900">{preview.format}</span>
                  <span className="text-slate-600">{preview.found} posts found</span>
                  <span className="text-teal-700"><b>{preview.toCreate}</b> new</span>
                  {preview.toUpdate > 0 && <span className="text-amber-700"><b>{preview.toUpdate}</b> will be replaced</span>}
                  {preview.skipped.length > 0 && <span className="text-slate-500">{preview.skipped.length} skipped</span>}
                </div>
                <div className="grid gap-px bg-slate-100 sm:grid-cols-4">
                  {[
                    ["Published", preview.statuses.published],
                    ["Drafts", preview.statuses.draft],
                    ["Scheduled", preview.statuses.scheduled],
                    ["New categories", preview.newCategories.length],
                  ].map(([l, n]) => (
                    <div key={l as string} className="bg-white px-4 py-3">
                      <p className="text-xl font-bold text-slate-900">{n}</p>
                      <p className="text-xs text-slate-500">{l}</p>
                    </div>
                  ))}
                </div>
                {preview.sample.length > 0 && (
                  <ul className="divide-y divide-slate-100 border-t border-slate-100 text-sm">
                    {preview.sample.map((s, i) => (
                      <li key={i} className="flex items-center gap-3 px-4 py-2">
                        <span className="min-w-0 flex-1 truncate text-slate-800">{s.title}</span>
                        <span className="hidden truncate text-xs text-slate-400 sm:block sm:max-w-[160px]">{s.categories.join(", ")}</span>
                        <Badge value={s.status} />
                      </li>
                    ))}
                    {importCount > preview.sample.length && <li className="px-4 py-2 text-xs text-slate-400">…and {importCount - preview.sample.length} more</li>}
                  </ul>
                )}
              </div>

              {preview.skipped.length > 0 && (
                <details className="rounded-xl border border-slate-200 px-4 py-3 text-sm">
                  <summary className="cursor-pointer font-medium text-slate-700">{preview.skipped.length} skipped</summary>
                  <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto text-xs text-slate-500">
                    {preview.skipped.map((s, i) => <li key={i}><b className="text-slate-700">{s.title}</b> – {s.reason}</li>)}
                  </ul>
                </details>
              )}

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="text-xs font-medium text-slate-600">
                  Status of the posts
                  <select value={opts.status} onChange={(e) => setOpts({ ...opts, status: e.target.value as ImportOptions["status"] })} className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800">
                    <option value="keep">Keep as in the file</option>
                    <option value="draft">Import all as drafts</option>
                  </select>
                </label>
                <label className="text-xs font-medium text-slate-600">
                  Posts already here (same slug)
                  <select value={opts.existing} onChange={(e) => setOpts({ ...opts, existing: e.target.value as ImportOptions["existing"] })} className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800">
                    <option value="skip">Skip them</option>
                    <option value="update">Replace their content</option>
                  </select>
                </label>
                <label className="flex items-end gap-2 pb-2.5 text-sm text-slate-700">
                  <input type="checkbox" checked={opts.images} onChange={(e) => setOpts({ ...opts, images: e.target.checked })} className="h-4 w-4 accent-teal" />
                  <span>Download images ({preview.images.total})</span>
                </label>
              </div>
            </>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button variant="teal" onClick={start} disabled={!preview || importCount === 0 || busy} loading={busy && !!preview}>
              <Upload className="h-4 w-4" /> Import {importCount > 0 ? `${importCount} post${importCount === 1 ? "" : "s"}` : ""}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

function Result({ job, onClose }: { job: JobState; onClose: () => void }) {
  const r = job.report;
  if (job.status === "failed" || !r) {
    return (
      <div className="space-y-4">
        <p className="flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> The import stopped: {job.error ?? "unknown error"}</p>
        <div className="flex justify-end"><Button onClick={onClose}>Close</Button></div>
      </div>
    );
  }
  const list = (title: string, rows: string[], tone = "text-slate-500") =>
    rows.length > 0 && (
      <details className="rounded-xl border border-slate-200 px-4 py-3 text-sm">
        <summary className="cursor-pointer font-medium text-slate-700">{title} ({rows.length})</summary>
        <ul className={`mt-2 max-h-40 space-y-1 overflow-y-auto break-all text-xs ${tone}`}>{rows.map((x, i) => <li key={i}>{x}</li>)}</ul>
      </details>
    );
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-xl bg-emerald-50 px-4 py-3 text-emerald-800">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="text-sm">
          <b>{r.created} post{r.created === 1 ? "" : "s"} imported</b>
          {r.updated > 0 && <>, {r.updated} replaced</>}
          {r.skipped.length > 0 && <>, {r.skipped.length} skipped</>}.
          <span className="block text-xs text-emerald-700">{r.statuses.published} published · {r.statuses.draft} drafts{r.statuses.scheduled ? ` · ${r.statuses.scheduled} scheduled` : ""} · {r.images.stored} image(s) saved to the media library</span>
        </div>
      </div>
      {list("Posts that could not be saved", r.failed.map((f) => `${f.title} – ${f.reason}`), "text-rose-600")}
      {list("Worth a look", r.notes, "text-amber-700")}
      {list("Images that could not be downloaded (left out of the posts)", r.images.failed, "text-amber-700")}
      {list("Links to other pages of the old site (check that they exist on the new site)", r.otherLinks)}
      {list("Skipped", r.skipped.map((s) => `${s.title} – ${s.reason}`))}
      <div className="flex justify-end"><Button onClick={onClose}>Done</Button></div>
    </div>
  );
}
