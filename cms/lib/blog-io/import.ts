import "server-only";
import type { Types } from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Blog, BlogCategory } from "@/models";
import type { SessionUser } from "@/lib/auth";
import { env } from "@/lib/env";
import { logActivity } from "@/lib/activity";
import { revalidateFrontend, tags } from "@/lib/revalidate";
import { readingTimeMinutes } from "@/lib/sanitize";
import { defaultCategoryId } from "@/lib/services/blogCategories";
import { cleanContent, cleanPath, normTitle, plainText, slugify, validSlug } from "./content";
import { assetKey, storeAsset } from "./images";
import type { ImportOptions, ImportReport, NormPost, ParsedFile, Progress } from "./types";

/* Plans and runs the import of a parsed file into Admin -> Blogs (see files.ts / wordpress.ts for the readers). */

type Item = { post: NormPost; slug: string; action: "create" | "update"; existingId?: string; status: "published" | "draft" | "scheduled"; redirectFrom: string[] };
type Plan = {
  items: Item[];
  skipped: { title: string; reason: string }[];
  /** category slug -> name, for categories that do not exist yet */
  newCategories: Map<string, string>;
  categoryByKey: Map<string, Types.ObjectId>;
  /** old address of every post in the file -> the slug it has here (for links between articles) */
  pathToSlug: Map<string, string>;
  assets: Map<string, { url: string; alt?: string }>;
  ownHosts: string[];
  siteHost?: string;
};

const hostOf = (u?: string) => {
  try { return u ? new URL(u).host.replace(/^www\./, "") : undefined; } catch { return undefined; }
};
const ownHosts = () => [...new Set([env.appUrl, process.env.FRONTEND_URL, process.env.NEXT_PUBLIC_FRONTEND_URL].flatMap((u) => { const h = hostOf(u); return h ? [h, `www.${h}`] : []; }))];
const attrUrls = (html: string) => [...html.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1].replace(/&amp;/g, "&"));

export async function planImport(parsed: ParsedFile, opts: ImportOptions): Promise<Plan> {
  await connectDB();
  const own = ownHosts();
  const existing = new Map((await Blog.find({}, "slug").lean<{ _id: Types.ObjectId; slug: string }[]>()).map((d) => [d.slug, String(d._id)]));
  const cats = await BlogCategory.find({}, "name slug").lean<{ _id: Types.ObjectId; name: string; slug: string }[]>();
  const categoryByKey = new Map<string, Types.ObjectId>();
  for (const c of cats) {
    categoryByKey.set(c.slug, c._id);
    categoryByKey.set(`name:${c.name.toLowerCase()}`, c._id);
  }

  const publishedTitles = new Set(parsed.posts.filter((p) => p.status === "published").map((p) => normTitle(p.title)));
  const used = new Set(existing.keys());
  const items: Item[] = [];
  const skipped: Plan["skipped"] = [];
  const pathToSlug = new Map<string, string>();
  const newCategories = new Map<string, string>();
  const now = Date.now();
  // published posts first, so a draft copy never takes the address of the real post
  const sorted = [...parsed.posts].sort((a, b) => (a.status === "published" ? 0 : 1) - (b.status === "published" ? 0 : 1));

  for (const post of sorted) {
    const wanted = (post.slug ?? "").trim().toLowerCase();
    let slug = validSlug(wanted) ? wanted : slugify(wanted || post.title);
    if (!slug) { skipped.push({ title: post.title, reason: "no usable address (slug)" }); continue; }
    const oldPath = cleanPath(post.oldPath ?? `/${slug}`);
    if (post.status !== "published" && publishedTitles.has(normTitle(post.title))) { skipped.push({ title: post.title, reason: "draft copy of a published post in this file" }); continue; }

    let status: Item["status"] = opts.status === "draft" ? "draft" : post.status;
    if (status === "scheduled" && (!post.publishedAt || post.publishedAt.getTime() <= now)) status = post.publishedAt ? "published" : "draft";

    const redirectFrom = [...new Set([oldPath, ...(post.redirectFrom ?? []).map(cleanPath)].filter((p): p is string => !!p && p !== `/blog/${slug}`))];
    const existingId = existing.get(slug);
    if (existingId) {
      if (oldPath) pathToSlug.set(oldPath, slug);
      if (opts.existing === "skip") { skipped.push({ title: post.title, reason: "already in the CMS" }); continue; }
      items.push({ post, slug, action: "update", existingId, status, redirectFrom });
    } else {
      const base = slug;
      for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
      used.add(slug);
      if (oldPath) pathToSlug.set(oldPath, slug);
      items.push({ post, slug, action: "create", status, redirectFrom });
    }
    for (const c of post.categories) {
      const cs = c.slug && validSlug(c.slug.toLowerCase()) ? c.slug.toLowerCase() : slugify(c.name);
      if (cs && !categoryByKey.has(cs) && !categoryByKey.has(`name:${c.name.toLowerCase()}`) && !newCategories.has(cs)) newCategories.set(cs, c.name.slice(0, 120));
    }
  }

  const assets: Plan["assets"] = new Map();
  const note = (u: string | undefined, alt?: string) => {
    if (!u) return;
    const k = assetKey(u, own);
    if (k && !assets.has(k)) assets.set(k, { url: u, alt });
  };
  for (const { post } of items) {
    for (const u of attrUrls(post.content)) note(u);
    note(post.featuredImage, post.featuredAlt);
    note(post.authorImage);
    note(post.seo?.ogImage);
  }
  return { items, skipped, newCategories, categoryByKey, pathToSlug, assets, ownHosts: own, siteHost: hostOf(parsed.site) };
}

function baseReport(parsed: ParsedFile, plan: Plan): ImportReport {
  const statuses = { published: 0, draft: 0, scheduled: 0 };
  for (const i of plan.items) statuses[i.status]++;
  return {
    format: parsed.format,
    found: parsed.posts.length,
    toCreate: plan.items.filter((i) => i.action === "create").length,
    toUpdate: plan.items.filter((i) => i.action === "update").length,
    created: 0,
    updated: 0,
    skipped: plan.skipped,
    failed: [],
    notes: [],
    newCategories: [...plan.newCategories.values()],
    statuses,
    images: { total: plan.assets.size, stored: 0, failed: [] },
    otherLinks: [],
    sample: plan.items.slice(0, 8).map((i) => ({ title: i.post.title, status: i.status, date: i.post.publishedAt?.toISOString(), categories: i.post.categories.map((c) => c.name) })),
  };
}

/** What would happen - nothing is saved or downloaded. */
export async function previewImport(parsed: ParsedFile, opts: ImportOptions): Promise<ImportReport> {
  return baseReport(parsed, await planImport(parsed, opts));
}

export async function runImport(parsed: ParsedFile, opts: ImportOptions, user: SessionUser | null, onProgress: (p: Progress) => void | Promise<void> = () => {}): Promise<ImportReport> {
  const plan = await planImport(parsed, opts);
  const report = baseReport(parsed, plan);
  await connectDB();

  /* 1. pictures */
  const resolved = new Map<string, string | null>();
  if (opts.images && plan.assets.size) {
    const todo = [...plan.assets.entries()];
    let done = 0;
    let next = 0;
    await onProgress({ phase: "Downloading images", done: 0, total: todo.length });
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        while (next < todo.length) {
          const [key, { url, alt }] = todo[next++];
          const stored = await storeAsset(user, url, key, alt).catch(() => null);
          resolved.set(key, stored);
          if (stored) report.images.stored++;
          else report.images.failed.push(url);
          done++;
          if (done % 5 === 0 || done === todo.length) await onProgress({ phase: "Downloading images", done, total: todo.length });
        }
      }),
    );
  }

  /* 2. categories */
  let order = ((await BlogCategory.findOne({}, "order").sort({ order: -1 }).lean<{ order?: number }>())?.order ?? 0) + 1;
  for (const [slug, name] of plan.newCategories) {
    const made = await BlogCategory.create({ name, slug, order: order++ });
    plan.categoryByKey.set(slug, made._id as Types.ObjectId);
    plan.categoryByKey.set(`name:${name.toLowerCase()}`, made._id as Types.ObjectId);
  }
  const defaultCat = await defaultCategoryId();

  /* 3. cleaning helpers */
  const otherLinks = new Set<string>();
  const dropped: string[] = [];
  const mapAsset = (url: string): string | null | undefined => {
    let u: URL;
    try { u = new URL(url); } catch { return undefined; }
    if (plan.ownHosts.includes(u.host) && u.pathname.startsWith("/uploads/")) return u.pathname; // this CMS's own file
    const key = assetKey(url, plan.ownHosts);
    if (!key || !resolved.has(key)) return undefined;
    return resolved.get(key);
  };
  const mapLink = (url: string): string => {
    let path: string | null = null;
    let tail = "";
    if (url.startsWith("/") && !url.startsWith("//")) {
      path = url.split(/[?#]/)[0];
      tail = url.slice(path.length);
    } else {
      try {
        const u = new URL(url);
        if (plan.siteHost && u.host.replace(/^www\./, "") === plan.siteHost) {
          path = u.pathname;
          tail = `${u.search}${u.hash}`;
        }
      } catch { /* not an address */ }
    }
    if (path === null) return url;
    const clean = cleanPath(path);
    if (!clean) return url;
    const slug = plan.pathToSlug.get(clean);
    if (slug) return `/blog/${slug}${tail}`;
    const cat = clean.match(/^\/category\/([a-z0-9-]+)$/);
    if (cat) return `/blog/category/${cat[1]}${tail}`;
    if (clean !== "/blog" && !clean.startsWith("/blog/") && !clean.startsWith("/uploads/")) otherLinks.add(clean);
    return `${clean}${tail}`;
  };
  const mapOne = (url?: string) => {
    if (!url) return undefined;
    const m = mapAsset(url);
    return m === null ? undefined : m ?? url;
  };

  /* 4. posts */
  const total = plan.items.length;
  await onProgress({ phase: "Saving posts", done: 0, total });
  let done = 0;
  const statuses = { published: 0, draft: 0, scheduled: 0 };
  for (const item of plan.items) {
    const { post, slug } = item;
    try {
      const html = cleanContent(post.content, { mapAsset, mapLink, dropped });
      let status = item.status;
      if (status === "published" && !plainText(html)) {
        status = "draft";
        report.notes.push(`"${post.title}" has no text, so it was saved as a draft.`);
      }
      const faqs = post.faqs ?? [];
      const ids = post.categories
        .map((c) => plan.categoryByKey.get(c.slug && validSlug(c.slug.toLowerCase()) ? c.slug.toLowerCase() : slugify(c.name)) ?? plan.categoryByKey.get(`name:${c.name.toLowerCase()}`))
        .filter((x): x is Types.ObjectId => !!x);
      const text = plainText(html);
      const excerpt = (post.excerpt || post.seo?.description || (text.length > 180 ? `${text.slice(0, 180).replace(/\s+\S*$/, "")}…` : text)).slice(0, 600);
      const seo = post.seo ?? {};
      const fields = {
        title: post.title.slice(0, 250),
        slug,
        excerpt,
        content: html,
        featuredImage: mapOne(post.featuredImage),
        categories: ids.length ? [...new Set(ids.map(String))] : [String(defaultCat)],
        tags: [...new Set(post.tags.map((t) => t.toLowerCase().slice(0, 60)).filter(Boolean))].slice(0, 30),
        author: post.author?.slice(0, 120),
        authorImage: mapOne(post.authorImage),
        authorRole: post.authorRole?.slice(0, 160),
        authorBio: post.authorBio?.slice(0, 600),
        keyTakeaways: (post.keyTakeaways ?? []).slice(0, 15),
        faqs: faqs.slice(0, 20),
        readingTime: post.readingTime || readingTimeMinutes(html),
        redirectFrom: item.redirectFrom,
        seo: {
          title: (seo.title || post.title).slice(0, 160),
          description: (seo.description || excerpt).slice(0, 320),
          canonical: seo.canonical,
          ogTitle: seo.ogTitle?.slice(0, 160),
          ogDescription: seo.ogDescription?.slice(0, 320),
          ogImage: mapOne(seo.ogImage),
          robotsIndex: seo.robotsIndex !== false,
          robotsFollow: seo.robotsFollow !== false,
          faqSchema: faqs.length > 0,
        },
        schemaType: ["BlogPosting", "Article", "NewsArticle", "HowTo"].includes(post.schemaType ?? "") ? post.schemaType : "BlogPosting",
      };
      if (item.action === "create") {
        await new Blog({
          ...fields,
          status,
          publishedAt: status === "draft" ? post.publishedAt : post.publishedAt ?? new Date(),
          featured: post.featured ?? false,
          createdAt: post.createdAt ?? post.publishedAt ?? new Date(),
          updatedAt: post.updatedAt ?? post.publishedAt ?? new Date(),
        }).save({ timestamps: false });
        report.created++;
      } else {
        await Blog.findByIdAndUpdate(item.existingId, { $set: fields }, { runValidators: true });
        report.updated++;
      }
      statuses[status]++;
    } catch (e) {
      report.failed.push({ title: post.title, reason: (e as Error).message.slice(0, 200) });
    }
    done++;
    if (done % 10 === 0 || done === total) await onProgress({ phase: "Saving posts", done, total });
  }

  report.statuses = statuses;
  report.images.failed.push(...[...new Set(dropped)].filter((u) => !report.images.failed.includes(u)));
  report.otherLinks = [...otherLinks].sort();
  logActivity(user, "import", "blogs", undefined, `Imported ${report.created} blog post(s)${report.updated ? `, updated ${report.updated}` : ""} from a ${parsed.format}`);
  await revalidateFrontend([tags.collection("blogs"), tags.page("/blog"), tags.sitemap]);
  return report;
}
