"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  X,
} from "lucide-react";
import Container from "../shared/Container";
import type { PortfolioCardItem } from "./portfolioData";
import type { ContentImage, ContentSection } from "@/lib/portfolio-content";
import { CmsIcon } from "@/components/cms/CmsIcon";

const NAVY = "#0f2333";
const TEAL = "#0d7d71";

export type PortfolioViewItem = PortfolioCardItem & {
  slug: string;
  projectUrl?: string;
  deliverables?: string;
  metrics?: { value: string; label: string; sublabel: string; highlight?: boolean }[];
  table?: { name: string; detail: string; result: string }[];
  testimonial?: { quote: string; author: string; role: string };
};

/**
 * A project's own page. The story and its pictures are the "Content" field; the facts, number cards,
 * outcomes table, testimonial and stack are their own fields in Admin -> Portfolio (empty = not shown).
 */
export default function PortfolioDetailView({
  project,
  related,
  sections,
}: {
  project: PortfolioViewItem;
  related: PortfolioViewItem[];
  sections: ContentSection[];
}) {
  const { metrics = [], table = [], testimonial } = project;
  const images = sections.flatMap((sec) => sec.blocks.flatMap((b) => (b.kind === "images" ? b.items : [])));
  // a project without any picture in its content still shows its featured image
  const fallback: ContentImage | null = !images.length && project.image ? { src: project.image, unoptimized: !!project.unoptimized, alt: project.name, caption: "" } : null;
  const rail = fallback ? [fallback] : images;
  const frameOf = (img: ContentImage) => rail.indexOf(img);

  const [activeIdx, setActiveIdx] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [modalIdx, setModalIdx] = useState(0);

  const frameRefs = useRef<Array<HTMLElement | null>>([]);
  const clickLockUntilRef = useRef(0);

  useEffect(() => {
    let raf = 0;
    const syncActiveFrame = () => {
      if (Date.now() < clickLockUntilRef.current) return;
      const focusY = window.innerHeight * 0.42;
      let bestIdx = 0;
      let bestDist = Infinity;

      frameRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = (rect.top + rect.bottom) / 2;
        const dist = Math.abs(center - focusY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncActiveFrame);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    syncActiveFrame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!galleryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGalleryOpen(false);
      if (e.key === "ArrowRight") setModalIdx((i) => (i + 1) % rail.length);
      if (e.key === "ArrowLeft")
        setModalIdx((i) => (i - 1 + rail.length) % rail.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [galleryOpen, rail.length]);

  const scrollToFrame = (idx: number) => {
    setActiveIdx(idx);
    clickLockUntilRef.current = Date.now() + 700;
    frameRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const openGallery = (idx: number) => {
    setModalIdx(idx);
    setGalleryOpen(true);
  };

  /** one picture, or a pair, or three phone screens */
  const figures = (items: ContentImage[]) => {
    const cols = items.length;
    return (
      <div className={cols === 1 ? "mt-7" : cols === 2 ? "mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2" : "mt-7 grid grid-cols-3 gap-3 sm:gap-5"}>
        {items.map((img) => {
          const i = frameOf(img);
          return (
            <figure key={i} ref={(el) => { frameRefs.current[i] = el; }} className="group">
              <div
                onClick={() => openGallery(i)}
                className={`relative cursor-zoom-in overflow-hidden rounded-2xl bg-slate-100 ${
                  cols === 1
                    ? "aspect-[16/9.5] w-full border border-slate-200/80 shadow-[0_22px_54px_-24px_rgba(15,35,51,0.3)]"
                    : cols === 2
                      ? "aspect-[4/3] border border-slate-100 shadow-xs"
                      : "aspect-[9/14] border border-slate-200/80 shadow-sm"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt || project.name}
                  fill
                  priority={i === 0}
                  unoptimized={img.unoptimized}
                  sizes={cols === 1 ? "(min-width: 1024px) 820px, 100vw" : cols === 2 ? "(min-width: 640px) 420px, 100vw" : "(min-width: 640px) 250px, 32vw"}
                  className={`object-cover ${cols === 2 ? "transition-transform duration-500 group-hover:scale-105" : ""}`}
                />
              </div>
              {cols === 1 ? (
                <figcaption className="mt-2.5 flex items-center justify-between gap-3 text-xs text-slate-400">
                  <span>{img.caption}</span>
                  <span className="shrink-0 font-medium text-slate-500">{i + 1} / {rail.length}</span>
                </figcaption>
              ) : (
                img.caption && (
                  <figcaption className={cols === 2 ? "mt-2.5 text-xs leading-relaxed text-slate-500" : "mt-2 text-center text-[14px] font-medium text-slate-500"}>
                    {img.caption}
                  </figcaption>
                )
              )}
            </figure>
          );
        })}
      </div>
    );
  };

  let sectionNumber = 0;
  const facts = [
    { label: "Client", value: project.client || project.name, color: "font-semibold text-[#0f2333]" },
    { label: "Year", value: project.year, color: "font-semibold text-[#0f2333]" },
    { label: "Category", value: project.category, color: "font-semibold text-[#0d7d71]" },
    { label: "Scope", value: project.deliverables, color: "font-medium text-slate-600" },
  ].filter((f) => f.value);

  return (
    <div className="bg-white font-sans">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-slate-100 bg-white">
        <Container className="py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500"
          >
            <div className="flex items-center gap-2">
              <Link href="/" className="hover:text-[#0d7d71]">
                Home
              </Link>
              <span>/</span>
              <Link href="/portfolio" className="hover:text-[#0d7d71]">
                Portfolio
              </Link>
              <span>/</span>
              <span className="font-medium text-slate-700">{project.category}</span>
              <span>/</span>
              <span className="font-semibold text-[#0f2333]">{project.name}</span>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0d7d71] transition hover:opacity-80"
            >
              <CmsIcon k="PortfolioDetailView__i1" icon={ArrowLeft} className="h-3.5 w-3.5" />
              All Projects
            </Link>
          </nav>
        </Container>
      </div>

      {/* Main 3-Column Case Study Reading Experience */}
      <Container className="py-5 sm:py-7">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[164px_1fr_280px] xl:grid-cols-[192px_1fr_310px] xl:gap-10">
          {/* Left Sticky Gallery Strip with counter, View As Gallery pill, larger previews & scroll-synced numbers */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              {/* Top bar: 1 / 6 + View As Gallery */}
              <div className="mb-4 flex items-center justify-between gap-2 pl-5">
                <span className="text-[14px] font-semibold text-slate-600 tabular-nums">
                  {activeIdx + 1} / {rail.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setModalIdx(activeIdx);
                    setGalleryOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-md bg-[#0d1117] px-2.5 py-1.5 text-[14px] font-semibold text-white shadow-xs transition hover:bg-slate-800 cursor-pointer"
                >
                  <CmsIcon k="PortfolioDetailView__i2" icon={Play} className="h-2.5 w-2.5 fill-current" />
                  View As Gallery
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {rail.map(({ src, unoptimized }, i) => {
                  const active = i === activeIdx;
                  return (
                    <button
                      key={`${src}-rail-${i}`}
                      type="button"
                      onClick={() => scrollToFrame(i)}
                      aria-label={`Jump to section visual ${i + 1}`}
                      className="group flex items-start gap-2.5 text-left cursor-pointer"
                    >
                      <span
                        className={`w-3.5 shrink-0 pt-0.5 text-[14px] tabular-nums transition-colors ${
                          active
                            ? "font-extrabold text-[#ef4444]"
                            : "font-medium text-slate-400 group-hover:text-slate-600"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span
                        className={`relative aspect-[4/3] w-[124px] xl:w-[144px] overflow-hidden rounded-lg border transition-all ${
                          active
                            ? "border-[#ef4444]/85 ring-2 ring-[#ef4444]/20 shadow-sm"
                            : "border-slate-200/80 opacity-75 group-hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={src}
                          alt={`${project.name} screen ${i + 1}`}
                          fill
                          unoptimized={unoptimized}
                          sizes="150px"
                          className="object-cover"
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Center Editorial Story & Visual Showcase */}
          <article className="min-w-0">
            {/* Case Study Title Block */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[14px] font-bold uppercase tracking-[0.14em] text-[#0d7d71]">
                <span>Case Study</span>
                <span className="text-slate-300">•</span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[#0d7d71]">
                  {project.category}
                </span>
              </div>

              <h1
                className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.1]"
                style={{ color: NAVY }}
              >
                {project.name}
              </h1>

              {project.summary && (
                <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
                  {project.summary}
                </p>
              )}
            </div>

            {fallback && figures([fallback])}

            {/* the content from the admin, section by section (sanitized on save) */}
            {sections.map((sec, i) => {
              const number = sec.title ? String(++sectionNumber).padStart(2, "0") : "";
              return (
                <section key={i} className={sec.title ? `border-t border-slate-100 ${i === 0 ? "mt-5 pt-5" : "mt-6 pt-5 sm:mt-7 sm:pt-6"}` : "mt-5"}>
                  {sec.title && (
                    <>
                      <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        {number}
                        {sec.label && ` / ${sec.label}`}
                      </p>
                      <h2
                        className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-[26px]"
                        style={{ color: NAVY }}
                        dangerouslySetInnerHTML={{ __html: sec.title }}
                      />
                    </>
                  )}
                  {sec.blocks.map((block, j) =>
                    block.kind === "images" ? (
                      <div key={j}>{figures(block.items)}</div>
                    ) : (
                      <div key={j} className="cms-prose cms-case mt-4 break-words" dangerouslySetInnerHTML={{ __html: block.html }} />
                    ),
                  )}
                </section>
              );
            })}

            {/* Outcomes table */}
            {table.length > 0 && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-[14px] font-bold uppercase tracking-wider text-slate-500">
                  <span>Deliverable &amp; Focus Area</span>
                  <span>Measured Impact</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {table.map((row, i) => (
                    <div key={i} className="flex items-center justify-between gap-4 px-5 py-3.5">
                      <div>
                        <p className="text-sm font-semibold text-[#0f2333]">{row.name}</p>
                        <p className="text-xs text-slate-500">{row.detail}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#0d7d71]">{row.result}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Client testimonial */}
            {testimonial && (
              <blockquote className="mt-8 rounded-r-2xl border-l-4 border-[#0d9488] bg-slate-50/70 px-6 py-5">
                <p className="text-[15.5px] italic leading-relaxed text-slate-700">&ldquo;{testimonial.quote}&rdquo;</p>
                {(testimonial.author || testimonial.role) && (
                  <footer className="mt-3 flex items-center gap-2 text-xs">
                    <span className="font-bold text-[#0f2333]">{testimonial.author}</span>
                    {testimonial.author && testimonial.role && <span className="text-slate-300">•</span>}
                    <span className="text-slate-500">{testimonial.role}</span>
                  </footer>
                )}
              </blockquote>
            )}

            {/* Tech Stack Chips */}
            {project.technologies.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-bold uppercase tracking-wider text-slate-400">Stack:</span>
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </article>

          {/* Right Sticky Sidebar: Metadata, 4 Impact KPIs & Conversion Card */}
          <aside className="space-y-5">
            <div className="lg:sticky lg:top-28 lg:space-y-5">
              {/* Structured Project Specs */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_20px_-14px_rgba(15,35,51,0.12)]">
                <dl className="divide-y divide-slate-100 text-xs">
                  {facts.map((f) => (
                    <div key={f.label} className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                      <dt className="font-semibold uppercase tracking-wider text-slate-400">{f.label}</dt>
                      <dd className={`text-right ${f.color}`}>{f.value}</dd>
                    </div>
                  ))}
                </dl>

                {project.projectUrl && (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0d7d71]/30 bg-emerald-50/70 px-4 py-2 text-xs font-bold text-[#0d7d71] transition hover:bg-emerald-100"
                  >
                    Visit Live Project
                    <CmsIcon k="PortfolioDetailView__i3" icon={ExternalLink} className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* 4 Stacked Key Impact Cards (card 2 highlighted mint just like reference) */}
              {metrics.length > 0 && (
              <div className="space-y-2.5">
                <p className="px-1 text-[14px] font-bold uppercase tracking-[0.15em] text-slate-400">
                  Key Impact
                </p>
                {metrics.slice(0, 4).map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl border px-5 py-4 transition ${
                      m.highlight
                        ? "border-emerald-200/90 bg-emerald-50/90"
                        : "border-slate-100 bg-slate-50/80"
                    }`}
                  >
                    <div
                      className="text-2xl font-extrabold tracking-tight sm:text-[26px]"
                      style={{ color: m.highlight ? "#065f46" : NAVY }}
                    >
                      {m.value}
                    </div>
                    <p
                      className="mt-0.5 text-xs font-bold"
                      style={{ color: m.highlight ? "#047857" : NAVY }}
                    >
                      {m.label}
                    </p>
                    <p className="mt-0.5 text-[14px] text-slate-500">
                      {m.sublabel}
                    </p>
                  </div>
                ))}
              </div>
              )}

              {/* Dark Navy Conversion Box matching bottom-right reference card */}
              <div className="rounded-2xl bg-[#0d1624] p-6 text-white shadow-[0_18px_36px_-18px_rgba(13,22,36,0.65)]">
                <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                  Start Your Build
                </p>
                <h3 className="mt-2 text-base font-bold leading-snug text-white">
                  Planning a similar digital transformation?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Get a tailored architecture roadmap, timeline estimate, and team consultation.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
                  style={{ backgroundColor: TEAL }}
                >
                  Request a Free Quote
                  <CmsIcon k="PortfolioDetailView__i4" icon={ArrowUpRight} className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Projects & Case Studies Bottom Row */}
        {related.length > 0 && (
          <section className="mt-8 border-t border-slate-100 pt-6 sm:mt-10 sm:pt-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  className="text-2xl font-bold tracking-tight sm:text-3xl"
                  style={{ color: NAVY }}
                >
                  Related Projects &amp; Case Studies
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Explore more solutions crafted across web, mobile, UI/UX, and SaaS.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d7d71] transition hover:opacity-80"
              >
                View All Projects
                <CmsIcon k="PortfolioDetailView__i5" icon={ArrowRight} className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/portfolio/${rel.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-xs">
                    {rel.image && (
                      <Image
                        src={rel.image}
                        alt={rel.name}
                        fill
                        unoptimized={rel.unoptimized}
                        sizes="(min-width: 640px) 31vw, 94vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <h3
                      className="text-sm font-bold transition-colors group-hover:text-[#0d7d71]"
                      style={{ color: NAVY }}
                    >
                      {rel.name}
                    </h3>
                    <span className="text-xs text-slate-400">
                      {rel.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{rel.category}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>

      {/* Full-Screen Gallery Lightbox Modal ("View As Gallery") */}
      {galleryOpen && rail[modalIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} Image Gallery`}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0a0f18]/95 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setGalleryOpen(false)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums">
                {modalIdx + 1} / {rail.length}
              </span>
              <span className="text-sm font-semibold text-white/90">
                {project.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setGalleryOpen(false)}
              aria-label="Close gallery"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
            >
              <CmsIcon k="PortfolioDetailView__i6" icon={X} className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setModalIdx((i) => (i - 1 + rail.length) % rail.length)
              }
              aria-label="Previous gallery image"
              className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:left-3 cursor-pointer"
            >
              <CmsIcon k="PortfolioDetailView__i7" icon={ChevronLeft} className="h-5 w-5" />
            </button>

            <div className="relative h-full max-h-[68vh] w-full overflow-hidden rounded-2xl bg-slate-900">
              <Image
                src={rail[modalIdx].src}
                alt={`${project.name} gallery ${modalIdx + 1}`}
                fill
                unoptimized={rail[modalIdx].unoptimized}
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setModalIdx((i) => (i + 1) % rail.length)}
              aria-label="Next gallery image"
              className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:right-3 cursor-pointer"
            >
              <CmsIcon k="PortfolioDetailView__i8" icon={ChevronRight} className="h-5 w-5" />
            </button>
          </div>

          <div
            className="mx-auto flex max-w-4xl items-center justify-center gap-2.5 overflow-x-auto py-1"
            onClick={(e) => e.stopPropagation()}
          >
            {rail.map(({ src, unoptimized }, i) => (
              <button
                key={`modal-thumb-${i}`}
                type="button"
                onClick={() => setModalIdx(i)}
                className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                  i === modalIdx
                    ? "border-[#ef4444] opacity-100"
                    : "border-transparent opacity-55 hover:opacity-90"
                }`}
              >
                <Image
                  src={src}
                  alt={`Thumbnail ${i + 1}`}
                  fill
                  unoptimized={unoptimized}
                  sizes="90px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
