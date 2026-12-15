import type { BlogCard, BlogChip } from "@/app/components/blog/BlogGrid";
import "server-only";
import { absoluteUrl, getCollection } from "./cms";
import { categorySlug } from "./blog-slug";

export { categorySlug, categoryHref } from "./blog-slug";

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
};

/** Published posts from the CMS, shaped for the grid. */
export async function cmsPosts(): Promise<BlogCard[]> {
  const res = await getCollection<PublicPost>("blogs", { limit: 100 });
  return (res?.items ?? []).map((p) => ({
    id: p._id,
    href: `/blog/${p.slug}`,
    category: p.categories?.[0]?.name ?? "Insights",
    image: absoluteUrl(p.featuredImage) ?? "/blog-vector.webp",
    date: p.publishedAt ?? new Date().toISOString(),
    readTime: `${p.readingTime || 1} min read`,
    title: p.title,
    author: { name: p.author || "ProManage Team", role: "ProManage", avatar: absoluteUrl(p.authorImage) ?? "" },
  }));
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
