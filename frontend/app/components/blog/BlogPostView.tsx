"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Check, CheckCircle2, ChevronDown, Clock, FileText, Link2 } from "lucide-react";
import { useCmsText } from "@/components/cms/SectionContent";
import { socialIcon } from "../shared/socialIcons";

/**
 * Layout of a single article (/blog/<slug>). The article itself (title, content, images, author,
 * takeaways, FAQs…) comes from Admin → Blogs; the headings, labels and the sidebar call-to-action
 * below are shared by every article and edited in Admin → Global sections → Blog article page.
 */
export type PostImage = { url: string; unoptimized: boolean } | null;
export type TocItem = { id: string; text: string; level: number };
export type RelatedPost = { id: string; href: string; title: string; excerpt?: string; image: PostImage; meta: string };

export type BlogPostData = {
  url: string;
  title: string;
  excerpt?: string;
  /** Sanitized by the CMS when saved; heading ids added for the table of contents. */
  html: string;
  toc: TocItem[];
  hero: PostImage;
  categories: { name: string; href: string }[];
  /** Tag, how many published posts carry it, and the listing it links to. */
  tags: { name: string; count: number; href: string }[];
  author?: string;
  authorRole?: string;
  authorBio?: string;
  authorImage: PostImage;
  publishedAt?: string;
  dateLabel?: string;
  updatedLabel?: string;
  readingTime?: number;
  keyTakeaways: string[];
  faqs: { question: string; answer: string }[];
  related: RelatedPost[];
};

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function Avatar({ name, image, size }: { name: string; image: PostImage; size: number }) {
  return image ? (
    <Image src={image.url} unoptimized={image.unoptimized} alt={name} width={size} height={size} className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span aria-hidden className="flex shrink-0 items-center justify-center rounded-full bg-[#ccfbf1] text-sm font-bold text-[#0f766e]" style={{ width: size, height: size }}>
      {initials(name)}
    </span>
  );
}

function Share({ url, title, copyLabel, copiedLabel }: { url: string; title: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { platform: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { platform: "x", label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { platform: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { platform: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
  ];
  const btn = "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#0f766e] hover:text-[#0f766e]";
  const copy = () => {
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {links.map(({ platform, label, href }) => {
        const Icon = socialIcon(platform);
        return (
          <a key={platform} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${label}`} className={btn}>
            <Icon />
          </a>
        );
      })}
      <button type="button" onClick={copy} aria-label={copyLabel} title={copied ? copiedLabel : copyLabel} className={btn}>
        {copied ? <Check className="h-4 w-4 text-[#0f766e]" /> : <Link2 className="h-4 w-4" />}
      </button>
      <span role="status" className="text-caption font-medium text-[#0f766e]">{copied ? copiedLabel : ""}</span>
    </div>
  );
}

function Toc({ items }: { items: TocItem[] }) {
  return (
    <ul className="text-[14px] leading-snug">
      {items.map((i, n) => {
        const sub = i.level === 3;
        return (
          <li key={i.id} className={sub ? "mt-1" : n === 0 ? "" : "mt-3"}>
            <a
              href={`#${i.id}`}
              className={`group flex items-start gap-2.5 py-0.5 transition-colors hover:text-[#0f766e] ${sub ? "pl-5 text-[13px] text-slate-500" : "font-semibold text-[#0f2333]"}`}
            >
              <span
                aria-hidden
                className={`shrink-0 rounded-full transition-colors ${sub ? "mt-[7px] h-1 w-1 bg-slate-300 group-hover:bg-[#0f766e]" : "mt-[7px] h-1.5 w-1.5 bg-[#0f766e]"}`}
              />
              <span>{i.text}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function BlogPostView({ post }: { post: BlogPostData }) {
  const $t = useCmsText();
  const share = <Share url={post.url} title={post.title} copyLabel={$t("BlogPostView__t7", "Copy link")} copiedLabel={$t("BlogPostView__t8", "Link copied")} />;
  const tocTitle = $t("BlogPostView__t4", "In this article");

  const card = "rounded-2xl border border-slate-200/80 bg-white shadow-[0_10px_30px_-22px_rgba(15,23,42,0.35)]";
  const empty = !post.html && post.keyTakeaways.length === 0 && post.faqs.length === 0;

  return (
    <>
      <header className={`relative overflow-hidden bg-[linear-gradient(180deg,#e9f8f5_0%,#f6fcfb_100%)] pt-5 sm:pt-8 ${post.hero ? "pb-20 sm:pb-28" : "pb-8 sm:pb-10"}`}>
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#99f6e4]/35 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#14b8a6]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[860px] px-5 text-center">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-2 text-[15.5px] text-slate-500">
            <Link href="/" className="hover:text-[#0f766e]">{$t("BlogPostView__t1", "Home")}</Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="hover:text-[#0f766e]">{$t("BlogPostView__t2", "Blog")}</Link>
          </nav>

          {post.categories.length > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {post.categories.map((c) => (
                <Link key={c.name} href={c.href} className="rounded-full border border-[#0f766e]/20 bg-white px-3 py-1 text-[14px] font-bold uppercase tracking-wider text-[#0f766e] hover:bg-[#f0fdfa]">
                  {c.name}
                </Link>
              ))}
            </div>
          )}

          <h1 className="font-playfair mt-4 text-balance text-[26px] font-bold leading-[1.2] tracking-[-0.01em] text-[#0f2333] sm:text-[34px] lg:text-[40px]">{post.title}</h1>
          {post.excerpt && <p className="mx-auto mt-3 max-w-[680px] text-[15px] leading-relaxed text-slate-600 sm:text-[16.5px]">{post.excerpt}</p>}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[16px] text-slate-500">
            {post.author && (
              <span className="flex items-center gap-2.5 text-left">
                <Avatar name={post.author} image={post.authorImage} size={36} />
                <span className="leading-tight">
                  <span className="block text-[16.5px] font-semibold text-[#0f2333]">{post.author}</span>
                  {post.authorRole && <span className="block text-[15px]">{post.authorRole}</span>}
                </span>
              </span>
            )}
            {post.dateLabel && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0d9488]" />
                <time dateTime={post.publishedAt}>{post.dateLabel}</time>
              </span>
            )}
            {post.readingTime ? (
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0d9488]" />
                {post.readingTime} {$t("BlogPostView__t3", "min read")}
              </span>
            ) : null}
            {post.updatedLabel && (
              <span>{$t("BlogPostView__t18", "Updated")} {post.updatedLabel}</span>
            )}
          </div>
        </div>
      </header>

      {post.hero && (
        <div className="relative z-10 mx-auto -mt-14 max-w-[1240px] px-5 sm:-mt-20">
          <div className="relative overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.45)] sm:rounded-3xl sm:border-[6px]">
            <Image src={post.hero.url} unoptimized={post.hero.unoptimized} alt={post.title} width={1200} height={675} priority sizes="(min-width: 1240px) 1200px, 100vw" className="block h-auto w-full" />
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-[1640px] items-start gap-6 px-5 py-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
        <article className="min-w-0">
          {post.toc.length > 1 && (
            <details className={`group mb-5 lg:hidden ${card}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 text-[17px] font-bold text-[#0f2333] [&::-webkit-details-marker]:hidden">
                {tocTitle}
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="border-t border-slate-100 px-4 py-3.5">
                <Toc items={post.toc} />
              </div>
            </details>
          )}

          <div className={`p-5 sm:p-8 lg:p-10 ${card}`}>
            {post.keyTakeaways.length > 0 && (
              <div className="mb-8 rounded-2xl border-l-4 border-[#0f766e] bg-[#f0fdfa] p-5 sm:p-6">
                <h2 className="text-h6 font-playfair font-bold text-[#0f2333]">{$t("BlogPostView__t5", "Key takeaways")}</h2>
                <ul className="mt-3 space-y-2.5">
                  {post.keyTakeaways.map((k, i) => (
                    <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-slate-700">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0f766e]" />
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article HTML is sanitized by the CMS when it is saved (allow-listed tags, attributes and URL schemes). */}
            {post.html && <div className="cms-prose break-words [&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28" dangerouslySetInnerHTML={{ __html: post.html }} />}

            {empty && (
              <div className="rounded-2xl border border-dashed border-[#14b8a6]/35 bg-gradient-to-b from-[#f2faf9] to-white px-5 py-9 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#14b8a6]/20 bg-white text-[#0f766e] shadow-sm">
                  <FileText className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <p className="mt-4 text-[16px] font-bold text-[#0f2333]">{$t("BlogPostView__t19", "The full article is coming soon.")}</p>
                <p className="mx-auto mt-1.5 max-w-sm text-[17px] text-slate-500">{$t("BlogPostView__t20", "Please check back shortly, or explore our other insights in the meantime.")}</p>
              </div>
            )}

            {post.faqs.length > 0 && (
              <section className="mt-10">
                <h2 className="text-h4 font-playfair font-bold text-[#0f2333]">{$t("BlogPostView__t9", "Frequently asked questions")}</h2>
                <div className="mt-4 space-y-3">
                  {post.faqs.map((f, i) => (
                    <details key={i} className="group rounded-xl border border-slate-200 bg-[#fafdfc] open:bg-white">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-[15px] font-semibold text-[#0f2333] sm:px-5 [&::-webkit-details-marker]:hidden">
                        {f.question}
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#0f766e] transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="whitespace-pre-line border-t border-slate-100 px-4 py-4 text-[15px] leading-relaxed text-slate-600 sm:px-5">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 pt-5 lg:hidden">
              <span className="text-[16px] font-semibold text-[#0f2333]">{$t("BlogPostView__t6", "Share this article")}</span>
              {share}
            </div>
          </div>

          {post.author && post.authorBio && (
            <div className={`mt-5 flex gap-4 p-5 sm:p-6 ${card}`}>
              <Avatar name={post.author} image={post.authorImage} size={56} />
              <div className="min-w-0">
                <p className="text-[14px] font-bold uppercase tracking-wider text-[#0f766e]">{$t("BlogPostView__t10", "Written by")}</p>
                <p className="mt-1 font-bold text-[#0f2333]">{post.author}</p>
                {post.authorRole && <p className="text-[16px] text-slate-500">{post.authorRole}</p>}
                <p className="mt-2 text-[17px] leading-relaxed text-slate-600">{post.authorBio}</p>
              </div>
            </div>
          )}

          <Link href={$t("BlogPostView__href1", "/blog")} className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f766e] transition-colors hover:border-[#0f766e]">
            <ArrowLeft className="h-4 w-4" /> {$t("BlogPostView__t12", "Back to all articles")}
          </Link>
        </article>

        <aside>
          <div className="space-y-4">
            {post.toc.length > 1 && (
              <div className={`hidden p-5 lg:block ${card}`}>
                <p className="mb-3 text-[15px] font-bold uppercase tracking-wider text-[#0f2333]">{tocTitle}</p>
                <Toc items={post.toc} />
              </div>
            )}
            {post.tags.length > 0 && (
              <div className={`p-5 ${card}`}>
                <p className="mb-3 text-[15px] font-bold uppercase tracking-wider text-[#0f2333]">{$t("BlogPostView__t11", "Tags")}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link key={tag.name} href={`${tag.href}#all-articles`} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 py-1 pl-3 pr-1.5 text-[15.5px] text-slate-600 transition-colors hover:bg-[#ccfbf1] hover:text-[#0f766e]">
                      #{tag.name}
                      <span className="rounded-full bg-white px-1.5 py-px text-[14px] font-bold text-[#0f766e]">{tag.count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className={`hidden p-5 lg:block ${card}`}>
              <p className="mb-3 text-[15px] font-bold uppercase tracking-wider text-[#0f2333]">{$t("BlogPostView__t6", "Share this article")}</p>
              {share}
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b3b35] to-[#0b1b33] p-6 text-white">
              <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#2dd4bf]/25 blur-2xl" />
              <p className="text-h6 font-playfair relative font-bold">{$t("BlogPostView__t15", "Want results like this for your business?")}</p>
              <p className="relative mt-2 text-[17px] leading-relaxed text-slate-300">{$t("BlogPostView__t16", "Talk to our team about your website, SEO and marketing.")}</p>
              <Link href={$t("BlogPostView__u1", "/contact")} className="relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#14b8a6] px-4 py-3 text-sm font-semibold text-[#06251f] transition-colors hover:bg-[#2dd4bf]">
                {$t("BlogPostView__t17", "Get a free consultation")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {post.related.length > 0 && (
        <section className="border-t border-slate-100 bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-[1640px] px-5">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-h4 font-playfair font-bold text-[#0f2333]">{$t("BlogPostView__t13", "Related articles")}</h2>
              <Link href={$t("BlogPostView__href2", "/blog")} className="shrink-0 text-sm font-semibold text-[#0f766e] hover:text-[#0b3b35]">{$t("BlogPostView__t14", "View all")}</Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {post.related.map((r) => (
                <Link key={r.id} href={r.href} className="group overflow-hidden rounded-2xl border border-slate-100 bg-[#fafdfc] transition-shadow hover:shadow-lg">
                  <div className="relative aspect-[16/9] bg-slate-50">
                    {r.image && <Image src={r.image.url} unoptimized={r.image.unoptimized} alt="" fill sizes="(min-width: 1024px) 370px, 100vw" className="object-contain transition-transform duration-500 group-hover:scale-105" />}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold leading-snug text-[#0f2333] group-hover:text-[#0f766e]">{r.title}</h3>
                    {r.excerpt && <p className="mt-2 line-clamp-2 text-[17px] text-slate-600">{r.excerpt}</p>}
                    <p className="text-caption mt-3 text-slate-500">{r.meta}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
