import type { BlogCard, BlogChip } from "@/app/components/blog/BlogGrid";
import "server-only";
import { displayUrl, getCollection } from "./cms";
import { categorySlug } from "./blog-slug";

export { categorySlug, categoryHref, tagHref } from "./blog-slug";

type PublicPost = {
  _id: string;
  slug: string;
  title: string;
  featuredImage?: string;
  publishedAt?: string;
  readingTime?: number;
  author?: string;
  authorImage?: string;
  categories?: { name: string; slug?: string }[];
  tags?: string[];
};

/** Published posts from the CMS, shaped for the grid. */
export async function cmsPosts(): Promise<BlogCard[]> {
  // the CMS answers at most 100 posts a request: read every page
  const items: PublicPost[] = [];
  for (let page = 1; page <= 20; page++) {
    const res = await getCollection<PublicPost>("blogs", { limit: 100, page });
    if (!res) break;
    items.push(...res.items);
    if (page >= (res.pages ?? 1)) break;
  }
  return items.map((p) => ({
    id: p._id,
    href: `/blog/${p.slug}`,
    category: p.categories?.[0]?.name ?? "Insights",
    image: displayUrl(p.featuredImage) ?? "/blog-vector.webp",
    date: p.publishedAt ?? new Date().toISOString(),
    readTime: `${p.readingTime || 1} min read`,
    title: p.title,
    author: { name: p.author || "ProManage Team", role: "ProManage", avatar: displayUrl(p.authorImage) ?? "" },
    tags: (p.tags ?? []).filter(Boolean),
  }));
}

/** How many published posts carry each tag (tags are stored lower-case). */
export function tagCounts(posts: BlogCard[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const p of posts) for (const t of new Set(p.tags ?? [])) counts[t] = (counts[t] ?? 0) + 1;
  return counts;
}

/** Categories from the CMS, in their admin order ("Uncategorized" is not offered as a topic). */
export async function cmsCategories(): Promise<BlogChip[]> {
  const res = await getCollection<BlogChip & { slug?: string; isDefault?: boolean }>("blog-categories");
  return (res?.items ?? [])
    .filter((c) => !c.isDefault && c.slug !== "uncategorized")
    .map((c) => ({ name: c.name, icon: c.icon }));
}

/** Resolve a category slug to its display name (CMS categories, then post categories). */
export async function findCategory(slug: string, posts: BlogCard[]): Promise<string | null> {
  const names = [...(await cmsCategories()).map((c) => c.name), ...posts.map((p) => p.category)];
  return names.find((n) => n && categorySlug(n) === slug) ?? null;
}
