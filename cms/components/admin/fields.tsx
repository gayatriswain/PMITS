"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowUp, ChevronDown, Copy, Film, ImageIcon, Plus, Trash2, X } from "lucide-react";
import { api, qs } from "@/lib/client/api";
import { MediaPicker, Thumb } from "./MediaPicker";
import { Button } from "./ui";
import { PasswordInput } from "./PasswordInput";
import { SectionFields } from "./SectionFields";
import { SECTION_LAYOUTS, type SectionLayout } from "./section-layouts";
import { JoinedText } from "./JoinedText";

const RichTextEditor = dynamic(() => import("./RichTextEditor").then((m) => m.RichTextEditor), {
  ssr: false,
  loading: () => <div className="h-72 animate-pulse rounded-lg border border-slate-200 bg-slate-50" />,
});
// icon picker: carries every Lucide icon, so it loads only when a section with icons is opened
const IconField = dynamic(() => import("./IconField").then((m) => m.IconField), {
  ssr: false,
  loading: () => <div className="h-11 animate-pulse rounded-xl border border-slate-200 bg-slate-50" />,
});
const HtmlContentEditor = dynamic(() => import("./HtmlContentEditor").then((m) => m.HtmlContentEditor), { ssr: false });
const InlineRichText = dynamic(() => import("./InlineRichText").then((m) => m.InlineRichText), {
  ssr: false,
  loading: () => <div className="h-[76px] animate-pulse rounded-lg border border-slate-200 bg-slate-50" />,
});

export type FieldType =
  | "text" | "textarea" | "richtext" | "richinline" | "image" | "link" | "number" | "boolean" | "select" | "list"
  | "tags" | "date" | "datetime" | "relation" | "seo" | "email" | "url" | "password" | "textlist" | "slug" | "json" | "href" | "group" | "icon" | "html";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  max?: number;
  required?: boolean;
  options?: { value: string; label: string }[];
  fields?: FieldDef[];
  maxItems?: number;
  /** relation: resource to pick from + label key */
  relation?: { resource: string; labelKey: string; multiple?: boolean };
  /** slug: field to derive from */
  from?: string;
  placeholder?: string;
  /** One piece of a heading (or, with `text`, a sentence) split over several fields: pieces with the same id are edited in one box. */
  heading?: { id: string; br?: boolean; accent?: "teal" | "gold"; text?: true };
  /** generated section-wise form, on a coded section's first group */
  layout?: SectionLayout;
  /** Show the field in a half-width column on wide screens. */
  half?: boolean;
  /** group: its fields read/write the parent object directly (presentational grouping only). */
  flat?: boolean;
  /** list: start with every item closed. */
  collapsed?: boolean;
  /** image: keep the preview small even in a narrow column (logos). */
  smallPreview?: boolean;
  /** image: the value is a video - pick / upload a video or paste a YouTube / Vimeo link. */
  video?: boolean;
  /** richinline: span classes of the coloured words in the design (accent buttons in the editor). */
  accents?: string[];
};

type Errors = Record<string, string | string[]>;
type Values = Record<string, unknown>;

/**
 * Field the visual page editor wants shown (e.g. "items.2.title"); `n` changes on every request.
 * Lists open that item, collapsed groups and filtered section views open up; the editor then
 * scrolls to the element with the matching data-fpath.
 */
export type FieldFocusValue = { path: string; n: number } | null;
export const FieldFocus = createContext<FieldFocusValue>(null);

/** Runs `fn` once per new focus request (state is adjusted during render, React's recommended way). */
export function useOnFocus(fn: (path: string) => void) {
  const focus = useContext(FieldFocus);
  const [seen, setSeen] = useState(0);
  if (focus && focus.n !== seen) {
    setSeen(focus.n);
    fn(focus.path);
  }
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal focus:ring-4 focus:ring-teal/10 disabled:bg-slate-50";

export function Label({ children, htmlFor, required, help }: { children: ReactNode; htmlFor?: string; required?: boolean; help?: string }) {
  return (
    <div className="mb-1.5">
      <label htmlFor={htmlFor} className="text-[13px] font-semibold text-slate-700">
        {children}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>
      {help && <p className="mt-0.5 text-xs text-slate-500">{help}</p>}
    </div>
  );
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 120);

/** Preview picture for a pasted video link (YouTube has one; Vimeo and files are shown with a play icon). */
function youtubeThumb(url: string) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? `https://img.youtube.com/vi/${m[1]}/mqdefault.jpg` : null;
}

function ImageField({ value, onChange, small, video: isVideoField }: { value: string; onChange: (v: string) => void; small?: boolean; video?: boolean }) {
  const [open, setOpen] = useState(false);
  // a field that already holds a video file / YouTube / Vimeo link is a video field too
  const video = isVideoField || /\.(mp4|webm|mov)(\?.*)?$/i.test(value) || /(youtube\.com|youtu\.be|vimeo\.com)\//i.test(value);
  return (
    <>
      {/* narrow column: big preview on top; wide: small preview beside the controls */}
      <div className="@container">
        <div className={`flex gap-3 ${small ? "items-start" : "flex-col @sm:flex-row @sm:items-start"}`}>
          <div className={`flex shrink-0 items-center justify-center overflow-hidden border border-dashed border-slate-300 bg-slate-50 ${small ? "h-[74px] w-20 rounded-lg" : "h-36 w-full rounded-xl @sm:h-20 @sm:w-28 @sm:rounded-lg"}`}>
            {value ? (
              video && youtubeThumb(value) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={youtubeThumb(value)!} alt="" className="h-full w-full object-cover" />
              ) : (
                <Thumb item={{ url: value, mimeType: video || /\.(mp4|webm|mov)(\?.*)?$/i.test(value) ? "video/*" : "image/*" }} className="h-full w-full" />
              )
            ) : video ? <Film className="h-6 w-6 text-slate-300" /> : <ImageIcon className="h-6 w-6 text-slate-300" />}
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <input className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} placeholder={video ? "Paste a YouTube / Vimeo link or an MP4 link" : "/images/photo.webp or https://…"} />
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="secondary" size="sm" className={`whitespace-nowrap ${small ? "" : "flex-1 @sm:flex-none"}`} onClick={() => setOpen(true)}>
                {video ? "Choose / upload video" : "Choose from library"}
              </Button>
              {value && (
                <Button type="button" variant="ghost" size="sm" onClick={() => onChange("")}>
                  Remove
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
      {open && (
        <MediaPicker
          type={video ? "video" : "image"}
          onClose={() => setOpen(false)}
          onSelect={(m) => {
            onChange(m.url);
            setOpen(false);
          }}
        />
      )}
    </>
  );
}

function TagsField({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const t = draft.trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setDraft("");
  };
  return (
    <div className={`${inputCls} flex flex-wrap items-center gap-1.5 py-1.5`}>
      {value.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
          {t}
          <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}>
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          } else if (e.key === "Backspace" && !draft && value.length) onChange(value.slice(0, -1));
        }}
        onBlur={add}
        placeholder={value.length ? "" : placeholder ?? "Type and press Enter"}
        className="min-w-[120px] flex-1 bg-transparent text-sm outline-none"
      />
    </div>
  );
}

function RelationField({ value, onChange, relation }: { value: string[] | string; onChange: (v: string[] | string) => void; relation: NonNullable<FieldDef["relation"]> }) {
  const [options, setOptions] = useState<{ _id: string; [k: string]: unknown }[]>([]);
  useEffect(() => {
    api<{ items: { _id: string }[] }>(`/api/admin/resources/${relation.resource}${qs({ limit: 100 })}`)
      .then((d) => setOptions(d.items as { _id: string }[]))
      .catch(() => setOptions([]));
  }, [relation.resource]);
  const selected = Array.isArray(value) ? value : value ? [value] : [];
  if (!relation.multiple) {
    return (
      <select className={inputCls} value={(value as string) || ""} onChange={(e) => onChange(e.target.value)}>
        <option value="">— None —</option>
        {options.map((o) => (
          <option key={o._id} value={o._id}>
            {String(o[relation.labelKey])}
          </option>
        ))}
      </select>
    );
  }
  return (
    <div className="max-h-48 space-y-1 overflow-y-auto rounded-lg border border-slate-200 p-2">
      {options.length === 0 && <p className="px-1 py-2 text-xs text-slate-400">Nothing to choose yet.</p>}
      {options.map((o) => (
        <label key={o._id} className="flex cursor-pointer items-center gap-2 rounded px-1.5 py-1 text-sm hover:bg-slate-50">
          <input
            type="checkbox"
            className="accent-teal"
            checked={selected.includes(o._id)}
            onChange={(e) => onChange(e.target.checked ? [...selected, o._id] : selected.filter((x) => x !== o._id))}
          />
          {String(o[relation.labelKey])}
        </label>
      ))}
    </div>
  );
}

/** First meaningful text of a list item (its "name"), and its link if it has one. */
function itemTitle(item: Values, fallback: string, fields: FieldDef[] = []) {
  const strings = Object.entries(item ?? {}).filter(([, x]) => typeof x === "string" && (x as string).trim()) as [string, string][];
  // a title kept as separate lines (plan cards)
  const lines = Array.isArray(item?.title) ? item.title : item?.label;
  const titleLines = Array.isArray(lines) ? (lines as unknown[]).join(" ").trim() : "";
  const name =
    (titleLines ? (["title", titleLines] as [string, string]) : undefined) ??
    strings.find(([k]) => /^(title|heading|name)$/i.test(k)) ??
    strings.find(([k, x]) => !/^(href|url|link|image|icon|src)$/i.test(k) && !/^(\/|https?:|#|mailto:|tel:)/.test(x));
  const link = strings.find(([k, x]) => k !== "suffix" && (/^(href|url|link)$/i.test(k) || /^(\/|https?:|#|mailto:|tel:)/.test(x)));
  // a sentence kept in several pieces is shown whole
  const joined = name && fields.find((f) => f.name === name[0])?.heading?.id;
  const text = joined ? fields.filter((f) => f.heading?.id === joined).map((f) => String(item?.[f.name] ?? "")).join(" ") : name?.[1];
  return { name: text ? text.replace(/<[^>]+>/g, "").slice(0, 80) : fallback, link: link?.[1] };
}

function ListField({ field, value, onChange, errors, path }: { field: FieldDef; value: Values[]; onChange: (v: Values[]) => void; errors: Errors; path: string }) {
  const items = Array.isArray(value) ? value : [];
  const max = field.maxItems ?? 50;
  // long lists start collapsed so the whole list fits on screen; short ones start open,
  // and so do image-only lists (logos), so every upload button is in view
  const imagesOnly = !!field.fields?.length && field.fields.every((f) => f.type === "image") && items.length <= 8;
  const [open, setOpen] = useState<Set<number>>(() => new Set(imagesOnly || (items.length <= 3 && !field.collapsed) ? items.map((_, i) => i) : []));
  const toggle = (i: number) => setOpen((o) => { const n = new Set(o); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const move = (i: number, d: -1 | 1) => {
    const next = [...items];
    const [x] = next.splice(i, 1);
    next.splice(i + d, 0, x);
    onChange(next);
    setOpen((o) => { const n = new Set<number>(); o.forEach((k) => n.add(k === i ? i + d : k === i + d ? i : k)); return n; });
  };
  useOnFocus((fp) => {
    const pre = `${path}.`;
    if (!fp.startsWith(pre)) return;
    const i = Number(fp.slice(pre.length).split(".")[0]);
    if (Number.isInteger(i) && !open.has(i)) setOpen(new Set(open).add(i));
  });
  const singular = field.label.replace(/ies$/, "y").replace(/s$/, "").toLowerCase();
  const allOpen = items.length > 0 && open.size === items.length;
  return (
    <div className="space-y-2.5">
      {items.length > 3 && (
        <div className="flex justify-end">
          <button type="button" className="text-xs font-semibold text-teal hover:underline" onClick={() => setOpen(allOpen ? new Set() : new Set(items.map((_, i) => i)))}>
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
      )}
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const { name, link } = itemTitle(item, `${field.label} #${i + 1}`, field.fields);
        const hidden = item?.visible === false;
        return (
          <div key={i} className={`overflow-hidden rounded-2xl border transition ${isOpen ? "border-teal/40 bg-white shadow-[0_12px_30px_-22px_rgba(13,148,136,0.5)]" : "border-slate-200 bg-white hover:border-slate-300"} ${hidden ? "opacity-70" : ""}`}>
            <div className="flex items-center gap-2 px-3 py-2.5">
              <button type="button" onClick={() => toggle(i)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-bold ${isOpen ? "bg-teal text-white" : "bg-slate-100 text-slate-500"}`}>{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span data-list-title title={name} className={`truncate text-sm font-semibold ${hidden ? "text-slate-400 line-through" : "text-slate-800"}`}>{name}</span>
                    {hidden && <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">Hidden</span>}
                    {item?.external === true && <span className="rounded-md bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-600">New tab</span>}
                    {typeof item?.badge === "string" && item.badge && <span className="rounded-md bg-teal/10 px-1.5 py-0.5 text-[10px] font-semibold text-teal">{item.badge as string}</span>}
                    {Array.isArray(item?.children) && (item.children as unknown[]).length > 0 && (
                      <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600">{(item.children as unknown[]).length} sub-items</span>
                    )}
                  </span>
                  {link && <span className="block truncate font-mono text-[11px] text-slate-400">{link}</span>}
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <div className="flex shrink-0 items-center border-l border-slate-100 pl-1">
                <Button type="button" variant="ghost" size="sm" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up" title="Move up"><ArrowUp className="h-3.5 w-3.5" /></Button>
                <Button type="button" variant="ghost" size="sm" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down" title="Move down"><ArrowDown className="h-3.5 w-3.5" /></Button>
                <Button type="button" variant="ghost" size="sm" disabled={items.length >= max} onClick={() => { onChange([...items.slice(0, i + 1), structuredClone(item), ...items.slice(i + 1)]); setOpen(new Set([i + 1])); }} aria-label="Duplicate" title="Duplicate"><Copy className="h-3.5 w-3.5" /></Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => { onChange(items.filter((_, j) => j !== i)); setOpen(new Set()); }} aria-label="Remove" title="Remove"><Trash2 className="h-3.5 w-3.5 text-rose-500" /></Button>
              </div>
            </div>
            {isOpen && (
              <div className="border-t border-slate-100 bg-[#fbfcfd] p-4">
                <FieldGroup fields={field.fields ?? []} values={item} onChange={(v) => onChange(items.map((x, j) => (j === i ? v : x)))} errors={errors} prefix={`${path}.${i}`} />
              </div>
            )}
          </div>
        );
      })}
      <button
        type="button"
        disabled={items.length >= max}
        onClick={() => { onChange([...items, {}]); setOpen(new Set([items.length])); }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-3 text-sm font-semibold text-slate-500 transition hover:border-teal/50 hover:bg-teal/5 hover:text-teal disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Plus className="h-4 w-4" /> Add {singular}
      </button>
    </div>
  );
}

function SeoField({ value, onChange, errors, path }: { value: Values; onChange: (v: Values) => void; errors: Errors; path: string }) {
  const v = value ?? {};
  const title = String(v.title ?? "");
  const desc = String(v.description ?? "");
  return (
    <div className="space-y-4 rounded-lg border border-slate-200 p-4">
      <div className="rounded-lg bg-slate-50 p-3">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Google preview</p>
        <p className="mt-1 truncate text-[15px] text-[#1a0dab]">{title || "Page title"}</p>
        <p className="line-clamp-2 text-xs text-slate-600">{desc || "Meta description shown in search results."}</p>
      </div>
      <FieldGroup
        values={v}
        onChange={onChange}
        errors={errors}
        prefix={path}
        fields={[
          { name: "title", label: `SEO title (${title.length}/60 recommended)`, type: "text", max: 160 },
          { name: "description", label: `Meta description (${desc.length}/160 recommended)`, type: "textarea", max: 320 },
          { name: "canonical", label: "Canonical URL", type: "url", help: "Leave empty to use this page's own URL.", half: true },
          { name: "ogImage", label: "Social share image (Open Graph)", type: "image" },
          { name: "ogTitle", label: "Social title", type: "text", max: 160, half: true },
          { name: "ogDescription", label: "Social description", type: "text", max: 320, half: true },
          { name: "twitterCard", label: "Twitter card", type: "select", options: [{ value: "summary_large_image", label: "Large image" }, { value: "summary", label: "Summary" }], half: true },
          { name: "robotsIndex", label: "Allow search engines to index this page", type: "boolean", half: true },
          { name: "robotsFollow", label: "Allow search engines to follow links", type: "boolean", half: true },
          { name: "faqSchema", label: "Add FAQ structured data (from this page's FAQ)", type: "boolean", half: true },
          { name: "jsonLd", label: "Custom JSON-LD (advanced)", type: "json", help: "Valid JSON only. Rendered as <script type=application/ld+json>." },
        ]}
      />
    </div>
  );
}

export function FieldInput({ field, value, onChange, errors, path, hideLabel = false }: { field: FieldDef; value: unknown; onChange: (v: unknown) => void; errors: Errors; path: string; hideLabel?: boolean }) {
  const id = `f-${path.replace(/[^a-z0-9]/gi, "-")}`;
  const err = errors[path];
  const errText = Array.isArray(err) ? err.join(", ") : err;
  const str = value === undefined || value === null ? "" : String(value);
  let control: ReactNode;
  switch (field.type) {
    case "textarea":
      control = <textarea id={id} rows={3} maxLength={field.max} className={inputCls} value={str} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />;
      break;
    case "json":
      control = <textarea id={id} rows={6} className={`${inputCls} font-mono text-xs`} value={str} onChange={(e) => onChange(e.target.value)} spellCheck={false} />;
      break;
    case "html":
      control = <HtmlContentEditor value={str} onChange={onChange} placeholder={field.placeholder} />;
      break;
    case "richtext":
      control = <RichTextEditor value={str} onChange={onChange} placeholder={field.placeholder} />;
      break;
    case "richinline":
      control = <InlineRichText id={id} value={str} onChange={onChange} placeholder={field.placeholder} accents={field.accents} />;
      break;
    case "number":
      control = <input id={id} type="number" className={inputCls} value={str} onChange={(e) => onChange(e.target.value === "" ? undefined : Number(e.target.value))} />;
      break;
    case "boolean":
      return (
        <label data-fpath={path} className={`flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 ${field.half ? "" : "sm:col-span-2"}`}>
          <input type="checkbox" className="h-4 w-4 accent-teal" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          {field.label}
        </label>
      );
    case "select":
      control = (
        <select id={id} className={inputCls} value={str} onChange={(e) => onChange(e.target.value)}>
          {!field.required && <option value="">—</option>}
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
      break;
    case "image":
      control = <ImageField value={str} onChange={onChange} small={field.smallPreview} video={field.video} />;
      break;
    case "icon":
      control = <IconField value={value} onChange={onChange} />;
      break;
    case "link": {
      const v = (value as { label?: string; href?: string }) ?? {};
      control = (
        <div className="grid gap-2 sm:grid-cols-2">
          <input aria-label={`${field.label} text`} className={inputCls} value={v.label ?? ""} onChange={(e) => onChange({ ...v, label: e.target.value })} placeholder="Button text" />
          <input aria-label={`${field.label} URL`} className={inputCls} value={v.href ?? ""} onChange={(e) => onChange({ ...v, href: e.target.value })} placeholder="/contact or https://…" />
        </div>
      );
      break;
    }
    case "tags":
    case "textlist":
      control = field.type === "tags" ? (
        <TagsField value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} placeholder={field.placeholder} />
      ) : (
        <textarea
          id={id}
          rows={5}
          className={inputCls}
          value={Array.isArray(value) ? (value as string[]).join("\n") : ""}
          onChange={(e) => onChange(e.target.value.split("\n"))}
          onBlur={(e) => onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
          placeholder="One item per line"
        />
      );
      break;
    case "date":
    case "datetime": {
      const d = value ? new Date(value as string) : null;
      const local = d && !Number.isNaN(d.getTime()) ? new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, field.type === "date" ? 10 : 16) : "";
      control = <input id={id} type={field.type === "date" ? "date" : "datetime-local"} className={inputCls} value={local} onChange={(e) => onChange(e.target.value ? new Date(e.target.value).toISOString() : undefined)} />;
      break;
    }
    case "relation":
      control = <RelationField value={value as string[]} onChange={onChange} relation={field.relation!} />;
      break;
    case "list":
      control = <ListField field={field} value={value as Values[]} onChange={onChange} errors={errors} path={path} />;
      break;
    case "seo":
      control = <SeoField value={value as Values} onChange={onChange} errors={errors} path={path} />;
      break;
    case "href":
      control = <input id={id} maxLength={field.max ?? 500} className={inputCls} value={str} onChange={(e) => onChange(e.target.value)} placeholder="/contact, #section or https://…" />;
      break;
    case "group":
      control = (
        <div className="rounded-lg border border-slate-200 bg-slate-50/40 p-3">
          <FieldGroup fields={field.fields ?? []} values={(value as Values) ?? {}} onChange={onChange} errors={errors} prefix={path} />
        </div>
      );
      break;
    case "password":
      control = (
        <PasswordInput id={id} maxLength={field.max} className={inputCls} value={str} autoComplete="new-password" onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />
      );
      break;
    default:
      control = (
        <input
          id={id}
          type={field.type === "email" ? "email" : "text"}
          maxLength={field.max}
          className={`${inputCls} ${field.type === "slug" ? "font-mono text-xs" : ""}`}
          value={str}
          onChange={(e) => onChange(field.type === "slug" ? e.target.value.toLowerCase().replace(/[^a-z0-9/-]/g, "-") : e.target.value)}
          placeholder={field.placeholder}
        />
      );
  }
  const wide = ["html", "richtext", "richinline", "list", "seo", "textarea", "image", "json", "textlist", "relation", "link", "group"].includes(field.type);
  return (
    <div data-fpath={path} className={wide && !field.half ? "sm:col-span-2" : ""}>
      {!hideLabel && (
        <Label htmlFor={id} required={field.required} help={field.help}>
          {field.label}
        </Label>
      )}
      {control}
      {errText && <p className="mt-1 text-xs text-rose-600">{errText}</p>}
    </div>
  );
}

/** The parts of a coded section whose fields live directly on the parent object, minus the ones that do nothing here. */
function sectionParts(fields: FieldDef[]) {
  const parts = fields.filter((x) => x.type === "group" && x.flat);
  const dropped = new Set(parts.flatMap((x) => SECTION_LAYOUTS[x.name]?.dropGroups ?? []));
  return parts.filter((x) => !dropped.has(x.name));
}

/** How many inputs a section really offers. */
export function countSectionFields(fields: FieldDef[]): number {
  const parts = sectionParts(fields);
  return parts.length ? parts.reduce((n, p) => n + countSectionFields(p.fields ?? []), 0) : fields.filter((x) => !(x.type === "group" && x.flat)).length;
}

/** One layout for the section and its inner parts: their blocks follow each other, with no part boxes. */
function mergeLayouts(parts: FieldDef[]): SectionLayout | undefined {
  const layouts = parts.map((p) => SECTION_LAYOUTS[p.name]);
  // no hand-written layout: use the one generated from the component's own structure
  if (!layouts[0] && parts[0]?.layout) return parts[0].layout;
  if (!layouts.some(Boolean)) return undefined;
  const placed = new Set(layouts.flatMap((l) => l?.rows.flatMap((r) => r.cards.flatMap((c) => c.fields.flatMap((f) => ("join" in f ? f.join.map((j) => j.name) : [f.name])))) ?? []));
  return {
    rows: parts.flatMap((p, i) => {
      const own = layouts[i];
      if (own) return own.rows;
      const rest = (p.fields ?? []).filter((f) => !placed.has(f.name));
      return rest.length ? [{ cards: [{ title: p.label.replace(/\s*\(inner part\)$/i, ""), fields: rest.map((f) => ({ name: f.name })) }] }] : [];
    }),
    hidden: layouts.flatMap((l) => l?.hidden ?? []),
  };
}

/** A coded section as a single editor: one list of fields, arranged like the section on the website. */
function SectionEditor({ parts, values, defaults, onChange, errors, prefix }: { parts: FieldDef[]; values: Values; defaults?: Values; onChange: (v: Values) => void; errors: Errors; prefix: string }) {
  const { all, layout } = useMemo(() => ({ all: parts.flatMap((p) => p.fields ?? []), layout: mergeLayouts(parts) }), [parts]);
  return <SectionFields fields={all} values={values} defaults={defaults} onChange={onChange} errors={errors} prefix={prefix} layout={layout} />;
}

/** defaults: the website's original content (coded sections), used to mark and undo edits. */
export function FieldGroup({ fields, values, onChange, errors = {}, prefix = "", defaults }: { fields: FieldDef[]; values: Values; onChange: (v: Values) => void; errors?: Errors; prefix?: string; defaults?: Values }) {
  const v = values ?? {};
  const parts = useMemo(() => sectionParts(fields), [fields]);
  const shown = fields.filter((x) => !(x.type === "group" && x.flat));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {parts.length > 0 && <SectionEditor parts={parts} values={v} defaults={defaults} onChange={onChange} errors={errors} prefix={prefix} />}
      {shown.map((f) => {
        // two halves of one title (list items): one box, at the first half
        const halves = f.heading ? shown.filter((x) => x.heading?.id === f.heading?.id) : [];
        if (halves.length > 1) {
          if (halves[0] !== f) return null;
          const values = halves.map((x) => String(v[x.name] ?? ""));
          return (
            <div key={f.name} className="sm:col-span-2">
              <Label>{halves.every((x) => x.label.length === 1) ? "Text" : halves.map((x) => x.label).join(" + ")}</Label>
              <JoinedText
                label={f.label}
                parts={halves.map((x) => ({ name: x.name, accent: x.heading?.accent, br: x.heading?.br }))}
                values={values}
                defaults={values}
                onChange={(next) => onChange({ ...v, ...Object.fromEntries(halves.map((x, i) => [x.name, next[i]])) })}
              />
            </div>
          );
        }
        return (
        <FieldInput
          key={f.name}
          field={f}
          value={v[f.name]}
          errors={errors}
          path={prefix ? `${prefix}.${f.name}` : f.name}
          onChange={(nv) => {
            const next: Values = { ...v, [f.name]: nv };
            // Auto-fill slugs while the slug still matches the source field.
            for (const s of fields.filter((x) => x.type === "slug" && x.from === f.name)) {
              if (!v[s.name] || v[s.name] === slugify(String(v[f.name] ?? ""))) next[s.name] = slugify(String(nv ?? ""));
            }
            onChange(next);
          }}
        />
        );
      })}
    </div>
  );
}
