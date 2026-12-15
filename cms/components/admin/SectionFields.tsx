"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AlignLeft, FormInput, Heading, ImageIcon, Link2, List, MousePointerClick, RotateCcw, Search, Shapes, Type } from "lucide-react";
import { FieldInput, useOnFocus, type FieldDef } from "./fields";
import { JoinedText } from "./JoinedText";
import type { JoinPart, SectionLayout, SingleField } from "./section-layouts";

type Values = Record<string, unknown>;
type Errors = Record<string, string | string[]>;

/**
 * Friendly editor for a coded section's content (the auto-detected texts, links and images of a
 * website section). Instead of one long list of "Text: …" inputs it shows typed cards (heading,
 * paragraph, button, image…), pairs a button's text with its link and an image with its
 * description, offers filter tabs + search, and marks/undoes what was changed from the original.
 * With a `layout` (see section-layouts.ts) the fields are arranged like the section on the website,
 * in a compact form, and a heading made of several pieces is edited in one box.
 */

type Kind = "heading" | "text" | "paragraph" | "button" | "link" | "image" | "alt" | "form" | "list" | "icon";
type Tab = "all" | "text" | "buttons" | "images" | "lists" | "form";

const KIND: Record<Kind, { label: string; icon: typeof Type; cls: string; tab: Tab }> = {
  heading: { label: "Heading", icon: Heading, cls: "bg-indigo-50 text-indigo-700 ring-indigo-200", tab: "text" },
  text: { label: "Text", icon: Type, cls: "bg-slate-100 text-slate-700 ring-slate-200", tab: "text" },
  paragraph: { label: "Paragraph", icon: AlignLeft, cls: "bg-sky-50 text-sky-700 ring-sky-200", tab: "text" },
  button: { label: "Button", icon: MousePointerClick, cls: "bg-teal-50 text-teal-700 ring-teal-200", tab: "buttons" },
  link: { label: "Link", icon: Link2, cls: "bg-teal-50 text-teal-700 ring-teal-200", tab: "buttons" },
  image: { label: "Image", icon: ImageIcon, cls: "bg-amber-50 text-amber-700 ring-amber-200", tab: "images" },
  alt: { label: "Image description", icon: ImageIcon, cls: "bg-amber-50 text-amber-700 ring-amber-200", tab: "images" },
  form: { label: "Form text", icon: FormInput, cls: "bg-violet-50 text-violet-700 ring-violet-200", tab: "form" },
  list: { label: "List", icon: List, cls: "bg-rose-50 text-rose-700 ring-rose-200", tab: "lists" },
  icon: { label: "Icon", icon: Shapes, cls: "bg-emerald-50 text-emerald-700 ring-emerald-200", tab: "images" },
};

const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "text", label: "Headings & text" },
  { id: "buttons", label: "Buttons & links" },
  { id: "images", label: "Images & icons" },
  { id: "lists", label: "Lists & cards" },
  { id: "form", label: "Form texts" },
];

function classify(f: FieldDef): { kind: Kind; sub?: string } {
  // "Icon · Custom Features": show which item the icon belongs to
  if (f.type === "icon") return { kind: "icon", sub: (f.label.split("·")[1] ?? "").trim() || undefined };
  if (f.type === "list" || f.type === "textlist") return { kind: "list" };
  if (f.type === "image") return { kind: "image" };
  if (f.type === "href") return { kind: "link" };
  const prefix = (f.label.match(/^([^:]+):/) ?? [])[1]?.trim() ?? "";
  const h = prefix.match(/^Heading \((H\d)\)/);
  if (h) return { kind: "heading", sub: h[1] };
  if (/^Paragraph/i.test(prefix) || f.type === "richinline") return { kind: "paragraph" };
  if (/^(Link text|Button text)/i.test(prefix)) return { kind: "button" };
  if (/^Image alt/i.test(prefix)) return { kind: "alt" };
  if (/^(Placeholder|Option)/i.test(prefix)) return { kind: "form", sub: (prefix.match(/\(([^)]+)\)/) ?? [])[1] };
  return { kind: "text" };
}

type Block =
  | { type: "single"; kind: Kind; sub?: string; field: FieldDef }
  | { type: "button"; text: FieldDef; href: FieldDef }
  | { type: "image"; image: FieldDef; alt: FieldDef }
  | { type: "joined"; label: string; sub?: string; parts: (JoinPart & { field: FieldDef })[] };

/** Walk the fields in page order and pair link+text (buttons) and image+description. */
function toBlocks(fields: FieldDef[]): Block[] {
  const out: Block[] = [];
  const joined = new Set<FieldDef>();
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    if (joined.has(f)) continue;
    // a heading the website builds from several pieces: one box for all of them
    const pieces = f.heading ? fields.filter((x) => x.heading?.id === f.heading?.id) : [];
    if (pieces.length > 1) {
      pieces.forEach((x) => joined.add(x));
      const sub = pieces.map((x) => classify(x)).find((x) => x.kind === "heading")?.sub;
      out.push({ type: "joined", label: f.heading?.text ? "Text" : "Heading", sub, parts: pieces.map((x) => ({ name: x.name, accent: x.heading?.accent, br: x.heading?.br, field: x })) });
      continue;
    }
    const c = classify(f);
    // A button's arrow icon sits between its link and its text in the code; look past icons so the
    // link and text still end up side by side (the icons are listed right after the pair).
    let n = i + 1;
    while (fields[n] && classify(fields[n]).kind === "icon") n++;
    const skipped = (c.kind === "link" || c.kind === "button") && n > i + 1 ? fields.slice(i + 1, n) : [];
    const next = skipped.length ? fields[n] : fields[i + 1];
    const nc = next ? classify(next) : null;
    const withIcons = () => {
      for (const ic of skipped) out.push({ type: "single", kind: "icon", sub: classify(ic).sub, field: ic });
    };
    if (c.kind === "link" && next && nc && (nc.kind === "button" || nc.kind === "text")) {
      out.push({ type: "button", href: f, text: next });
      withIcons();
      i = skipped.length ? n : i + 1;
    } else if (c.kind === "button" && next && nc?.kind === "link") {
      out.push({ type: "button", text: f, href: next });
      withIcons();
      i = skipped.length ? n : i + 1;
    } else if (c.kind === "image" && next && nc?.kind === "alt") {
      out.push({ type: "image", image: f, alt: next });
      i++;
    } else out.push({ type: "single", kind: c.kind, sub: c.sub, field: f });
  }
  return out;
}

/** Group the fields into the layout's cards; pairing happens inside a card only. */
function arrange(fields: FieldDef[], layout: SectionLayout) {
  const byName = new Map(fields.map((f) => [f.name, f]));
  /** per field name: the layout's label, width and mirrored fields */
  const options = new Map<string, SingleField>();
  const used = new Set<string>(layout.hidden);
  const prepare = (f: FieldDef, o?: SingleField): FieldDef => ({
    ...f,
    ...(o?.as ? { type: o.as } : null),
    smallPreview: o?.smallPreview,
    collapsed: f.type === "list",
  });
  const rows = layout.rows.map((row) => ({
    columns: row.columns ?? "",
    cards: row.cards.map((c) => {
      const blocks: Block[] = [];
      let run: FieldDef[] = [];
      const flush = () => {
        blocks.push(...toBlocks(run));
        run = [];
      };
      for (const item of c.fields) {
        if ("join" in item) {
          flush();
          const parts = item.join.flatMap((part) => {
            const field = byName.get(part.name);
            return field ? [{ ...part, field }] : [];
          });
          parts.forEach((part) => used.add(part.name));
          if (parts.length) blocks.push({ type: "joined", label: item.label, parts });
          continue;
        }
        const f = byName.get(item.name);
        if (!f) continue;
        used.add(f.name);
        item.also?.forEach((n) => used.add(n));
        options.set(f.name, item);
        run.push(prepare(f, item));
      }
      flush();
      return { title: c.title, note: c.note, blocks };
    }),
  }));
  const rest = fields.filter((f) => !used.has(f.name));
  if (rest.length) rows.push({ columns: "", cards: [{ title: "Other fields", note: undefined, blocks: toBlocks(rest.map((f) => prepare(f))) }] });
  return { rows, options };
}

const blockKind = (b: Block): Kind => (b.type === "button" ? "button" : b.type === "image" ? "image" : b.type === "joined" ? (/heading/i.test(b.label) ? "heading" : "text") : b.kind);
const blockFields = (b: Block): FieldDef[] =>
  b.type === "button" ? [b.text, b.href] : b.type === "image" ? [b.image, b.alt] : b.type === "joined" ? b.parts.map((p) => p.field) : [b.field];
const wide = (b: Block) => b.type !== "single" || ["paragraph", "list", "image"].includes(b.kind);
const same = (a: unknown, b: unknown) => JSON.stringify(a ?? "") === JSON.stringify(b ?? "");
/** The server stores "&" from formatting fields as "&amp;"; show people the character. */
const unescapeText = (s: string) => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (m, e: string) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " })[e] ?? m);
const plain = (v: unknown) => (typeof v === "string" ? v.replace(/<[^>]+>/g, "").trim() : "");

function Chip({ kind, sub }: { kind: Kind; sub?: string }) {
  const k = KIND[kind];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold ring-1 ring-inset ${k.cls}`}>
      <k.icon className="h-3.5 w-3.5" />
      {k.label}
      {sub && <span className="opacity-70">{sub}</span>}
    </span>
  );
}

export function SectionFields({
  fields,
  values,
  defaults = {},
  onChange,
  errors = {},
  prefix = "",
  layout,
}: {
  fields: FieldDef[];
  values: Values;
  defaults?: Values;
  onChange: (v: Values) => void;
  errors?: Errors;
  prefix?: string;
  layout?: SectionLayout;
}) {
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  // the visual editor asks for one of these fields: make sure no tab/search hides it
  useOnFocus((fp) => {
    const first = (prefix && fp.startsWith(`${prefix}.`) ? fp.slice(prefix.length + 1) : fp).split(".")[0];
    if (fields.some((f) => f.name === first) && (tab !== "all" || q)) {
      setTab("all");
      setQ("");
    }
  });
  const arranged = useMemo(() => (layout ? arrange(fields, layout) : null), [fields, layout]);
  const blocks = useMemo(() => (arranged ? arranged.rows.flatMap((r) => r.cards.flatMap((c) => c.blocks)) : toBlocks(fields)), [arranged, fields]);
  const v = values ?? {};
  /** A field and the fields that mirror it. */
  const linked = (name: string) => [name, ...(arranged?.options.get(name)?.also ?? [])];
  const isEdited = (f: FieldDef) => linked(f.name).some((n) => n in defaults && !same(v[n], defaults[n]));
  const edited = blocks.filter((b) => blockFields(b).some(isEdited)).length;

  const counts = useMemo(() => {
    const c: Record<Tab, number> = { all: blocks.length, text: 0, buttons: 0, images: 0, lists: 0, form: 0 };
    for (const b of blocks) c[KIND[blockKind(b)].tab]++;
    return c;
  }, [blocks]);

  const needle = q.trim().toLowerCase();
  const shown = blocks.filter((b) => {
    if (tab !== "all" && KIND[blockKind(b)].tab !== tab) return false;
    if (!needle) return true;
    return blockFields(b).some((f) => `${f.label} ${plain(v[f.name])} ${plain(defaults[f.name])}`.toLowerCase().includes(needle));
  });

  const set = (name: string, nv: unknown) => {
    const next = { ...v };
    for (const n of linked(name)) next[n] = nv;
    onChange(next);
  };
  const undo = (b: Block) => {
    const next = { ...v };
    for (const f of blockFields(b)) for (const n of linked(f.name)) if (n in defaults) next[n] = defaults[n];
    onChange(next);
  };

  const input = (f: FieldDef, hideLabel = true, labelOverride?: string) => (
    <FieldInput
      field={labelOverride ? { ...f, label: labelOverride } : f}
      value={v[f.name]}
      errors={errors}
      path={prefix ? `${prefix}.${f.name}` : f.name}
      onChange={(nv) => set(f.name, nv)}
      hideLabel={hideLabel}
    />
  );

  const editedBadge = (b: Block) => (
    <span className="flex items-center gap-2">
      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">Edited</span>
      <button type="button" onClick={() => undo(b)} className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-teal" title="Back to the website's original">
        <RotateCcw className="h-3 w-3" /> Undo
      </button>
    </span>
  );
  const original = (f: FieldDef) =>
    isEdited(f) && plain(defaults[f.name]) ? (
      <p className="mt-1.5 truncate text-[11px] text-slate-400" title={plain(defaults[f.name])}>
        Original: {plain(defaults[f.name])}
      </p>
    ) : null;
  const caption = "mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400";

  /** One box for all pieces of a heading; formatted pieces keep their own editors, stacked. */
  const joinedBody = (b: Extract<Block, { type: "joined" }>): ReactNode => {
    const text = (p: { name: string; field: FieldDef }, from: Values) => (p.field.type === "richinline" ? unescapeText(String(from[p.name] ?? "")) : String(from[p.name] ?? ""));
    const formatted = b.parts.some((p) => /<[a-z]/i.test(`${v[p.name] ?? ""}${defaults[p.name] ?? ""}`));
    if (formatted)
      return (
        <div className="space-y-2">
          {b.parts.map((p) => (
            <div key={p.name}>{input(p.field)}</div>
          ))}
        </div>
      );
    return (
      <>
        {/* anchors, so "click the text on the website" still finds this box */}
        {b.parts.map((p) => (
          <span key={p.name} data-fpath={prefix ? `${prefix}.${p.name}` : p.name} />
        ))}
        <JoinedText
          label={b.label}
          parts={b.parts}
          values={b.parts.map((p) => text(p, v))}
          defaults={b.parts.map((p) => text(p, defaults))}
          onChange={(next) => onChange({ ...v, ...Object.fromEntries(b.parts.map((p, i) => [p.name, next[i]])) })}
        />
      </>
    );
  };

  const card = (b: Block): ReactNode => {
    const changed = blockFields(b).some(isEdited);
    const kind = blockKind(b);
    return (
      <div
        key={blockFields(b)[0].name}
        className={`min-w-0 rounded-2xl border bg-white p-4 transition ${changed ? "border-amber-300 shadow-[0_0_0_3px_rgba(251,191,36,0.12)]" : "border-slate-200 hover:border-slate-300"} ${wide(b) ? "sm:col-span-2" : ""}`}
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <Chip kind={kind} sub={b.type === "single" || b.type === "joined" ? b.sub : undefined} />
          {changed && editedBadge(b)}
        </div>
        {b.type === "joined" ? (
          joinedBody(b)
        ) : b.type === "button" ? (
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
            <div>
              <p className={caption}>Button text</p>
              {input(b.text)}
              {original(b.text)}
            </div>
            <div>
              <p className={caption}>Opens (link)</p>
              {input(b.href)}
              {original(b.href)}
            </div>
          </div>
        ) : b.type === "image" ? (
          <div className="space-y-3">
            {input(b.image)}
            <div>
              <p className={caption}>Image description</p>
              {input(b.alt)}
              <p className="mt-1.5 text-[11px] text-slate-400">Helps Google and screen readers understand the image.</p>
            </div>
          </div>
        ) : b.kind === "list" ? (
          input(b.field, false, b.field.label.replace(/^[^:]+:\s*/, ""))
        ) : (
          <>
            {input(b.field)}
            {original(b.field)}
          </>
        )}
      </div>
    );
  };

  /** The layout's compact form of a block: a label and its inputs, without a box of its own. */
  const compact = (b: Block): ReactNode => {
    const changed = blockFields(b).some(isEdited);
    const kind = blockKind(b);
    const first = blockFields(b)[0];
    const custom = blockFields(b)
      .map((f) => arranged?.options.get(f.name)?.label)
      .find(Boolean);
    const title = b.type === "joined" ? b.label : (custom ?? KIND[kind].label);
    const half = b.type === "single" && !!arranged?.options.get(first.name)?.half;
    const Icon = KIND[kind].icon;
    return (
      <div key={first.name} className={`flex min-w-0 flex-col ${half ? "" : "col-span-2"} ${changed ? "rounded-xl bg-amber-50/70 p-2 ring-1 ring-amber-300" : ""}`}>
        <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            {title}
          </span>
          {changed && editedBadge(b)}
        </div>
        {b.type === "joined" ? (
          joinedBody(b)
        ) : b.type === "button" ? (
          <div className="@container">
            <div className="grid gap-2 @sm:grid-cols-2">
              <div>
                <p className={caption}>Text</p>
                {input(b.text)}
                {original(b.text)}
              </div>
              <div>
                <p className={caption}>Opens (link)</p>
                {input(b.href)}
                {original(b.href)}
              </div>
            </div>
          </div>
        ) : b.type === "image" ? (
          <div className="space-y-2">
            {input(b.image)}
            <div>
              <p className={caption}>Image description (for Google)</p>
              {input(b.alt)}
            </div>
          </div>
        ) : b.kind === "list" ? (
          input(b.field, true, title)
        ) : (
          // mt-auto keeps two half-width inputs level when one label wraps onto two lines
          <div className="mt-auto">
            {input(b.field)}
            {original(b.field)}
          </div>
        )}
      </div>
    );
  };

  /** Website-like view: the same rows and cards as the live section. Filtering hides empty cards. */
  const visible = new Set(shown);
  const websiteView = arranged && (
    <div className="@container space-y-4">
      {arranged.rows.map((row, r) => {
        const cards = row.cards.map((c) => ({ ...c, blocks: c.blocks.filter((b) => visible.has(b)) })).filter((c) => c.blocks.length);
        if (!cards.length) return null;
        return (
          <div key={r} className={`grid grid-cols-1 gap-4 ${cards.length === row.cards.length ? row.columns : ""}`}>
            {cards.map((c) => (
              <section key={c.title} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4">
                <h4 className="mb-3 border-b border-slate-100 pb-2 text-sm font-bold text-slate-800">{c.title}</h4>
                {c.note && <p className="mb-3 text-xs text-slate-500">{c.note}</p>}
                <div className="grid grid-cols-2 content-start gap-x-3 gap-y-3.5">{c.blocks.map(compact)}</div>
              </section>
            ))}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="min-w-0 sm:col-span-2">
      {/* toolbar */}
      <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-2 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1">
          {TABS.filter((t) => t.id === "all" || counts[t.id] > 0).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${tab === t.id ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" : "text-slate-500 hover:text-slate-800"}`}
            >
              {t.label} <span className="ml-0.5 text-slate-400">{counts[t.id]}</span>
            </button>
          ))}
        </div>
        <label className="relative lg:ml-auto lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Find text in this section…"
            className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
          />
        </label>
      </div>
      {edited > 0 && (
        <p className="mb-3 text-xs text-amber-700">
          {edited} {edited === 1 ? "change" : "changes"} in this section. Click <b>Save draft</b> to keep them, then <b>Publish</b> to show them on the website.
        </p>
      )}
      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">Nothing matches. Try another tab or search word.</p>
      ) : websiteView ? (
        websiteView
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">{shown.map(card)}</div>
      )}
    </div>
  );
}
