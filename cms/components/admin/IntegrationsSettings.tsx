"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Gauge, KeyRound, Save, Trash2, TriangleAlert } from "lucide-react";
import { api, ApiError } from "@/lib/client/api";
import { Button, Card, Spinner, useConfirm, useToast } from "./ui";
import { PasswordInput } from "./PasswordInput";

type Data = { pagespeed: { hasKey: boolean; readable: boolean; envConfigured: boolean; source: "admin" | "env" | "none" } };

/**
 * Settings -> Integrations: API keys of outside services. A saved key is never shown again
 * (it is stored encrypted); you can replace or remove it.
 */
export function IntegrationsSettings() {
  const toast = useToast();
  const confirm = useConfirm();
  const [d, setD] = useState<Data | null>(null);
  const [key, setKey] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState<"save" | "remove" | null>(null);

  useEffect(() => {
    api<Data>("/api/admin/integrations").then(setD).catch((e) => toast("error", e.message));
  }, [toast]);

  const save = async (body: Record<string, unknown>, kind: "save" | "remove") => {
    setBusy(kind);
    setErr("");
    try {
      setD(await api<Data>("/api/admin/integrations", { method: "PUT", json: body }));
      setKey("");
      toast("success", kind === "save" ? "API key saved" : "API key removed");
    } catch (e) {
      if (e instanceof ApiError && e.errors?.pagespeedKey) setErr(String(e.errors.pagespeedKey));
      toast("error", (e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  if (!d) return <Spinner />;
  const p = d.pagespeed;
  const status =
    p.source === "admin" ? (p.readable ? { tone: "ok", text: "Key saved - the speed checker is ready." } : { tone: "warn", text: "A key is saved but can't be read (the server's AUTH_SECRET changed). Please enter it again." })
    : p.source === "env" ? { tone: "ok", text: "Using the key from the server settings (GOOGLE_PAGESPEED_API_KEY). A key saved here takes priority." }
    : { tone: "warn", text: "No key yet. Without one Google allows only a few tests, so the speed checker will often be unavailable." };

  return (
    <Card>
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal"><Gauge className="h-5 w-5" /></span>
        <div className="min-w-0">
          <h3 className="text-[15px] font-bold text-slate-900">Google PageSpeed Insights</h3>
          <p className="text-sm text-slate-500">Powers the &ldquo;Check Your Website Speed&rdquo; tool on the Web Hosting page.</p>
        </div>
      </div>

      <div className={`mt-4 flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm ring-1 ${status.tone === "ok" ? "bg-emerald-50 text-emerald-800 ring-emerald-200" : "bg-amber-50 text-amber-800 ring-amber-200"}`}>
        {status.tone === "ok" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />}
        {status.text}
      </div>

      <form
        className="mt-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (key.trim()) void save({ pagespeedKey: key.trim() }, "save");
        }}
      >
        <label htmlFor="pagespeed-key" className="text-[13px] font-semibold text-slate-700">{p.hasKey ? "Replace API key" : "API key"}</label>
        <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
          <div className="flex-1">
            <PasswordInput
              id="pagespeed-key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              autoComplete="off"
              placeholder={p.hasKey ? "•••••••••••••••• (saved - type a new key to replace it)" : "AIza…"}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-sm outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
            />
            {err && <p className="mt-1 text-xs text-rose-600">{err}</p>}
          </div>
          <Button type="submit" loading={busy === "save"} disabled={!key.trim()}><Save className="h-4 w-4" /> Save key</Button>
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500"><KeyRound className="h-3.5 w-3.5" /> Stored encrypted. It is never shown again or sent to the website&apos;s visitors.</p>
      </form>

      {p.hasKey && (
        <button
          type="button"
          disabled={busy !== null}
          onClick={async () => {
            if (await confirm({ title: "Remove the PageSpeed API key?", body: "The speed checker will stop working until a new key is added (unless the server has one).", confirmLabel: "Remove", danger: true })) {
              void save({ clearPagespeedKey: true }, "remove");
            }
          }}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:underline disabled:opacity-50"
        >
          <Trash2 className="h-3.5 w-3.5" /> Remove saved key
        </button>
      )}

      <details className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
        <summary className="cursor-pointer font-semibold text-slate-700">How to get a key (free)</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-[13px]">
          <li>Open <a className="text-teal underline" href="https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com" target="_blank" rel="noreferrer">PageSpeed Insights API</a> in Google Cloud and click <b>Enable</b>.</li>
          <li>Go to <b>APIs &amp; Services → Credentials → Create credentials → API key</b>.</li>
          <li>Recommended: edit the key, under <b>API restrictions</b> allow only &ldquo;PageSpeed Insights API&rdquo;.</li>
          <li>Paste the key above and click <b>Save key</b>.</li>
        </ol>
      </details>
    </Card>
  );
}
