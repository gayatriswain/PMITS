import "server-only";
import { connectDB } from "@/lib/mongodb";
import { Blog, BlogCategory } from "@/models";
import { env } from "@/lib/env";
import { escapeRegex } from "@/lib/api";
import { JSON_FORMAT, toCsv } from "./files";

/* Writes the blog posts of Admin -> Blogs as a file that can be imported again (here or in another ProManage CMS). */

export type ExportFilter = { status?: string; category?: string; q?: string };

type Cat = { _id: unknown; name: string; slug: string; description?: string; order?: number };
type Doc = Record<string, unknown> & { categories?: unknown[] };

/** Files of this CMS are written with their full address, so the importer of another CMS can download them. */
const absolute = (v: unknown) => (typeof v === "string" && v.startsWith("/uploads/") ? `${env.appUrl}${v}` : (v as string | undefined));
const absoluteHtml = (html: unknown) => (typeof html === "string" ? html.replace(/(src|href)="(\/uploads\/[^"]*)"/g, (_m, a, p) => `${a}="${env.appUrl}${p}"`) : "");
const iso = (d: unknown) => (d ? new Date(d as string).toISOString() : undefined);

async function load(filter: ExportFilter) {
  await connectDB();
  const q: Record<string, unknown> = {};
  if (["draft", "scheduled", "published"].includes(filter.status ?? "")) q.status = filter.status;
  if (filter.category && /^[a-f0-9]{24}$/i.test(filter.category)) q.categories = filter.category;
  if (filter.q) q.$or = ["title", "slug", "excerpt", "author"].map((f) => ({ [f]: { $regex: escapeRegex(filter.q!.slice(0, 100)), $options: "i" } }));
  const [docs, cats] = await Promise.all([Blog.find(q).sort({ publishedAt: -1, createdAt: -1 }).lean<Doc[]>(), BlogCategory.find({}).sort({ order: 1, name: 1 }).lean<Cat[]>()]);
  const catById = new Map(cats.map((c) => [String(c._id), c]));
  return { docs, cats, catById };
}

export async function exportBlogsJson(filter: ExportFilter) {
  const { docs, cats, catById } = await load(filter);
  const used = new Set(docs.flatMap((d) => (d.categories ?? []).map(String)));
  const body = {
    format: JSON_FORMAT,
    version: 1,
    exportedAt: new Date().toISOString(),
    site: env.appUrl,
    categories: cats.filter((c) => used.has(String(c._id))).map((c) => ({ name: c.name, slug: c.slug, description: c.description, order: c.order })),
    posts: docs.map((d) => {
      const seo = (d.seo ?? {}) as Record<string, unknown>;
      return {
        title: d.title,
        slug: d.slug,
        status: d.status,
        publishedAt: iso(d.publishedAt),
        createdAt: iso(d.createdAt),
        updatedAt: iso(d.updatedAt),
        excerpt: d.excerpt,
        content: absoluteHtml(d.content),
        featuredImage: absolute(d.featuredImage),
        categories: (d.categories ?? []).map((id) => catById.get(String(id))).filter(Boolean).map((c) => ({ name: c!.name, slug: c!.slug })),
        tags: d.tags,
        author: d.author,
        authorRole: d.authorRole,
        authorImage: absolute(d.authorImage),
        authorBio: d.authorBio,
        keyTakeaways: d.keyTakeaways,
        faqs: d.faqs,
        readingTime: d.readingTime,
        featured: d.featured,
        schemaType: d.schemaType,
        redirectFrom: d.redirectFrom,
        seo: { ...seo, ogImage: absolute(seo.ogImage) },
      };
    }),
  };
  return { text: JSON.stringify(body, null, 2), count: docs.length };
}

export const CSV_HEADER = ["title", "slug", "status", "published_at", "excerpt", "categories", "tags", "author", "featured_image", "seo_title", "seo_description", "old_url", "content"];

export async function exportBlogsCsv(filter: ExportFilter) {
  const { docs, catById } = await load(filter);
  const rows = [CSV_HEADER];
  for (const d of docs) {
    const seo = (d.seo ?? {}) as Record<string, string | undefined>;
    rows.push([
      String(d.title ?? ""),
      String(d.slug ?? ""),
      String(d.status ?? ""),
      iso(d.publishedAt) ?? "",
      String(d.excerpt ?? ""),
      (d.categories ?? []).map((id) => catById.get(String(id))?.name).filter(Boolean).join(", "),
      ((d.tags as string[] | undefined) ?? []).join(", "),
      String(d.author ?? ""),
      absolute(d.featuredImage) ?? "",
      seo.title ?? "",
      seo.description ?? "",
      ((d.redirectFrom as string[] | undefined) ?? []).join(", "),
      absoluteHtml(d.content),
    ]);
  }
  return { text: toCsv(rows), count: docs.length };
}

/** A CSV with the right columns and one example row, to fill in a spreadsheet and import. */
export function csvTemplate() {
  return toCsv([
    CSV_HEADER,
    ["My first article", "my-first-article", "published", "2026-01-15", "One or two sentences that sum the article up.", "SEO, Marketing", "seo, tips", "ProManage Team", "https://example.com/uploads/cover.jpg", "My first article | ProManage", "Search-result description (max 320 characters).", "/old-address-of-this-article", "<h2>First heading</h2><p>Write the article here. Plain text works too: leave a blank line between paragraphs.</p>"],
  ]);
}
