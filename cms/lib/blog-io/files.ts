import "server-only";
import { HttpError } from "@/lib/api";
import { decodeEntities } from "./content";
import type { NormPost, ParsedFile } from "./types";
import { isWordPressExport, parseWordPress } from "./wordpress";

/* Reading and writing the JSON / CSV files of the blog import & export. */

export const JSON_FORMAT = "promanage-blogs";

const str = (v: unknown, max = 100000) => (typeof v === "string" ? v.trim().slice(0, max) : typeof v === "number" ? String(v) : "");
const date = (v: unknown) => {
  if (!v) return undefined;
  const d = new Date(String(v));
  return Number.isNaN(d.getTime()) ? undefined : d;
};
const list = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => str(x, 300)).filter(Boolean) : typeof v === "string" ? v.split(/[,;|\n]/).map((x) => x.trim()).filter(Boolean) : []);
const bool = (v: unknown) => (typeof v === "boolean" ? v : /^(1|true|yes)$/i.test(String(v ?? "")));
const status = (v: unknown, when?: Date): NormPost["status"] => {
  const s = String(v ?? "").toLowerCase();
  if (/^(publish|published|live)$/.test(s)) return "published";
  if (/^(future|scheduled)$/.test(s)) return "scheduled";
  if (/^(draft|pending|private|)$/.test(s)) return s === "" && when ? "published" : "draft";
  return "draft";
};

/* ---------------------------------------------------------------- CSV ---- */

/** RFC 4180: quoted cells may hold commas, quotes ("") and line breaks. */
export function parseCsvRows(text: string): string[][] {
  // Excel in many countries saves CSV with ";" between the cells
  const first = text.replace(/^\uFEFF/, "").split(/\r?\n/, 1)[0] ?? "";
  const delim = first.includes(";") && !first.includes(",") ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let q = false;
  const s = text.replace(/^﻿/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') {
        if (s[i + 1] === '"') { cell += '"'; i++; } else q = false;
      } else cell += c;
    } else if (c === '"') q = true;
    else if (c === delim) { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(cell);
      cell = "";
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  return rows;
}

const ALIASES: Record<string, string[]> = {
  title: ["title", "post_title", "name", "headline"],
  slug: ["slug", "post_name", "permalink", "url_slug"],
  status: ["status", "post_status"],
  published_at: ["published_at", "publish_date", "date", "post_date", "published", "publishedat"],
  excerpt: ["excerpt", "summary", "description", "post_excerpt"],
  categories: ["categories", "category"],
  tags: ["tags", "tag"],
  author: ["author", "author_name"],
  featured_image: ["featured_image", "image", "thumbnail", "featuredimage", "featured image", "cover"],
  seo_title: ["seo_title", "meta_title"],
  seo_description: ["seo_description", "meta_description"],
  old_url: ["old_url", "old_path", "redirect_from", "legacy_url"],
  content: ["content", "body", "html", "post_content", "text"],
};

export function parseCsv(text: string): ParsedFile {
  const rows = parseCsvRows(text);
  if (rows.length < 2) throw new HttpError(422, "The CSV has no rows. The first line must be the column names (title, content, …).");
  const head = rows[0].map((h) => h.trim().toLowerCase());
  const col = (key: string) => head.findIndex((h) => ALIASES[key].includes(h));
  if (col("title") < 0) throw new HttpError(422, 'The CSV needs a "title" column. Download the CSV template from Export for the right columns.');
  const get = (r: string[], key: string) => (col(key) >= 0 ? (r[col(key)] ?? "").trim() : "");
  const posts: NormPost[] = [];
  for (const r of rows.slice(1)) {
    const title = get(r, "title");
    if (!title) continue;
    const published = date(get(r, "published_at"));
    posts.push({
      title,
      slug: get(r, "slug") || undefined,
      oldPath: get(r, "old_url") || undefined,
      excerpt: get(r, "excerpt") || undefined,
      content: get(r, "content"),
      featuredImage: get(r, "featured_image") || undefined,
      categories: list(get(r, "categories")).map((name) => ({ name })),
      tags: list(get(r, "tags")),
      author: get(r, "author") || undefined,
      seo: { title: get(r, "seo_title") || undefined, description: get(r, "seo_description") || undefined },
      status: status(get(r, "status"), published),
      publishedAt: published,
    });
  }
  return { format: "CSV", posts };
}

export function toCsv(rows: string[][]): string {
  const cell = (v: string) => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  return "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
}

/* --------------------------------------------------------------- JSON ---- */

function fromJsonPost(p: Record<string, unknown>): NormPost | null {
  const rendered = (v: unknown) => (v && typeof v === "object" && "rendered" in v ? str((v as { rendered: unknown }).rendered) : str(v));
  const title = decodeEntities(rendered(p.title)).trim();
  if (!title) return null;
  const seo = (p.seo && typeof p.seo === "object" ? p.seo : {}) as Record<string, unknown>;
  const published = date(p.publishedAt ?? p.date_gmt ?? p.date);
  const faqs = Array.isArray(p.faqs)
    ? (p.faqs as Record<string, unknown>[]).map((f) => ({ question: str(f.question, 300), answer: str(f.answer, 4000) })).filter((f) => f.question && f.answer)
    : undefined;
  return {
    title,
    slug: str(p.slug, 200) || undefined,
    redirectFrom: list(p.redirectFrom),
    excerpt: rendered(p.excerpt) ? decodeEntities(rendered(p.excerpt).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim() : undefined,
    content: rendered(p.content),
    featuredImage: str(p.featuredImage, 600) || undefined,
    categories: (Array.isArray(p.categories) ? p.categories : []).flatMap((c) =>
      typeof c === "string" ? [{ name: c }] : c && typeof c === "object" && str((c as { name?: unknown }).name) ? [{ name: str((c as { name: unknown }).name), slug: str((c as { slug?: unknown }).slug) || undefined }] : [],
    ),
    tags: list(p.tags),
    author: str(p.author, 120) || undefined,
    authorImage: str(p.authorImage, 600) || undefined,
    authorRole: str(p.authorRole, 160) || undefined,
    authorBio: str(p.authorBio, 600) || undefined,
    keyTakeaways: list(p.keyTakeaways),
    faqs,
    seo: {
      title: str(seo.title) || undefined,
      description: str(seo.description) || undefined,
      canonical: str(seo.canonical) || undefined,
      ogTitle: str(seo.ogTitle) || undefined,
      ogDescription: str(seo.ogDescription) || undefined,
      ogImage: str(seo.ogImage) || undefined,
      robotsIndex: seo.robotsIndex === false ? false : undefined,
      robotsFollow: seo.robotsFollow === false ? false : undefined,
    },
    schemaType: str(p.schemaType) || undefined,
    status: status(p.status, published),
    publishedAt: published,
    createdAt: date(p.createdAt),
    updatedAt: date(p.updatedAt ?? p.modified_gmt),
    featured: bool(p.featured),
    readingTime: Number(p.readingTime) > 0 ? Number(p.readingTime) : undefined,
  };
}

export function parseJson(text: string): ParsedFile {
  let data: unknown;
  try {
    data = JSON.parse(text.replace(/^﻿/, ""));
  } catch {
    throw new HttpError(422, "This is not a valid JSON file.");
  }
  const obj = data && typeof data === "object" && !Array.isArray(data) ? (data as Record<string, unknown>) : null;
  const arr = Array.isArray(data) ? data : Array.isArray(obj?.posts) ? (obj!.posts as unknown[]) : null;
  if (!arr) throw new HttpError(422, 'The JSON must be a ProManage export ({ "format": "promanage-blogs", "posts": [...] }) or a list of posts.');
  const posts = arr.flatMap((p) => (p && typeof p === "object" ? [fromJsonPost(p as Record<string, unknown>)] : [])).filter((p): p is NormPost => !!p);
  const wpApi = arr.length > 0 && arr.every((p) => p && typeof p === "object" && "content" in p && typeof (p as { content: unknown }).content === "object");
  return { format: wpApi ? "WordPress JSON" : "ProManage JSON", site: obj ? str(obj.site) || undefined : undefined, posts };
}

/* ------------------------------------------------------------- detect ---- */

export function parseAnyFile(fileName: string, text: string): ParsedFile {
  const head = text.replace(/^﻿/, "").trimStart().slice(0, 600);
  let parsed: ParsedFile;
  if (head.startsWith("<")) {
    if (!isWordPressExport(text)) throw new HttpError(422, "This XML is not a WordPress export. In WordPress open Tools → Export → Posts → Download Export File.");
    parsed = parseWordPress(text);
  } else if (head.startsWith("{") || head.startsWith("[")) parsed = parseJson(text);
  else if (/\.(csv|txt)$/i.test(fileName) || /,/.test(head.split("\n")[0] ?? "")) parsed = parseCsv(text);
  else throw new HttpError(422, "Unsupported file. Use a WordPress export (.xml), a ProManage export (.json) or a .csv file.");
  if (!parsed.posts.length) throw new HttpError(422, "No blog posts were found in this file.");
  if (parsed.posts.length > 3000) throw new HttpError(422, "This file has more than 3000 posts. Split it into smaller files.");
  return parsed;
}
