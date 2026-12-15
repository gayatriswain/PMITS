import "server-only";
import { cleanPath, decodeEntities } from "./content";
import type { NormPost, ParsedFile } from "./types";

/* Reads a WordPress export (Tools -> Export -> Posts, a "WXR" .xml file). */

/** Text of an XML element; CDATA parts are joined (a "]]>" inside the text is stored as several parts). */
function unwrap(raw: string | undefined): string {
  if (raw === undefined) return "";
  if (raw.includes("<![CDATA[")) return [...raw.matchAll(/<!\[CDATA\[([\s\S]*?)\]\]>/g)].map((m) => m[1]).join("");
  return decodeEntities(raw);
}
const el = (item: string, name: string) => unwrap(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1]);

function parseDate(gmt: string, local: string): Date | undefined {
  const use = gmt && !gmt.startsWith("0000") ? gmt : local && !local.startsWith("0000") ? local : "";
  if (!use) return undefined;
  const d = new Date(use.replace(" ", "T") + "Z");
  return Number.isNaN(d.getTime()) ? undefined : d;
}

/** The "custom FAQs" field some themes keep is stored by PHP's serialize(): a:1:{i:0;a:2:{s:8:"question";s:5:"Hello";...}} (lengths in bytes). */
function phpUnserialize(str: string): unknown {
  const buf = Buffer.from(str, "utf8");
  let p = 0;
  const until = (ch: string) => {
    const i = buf.indexOf(ch, p);
    const s = buf.toString("utf8", p, i);
    p = i + 1;
    return s;
  };
  const read = (): unknown => {
    const t = String.fromCharCode(buf[p]);
    if (t === "N") { p += 2; return null; }
    p += 2;
    if (t === "i" || t === "d") return Number(until(";"));
    if (t === "b") return until(";") === "1";
    if (t === "s") {
      const len = Number(until(":"));
      p += 1;
      const s = buf.toString("utf8", p, p + len);
      p += len + 2;
      return s;
    }
    if (t === "a") {
      const n = Number(until(":"));
      p += 1;
      const out: Record<string, unknown> = {};
      for (let i = 0; i < n; i++) { const k = read(); out[String(k)] = read(); }
      p += 1;
      return out;
    }
    throw new Error(`unsupported serialized value "${t}"`);
  };
  return read();
}

function parseFaqs(raw: string | undefined): { question: string; answer: string }[] {
  if (!raw) return [];
  try {
    return Object.values(phpUnserialize(raw) as Record<string, { question?: string; answer?: string }>)
      .map((f) => ({
        question: decodeEntities(String(f.question ?? "").replace(/<[^>]*>/g, "")).trim().slice(0, 300),
        answer: decodeEntities(String(f.answer ?? "").replace(/<[^>]*>/g, "")).trim().slice(0, 4000),
      }))
      .filter((f) => f.question && f.answer);
  } catch {
    return [];
  }
}

/** Yoast writes "%%title%% %%sep%% %%sitename%%" for "use the default"; fill what we can and drop the rest. */
const seoText = (s: string | undefined, title: string) =>
  decodeEntities(s ?? "")
    .replace(/%%title%%/g, title)
    .replace(/%%[a-z_]+%%/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();

export function isWordPressExport(text: string) {
  return /<wp:post_type>/.test(text) && /<rss\b|<channel>/.test(text);
}

export function parseWordPress(xml: string): ParsedFile {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const attachments = new Map<string, { url: string; alt: string }>();
  const raw: { it: string; meta: Record<string, string> }[] = [];
  for (const it of items) {
    const type = el(it, "wp:post_type");
    const meta: Record<string, string> = {};
    for (const m of it.matchAll(/<wp:postmeta>\s*<wp:meta_key>([\s\S]*?)<\/wp:meta_key>\s*<wp:meta_value>([\s\S]*?)<\/wp:meta_value>\s*<\/wp:postmeta>/g)) meta[unwrap(m[1])] = unwrap(m[2]);
    if (type === "attachment") attachments.set(el(it, "wp:post_id"), { url: el(it, "wp:attachment_url"), alt: meta._wp_attachment_image_alt ?? "" });
    else if (type === "post") raw.push({ it, meta });
  }

  const posts: NormPost[] = [];
  for (const { it, meta } of raw) {
    const wpStatus = el(it, "wp:status");
    if (wpStatus === "trash" || wpStatus === "auto-draft" || wpStatus === "inherit") continue;
    const title = decodeEntities(el(it, "title")).trim();
    if (!title) continue;
    const categories: NormPost["categories"] = [];
    const tags: string[] = [];
    for (const c of it.matchAll(/<category domain="(category|post_tag)" nicename="([^"]*)">([\s\S]*?)<\/category>/g)) {
      if (c[1] === "category") categories.push({ slug: decodeEntities(c[2]), name: decodeEntities(unwrap(c[3])) });
      else tags.push(decodeEntities(unwrap(c[3])));
    }
    const thumb = attachments.get(meta._thumbnail_id ?? "");
    const link = el(it, "link");
    let oldPath: string | undefined;
    if (wpStatus === "publish" && link) {
      try { oldPath = cleanPath(new URL(link).pathname) ?? undefined; } catch { /* not an address */ }
    }
    const metaDesc = seoText(meta._yoast_wpseo_metadesc, title);
    const metaTitle = seoText(meta._yoast_wpseo_title, title);
    const excerpt = decodeEntities(el(it, "excerpt:encoded").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
    const faqs = parseFaqs(meta._custom_faqs);
    posts.push({
      title,
      slug: el(it, "wp:post_name") || undefined,
      oldPath,
      excerpt: excerpt || metaDesc || undefined,
      content: el(it, "content:encoded"),
      featuredImage: thumb?.url || undefined,
      featuredAlt: thumb?.alt || undefined,
      categories,
      tags,
      faqs,
      seo: { title: metaTitle || undefined, description: metaDesc || undefined },
      status: wpStatus === "publish" ? "published" : wpStatus === "future" ? "scheduled" : "draft",
      publishedAt: parseDate(el(it, "wp:post_date_gmt"), el(it, "wp:post_date")),
      createdAt: parseDate(el(it, "wp:post_date_gmt"), el(it, "wp:post_date")),
      updatedAt: parseDate(el(it, "wp:post_modified_gmt"), el(it, "wp:post_modified")),
    });
  }
  return { format: "WordPress export", site: el(xml, "wp:base_site_url") || el(xml, "link") || undefined, posts };
}
