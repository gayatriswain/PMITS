"use client";

import { useMemo, useState, type ComponentType } from "react";
import { Icon, icons, Search, type IconNode, type LucideProps } from "lucide-react";
import { Modal } from "./ui";
import { MediaPicker, mediaSrc } from "./MediaPicker";

/**
 * Icon of a website section: a Lucide icon, stored as { name, node } (its name and drawing), or an
 * uploaded picture, stored as { src }. The website draws it straight from the data (frontend/components/cms/iconValue.tsx).
 * Loaded on demand (it carries every Lucide icon for the picker).
 */
type IconValue = { name?: string; node?: IconNode; src?: string };

const pascal = (name: string) => name.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");
const kebab = (key: string) => key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])(\d)/g, "$1-$2").toLowerCase();
const ALL = Object.entries(icons as Record<string, ComponentType<LucideProps>>).map(([key, C]) => ({ key, name: kebab(key), C }));
const LIMIT = 160;

/** The drawing of an icon as rendered in the page (path/circle/rect… with their attributes). */
function nodeOf(svg: SVGSVGElement | null): IconNode | undefined {
  if (!svg) return undefined;
  return [...svg.children].map((el) => [el.tagName.toLowerCase(), Object.fromEntries([...el.attributes].map((a) => [a.name, a.value]))]) as unknown as IconNode;
}

function Preview({ value, className }: { value?: IconValue; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (value?.src) return <img src={mediaSrc(value.src)} alt="" className={`object-contain ${className}`} />;
  if (value?.node?.length) {
    const node = (value.node as unknown as [string, Record<string, string>][]).map(([t, a], i) => [t, { ...a, key: `${t}-${i}` }]) as unknown as IconNode;
    return <Icon iconNode={node} className={className} />;
  }
  const C = value?.name ? (icons as Record<string, ComponentType<LucideProps>>)[pascal(value.name)] : undefined;
  return C ? <C className={className} /> : <span className={`${className} rounded border border-dashed border-slate-300`} />;
}

export function IconField({ value, onChange }: { value: unknown; onChange: (v: IconValue) => void }) {
  const v = (value && typeof value === "object" ? value : {}) as IconValue;
  const [open, setOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [q, setQ] = useState("");
  const found = useMemo(() => {
    const words = q.trim().toLowerCase().split(/[\s-]+/).filter(Boolean);
    const list = words.length ? ALL.filter((i) => words.every((w) => i.name.includes(w))) : ALL;
    return { total: list.length, shown: list.slice(0, LIMIT) };
  }, [q]);

  // in a narrow (half-width) field the two buttons stack beside the preview, so the row stays short
  return (
    <div className="@container">
    <div className="flex items-center gap-2">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-teal-700">
        <Preview value={v} className="h-5 w-5" />
      </span>
      <span className="hidden min-w-0 flex-1 truncate font-mono text-xs text-slate-500 @3xs:block" title={v.src ? "Uploaded icon" : v.name}>{v.src ? "Uploaded icon" : v.name || "—"}</span>
      <span className="flex flex-col gap-1 @3xs:flex-row @3xs:gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:border-teal/50 hover:text-teal @3xs:px-3 @3xs:py-1.5 @3xs:text-xs"
        >
          Change icon
        </button>
        <button
          type="button"
          onClick={() => setUploading(true)}
          className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:border-teal/50 hover:text-teal @3xs:px-3 @3xs:py-1.5 @3xs:text-xs"
        >
          Upload
        </button>
      </span>
      {uploading && (
        <MediaPicker
          onClose={() => setUploading(false)}
          onSelect={(m) => {
            onChange({ src: m.url });
            setUploading(false);
          }}
        />
      )}
      {open && (
        <Modal title="Choose an icon" size="lg" onClose={() => setOpen(false)}>
          <label className="relative mb-3 block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search icons: star, phone, chart, shield…"
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
            />
          </label>
          <p className="mb-2 text-xs text-slate-500">
            {found.total} icons{found.total > LIMIT ? ` - showing ${LIMIT}, type to narrow down` : ""}
          </p>
          <div className="grid max-h-[55vh] grid-cols-6 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-8">
            {found.shown.map(({ key, name, C }) => (
              <button
                key={key}
                type="button"
                title={name}
                onClick={(e) => {
                  onChange({ name, node: nodeOf(e.currentTarget.querySelector("svg")) });
                  setOpen(false);
                }}
                className={`flex flex-col items-center gap-1 rounded-lg border p-2 text-slate-700 transition hover:border-teal hover:bg-teal/5 hover:text-teal ${name === v.name ? "border-teal bg-teal/10 text-teal" : "border-slate-100"}`}
              >
                <C className="h-5 w-5" />
                <span className="w-full truncate text-center text-[9.5px] text-slate-500">{name}</span>
              </button>
            ))}
          </div>
        </Modal>
      )}
    </div>
    </div>
  );
}
