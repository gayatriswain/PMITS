"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ImageIcon } from "lucide-react";
import { MediaPicker } from "./MediaPicker";

const RichTextEditor = dynamic(() => import("./RichTextEditor").then((m) => m.RichTextEditor), {
  ssr: false,
  loading: () => <div className="h-72 animate-pulse rounded-lg border border-slate-200 bg-slate-50" />,
});

const FRONT = process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";

/** The visual editor cannot hold these (div, table, iframe, inline styles …): editing there would drop them. */
const NEEDS_CODE = /<(?!\/?(?:p|h[234]|strong|b|em|i|u|s|a|ul|ol|li|blockquote|code|pre|img|br|hr)\b)[a-z]|<[^>]+\s(?:style|class)=/i;

// website images ("/project1.webp") live on the frontend, so the visual editor needs their full address
const toEditor = (html: string) => html.replace(/(<img\b[^>]*?\ssrc=")\/(?!\/|uploads\/|api\/)/g, `$1${FRONT}/`);
const fromEditor = (html: string) => html.split(`src="${FRONT}/`).join('src="/');

/** One content box: write it visually, or paste / write HTML code. */
export function HtmlContentEditor({ value, onChange, placeholder }: { value: string; onChange: (html: string) => void; placeholder?: string }) {
  const [mode, setMode] = useState<"visual" | "code" | null>(null);
  const [picker, setPicker] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  // content that only the code view can keep opens in the code view
  const view = mode ?? (NEEDS_CODE.test(value) ? "code" : "visual");

  const open = (next: "visual" | "code") => {
    if (next === "visual" && NEEDS_CODE.test(value) && !window.confirm("This content has HTML (boxes, tables, styles or embeds) that the visual editor cannot keep. Editing there will remove it. Continue?")) return;
    setMode(next);
  };

  const insert = (snippet: string) => {
    const el = area.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    onChange(value.slice(0, start) + snippet + value.slice(end));
  };

  const tab = (on: boolean) => `rounded-md px-3 py-1.5 text-xs font-semibold ${on ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`;

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex gap-1 rounded-lg bg-slate-100 p-1">
          <button type="button" className={tab(view === "visual")} onClick={() => open("visual")}>Editor</button>
          <button type="button" className={tab(view === "code")} onClick={() => open("code")}>HTML code</button>
        </div>
        <span className="text-xs text-slate-400">{value.length.toLocaleString()} characters</span>
      </div>

      {view === "visual" ? (
        <RichTextEditor value={toEditor(value)} onChange={(html) => onChange(fromEditor(html))} placeholder={placeholder} />
      ) : (
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white focus-within:border-teal focus-within:ring-2 focus-within:ring-teal/15">
          <div className="border-b border-slate-100 bg-slate-50/60 px-2 py-1.5">
            <button type="button" onClick={() => setPicker(true)} className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100">
              <ImageIcon className="h-4 w-4" /> Add image
            </button>
          </div>
          <textarea
            ref={area}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={24}
            spellCheck={false}
            placeholder={'<h2>Heading</h2>\n<p>Your text…</p>\n<img src="https://…" alt="">'}
            className="block w-full resize-y bg-white px-4 py-3 font-mono text-xs leading-relaxed text-slate-700 outline-none"
          />
        </div>
      )}

      {picker && (
        <MediaPicker
          onClose={() => setPicker(false)}
          onSelect={(m) => {
            insert(`\n<img src="${m.url}" alt="${(m.alt || "").replace(/"/g, "&quot;")}">\n`);
            setPicker(false);
          }}
        />
      )}
    </div>
  );
}
