import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absoluteUrl, getCollection, getItem, getSettings, type SeoData } from "@/lib/cms";
import { categoryHref, tagHref } from "@/lib/blog-slug";
import { cmsPosts, tagCounts } from "@/lib/blog";
import { siteIndexable } from "@/lib/seo";
import { LdScripts } from "@/components/cms/JsonLd";
import CtaSection from "../../components/shared/CtaSection";
import { GlobalSlot } from "@/components/cms/CmsSections";
import BlogPostView, { type BlogPostData, type TocItem } from "../../components/blog/BlogPostView";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const OPTIMIZED_HOSTS = ["images.unsplash.com", "res.cloudinary.com"];

type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  author?: string;
  authorImage?: string;
  authorRole?: string;
  authorBio?: string;
  keyTakeaways?: string[];
  faqs?: { question?: string; answer?: string }[];
  readingTime?: number;
  tags?: string[];
  categories?: { name: string; slug: string }[];
  publishedAt?: string;
  updatedAt?: string;
  schemaType?: string;
  seo?: SeoData;
  related?: Summary[];
};

type Summary = { _id: string; title: string; slug: string; excerpt?: string; featuredImage?: string; publishedAt?: string; readingTime?: number };

type Props = { params: Promise<{ slug: string }> };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function load(slug: string) {
  if (!SLUG.test(slug)) return null;
  return getItem<Post>("blogs", slug);
}

/** CMS uploads and known CDNs go through next/image; any other host is shown as-is. */
function img(src?: string) {
  // site-relative uploads stay relative (they work on any domain); the site serves them as-is
  if (src && src.startsWith("/") && !src.startsWith("//")) return { url: src, unoptimized: true };
  const url = absoluteUrl(src);
  if (!url) return null;
  let optimize = false;
  try {
    const u = new URL(url);
    const cms = process.env.CMS_URL ? new URL(process.env.CMS_URL).host : "localhost:4000";
    optimize = OPTIMIZED_HOSTS.includes(u.hostname) || u.host === cms; // /uploads/* on the site itself is served as-is (its host is not in next.config images)
  } catch {
    return null;
  }
  return { url, unoptimized: !optimize };
}

const fmt = (d?: string) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

/** Gives every H2/H3 of the article an id and lists them for "In this article". */
function withToc(html: string) {
  const toc: TocItem[] = [];
  // the headline inside a call-to-action banner is not a section of the article: keep it out of the contents list
  const out = html.replace(/<section class="audit-banner">[\s\S]*?<\/section>|<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (whole, level: string | undefined, attrs: string, inner: string) => {
    if (!level) return whole;
    const text = plain(inner);
    if (!text) return whole;
    const id = `section-${toc.length + 1}`;
    toc.push({ id, text, level: Number(level) });
    return `<h${level} id="${id}"${attrs}>${inner}</h${level}>`;
  });
  return { html: out, toc };
}

/** The posts picked in the admin (or same category); otherwise the latest other articles. */
async function relatedPosts(post: Post): Promise<Summary[]> {
  if (post.related?.length) return post.related.slice(0, 3);
  const latest = await getCollection<Summary>("blogs", { limit: 4 });
  return (latest?.items ?? []).filter((p) => p.slug !== post.slug).slice(0, 3);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [post, settings] = await Promise.all([load(slug), getSettings()]);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const seo = post.seo ?? {};
  const siteOk = await siteIndexable();
  const title = seo.title || post.title;
  const description = seo.description || post.excerpt || settings?.defaultSeo?.description;
  const canonical = seo.canonical ? (seo.canonical.startsWith("/") ? `${SITE}${seo.canonical}` : seo.canonical) : `${SITE}/blog/${post.slug}`;
  const ogImage = absoluteUrl(seo.ogImage || post.featuredImage || settings?.defaultSeo?.ogImage);
  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: siteOk && seo.robotsIndex !== false, follow: siteOk && seo.robotsFollow !== false },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: settings?.siteName || "ProManage IT Solution",
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: post.author ? [post.author] : undefined,
      tags: post.tags,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: { card: seo.twitterCard || "summary_large_image", title: seo.ogTitle || title, description: seo.ogDescription || description, ...(ogImage ? { images: [ogImage] } : {}) },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([load(slug), getSettings()]);
  if (!post) notFound();

  const hero = img(post.featuredImage);
  const url = `${SITE}/blog/${post.slug}`;
  const ld: object[] = [
    {
      "@context": "https://schema.org",
      "@type": post.schemaType || "BlogPosting",
      headline: post.title,
      description: post.seo?.description || post.excerpt,
      ...(hero ? { image: [hero.url] } : {}),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      ...(post.author ? { author: { "@type": "Person", name: post.author } } : {}),
      publisher: { "@type": "Organization", name: settings?.siteName || "ProManage IT Solution", ...(settings?.logo ? { logo: { "@type": "ImageObject", url: absoluteUrl(settings.logo) } } : {}) },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  const faqs = (post.faqs ?? []).filter((f) => f.question && f.answer);
  if (faqs.length) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    });
  }
  if (post.seo?.jsonLd) {
    try {
      ld.push(JSON.parse(post.seo.jsonLd));
    } catch {
      /* invalid custom JSON-LD is ignored */
    }
  }

  const counts = post.tags?.length ? tagCounts(await cmsPosts()) : {};
  const { html, toc } = withToc(post.content ?? "");
  const updated = post.updatedAt && post.publishedAt && Date.parse(post.updatedAt) - Date.parse(post.publishedAt) > 7 * 864e5;
  const data: BlogPostData = {
    url,
    title: post.title,
    excerpt: post.excerpt,
    html,
    toc,
    hero,
    categories: (post.categories ?? []).map((c) => ({ name: c.name, href: categoryHref(c.name) })),
    tags: (post.tags ?? []).filter(Boolean).map((t) => ({ name: t, count: counts[t] ?? 1, href: tagHref(t) })),
    author: post.author,
    authorRole: post.authorRole,
    authorBio: post.authorBio,
    authorImage: img(post.authorImage),
    publishedAt: post.publishedAt,
    dateLabel: fmt(post.publishedAt),
    updatedLabel: updated ? fmt(post.updatedAt) : undefined,
    readingTime: post.readingTime,
    keyTakeaways: (post.keyTakeaways ?? []).filter(Boolean),
    faqs: (post.faqs ?? []).flatMap((f) => (f.question && f.answer ? [{ question: f.question, answer: f.answer }] : [])),
    related: (await relatedPosts(post)).map((r) => ({
      id: r._id,
      href: `/blog/${r.slug}`,
      title: r.title,
      excerpt: r.excerpt,
      image: img(r.featuredImage),
      meta: [fmt(r.publishedAt), r.readingTime ? `${r.readingTime} min read` : ""].filter(Boolean).join(" · "),
    })),
  };

  return (
    <main className="min-h-screen bg-[#fafdfc] font-sans">
      <LdScripts data={ld} />
      <GlobalSlot><BlogPostView post={data} /></GlobalSlot>
      <GlobalSlot><CtaSection /></GlobalSlot>
    </main>
  );
}
