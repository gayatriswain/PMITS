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
import type { PortfolioDetailItem } from "./portfolioData";
import { CmsIcon } from "@/components/cms/CmsIcon";

const NAVY = "#0f2333";
const TEAL = "#0d7d71";

export default function PortfolioDetailView({
  project,
  related,
  cmsHtml,
}: {
  project: PortfolioDetailItem;
  related: PortfolioDetailItem[];
  cmsHtml?: string;
}) {
  const gallery = project.gallery.length
    ? project.gallery
    : project.image
      ? [project.image]
      : ["/project4.webp"];

  const heroSrc = gallery[0];
  const spreadLeft = gallery[1] || gallery[0];
  const spreadRight = gallery[2] || gallery[0];
  const mob1 = gallery[3] || gallery[0];
  const mob2 = gallery[4] || gallery[1] || gallery[0];
  const mob3 = gallery[5] || gallery[2] || gallery[0];

  // Parts of the page switched off in the admin (or left empty) are not shown, nor are their images.
  const show = project.show ?? {};
  const on = {
    overview: show.overview !== false,
    solution: show.solution !== false,
    mobile: show.mobile !== false,
    outcomes: show.outcomes !== false,
    testimonial: show.testimonial !== false && !!project.testimonial?.quote,
    metrics: show.metrics !== false && project.metrics.length > 0,
  };
  const frameSrcs = [heroSrc, spreadLeft, spreadRight, mob1, mob2, mob3];
  const visibleFrames = [...(on.overview ? [0] : []), ...(on.solution ? [1, 2] : []), ...(on.mobile ? [3, 4, 5] : [])];
  const frames = visibleFrames.length ? visibleFrames : [0];
  const railImages = frames.map((i) => frameSrcs[i]);
  /** position of an image (0 hero, 1-2 solution, 3-5 mobile) in the rail / gallery */
  const pos = (frameIdx: number) => Math.max(0, frames.indexOf(frameIdx));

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
      if (e.key === "ArrowRight") setModalIdx((i) => (i + 1) % railImages.length);
      if (e.key === "ArrowLeft")
        setModalIdx((i) => (i - 1 + railImages.length) % railImages.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [galleryOpen, railImages.length]);

  const scrollToFrame = (idx: number) => {
    setActiveIdx(idx);
    clickLockUntilRef.current = Date.now() + 700;
    frameRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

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
      <Container className="py-8 sm:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[164px_1fr_280px] xl:grid-cols-[192px_1fr_310px] xl:gap-10">
          {/* Left Sticky Gallery Strip with counter, View As Gallery pill, larger previews & scroll-synced numbers */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              {/* Top bar: 1 / 6 + View As Gallery */}
              <div className="mb-4 flex items-center justify-between gap-2 pl-5">
                <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                  {activeIdx + 1} / {railImages.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setModalIdx(activeIdx);
                    setGalleryOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-md bg-[#0d1117] px-2.5 py-1.5 text-[10px] font-semibold text-white shadow-xs transition hover:bg-slate-800 cursor-pointer"
                >
                  <CmsIcon k="PortfolioDetailView__i2" icon={Play} className="h-2.5 w-2.5 fill-current" />
                  View As Gallery
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {railImages.map((src, i) => {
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
                        className={`w-3.5 shrink-0 pt-0.5 text-[11px] tabular-nums transition-colors ${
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
                          unoptimized={project.unoptimized}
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
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0d7d71]">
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

              <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">
                {project.summary}
              </p>
            </div>

            {/* Section 01: Overview & Challenge */}
            {on.overview && (
            <section className="mt-8 border-t border-slate-100 pt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                01 / Overview &amp; Challenge
              </p>
              <h2
                className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-[26px]"
                style={{ color: NAVY }}
              >
                {project.headline}
              </h2>

              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-600">
                {project.overviewParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {/* the project's long description from the admin (sanitized on save) */}
              {cmsHtml && (
                <div
                  className="cms-prose mt-4 max-w-none text-[15px] leading-relaxed text-slate-600"
                  dangerouslySetInnerHTML={{ __html: cmsHtml }}
                />
              )}

              {/* Visual #1: Primary Hero Showcase */}
              <figure
                ref={(el) => {
                  frameRefs.current[pos(0)] = el;
                }}
                className="mt-7"
              >
                <div
                  onClick={() => {
                    setModalIdx(0);
                    setGalleryOpen(true);
                  }}
                  className="relative aspect-[16/9.5] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-[0_22px_54px_-24px_rgba(15,35,51,0.3)]"
                >
                  <Image
                    src={heroSrc}
                    alt={project.name}
                    fill
                    priority
                    unoptimized={project.unoptimized}
                    sizes="(min-width: 1024px) 820px, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-3 text-xs text-slate-400">
                  <span>{project.heroCaption}</span>
                  <span className="shrink-0 font-medium text-slate-500">
                    1 / {railImages.length}
                  </span>
                </figcaption>
              </figure>
            </section>
            )}

            {/* Section 02: Strategy & Visual Execution (2-col spread) */}
            {on.solution && (
            <section className="mt-12 border-t border-slate-100 pt-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                02 / Design &amp; Architecture
              </p>
              <h2
                className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-[26px]"
                style={{ color: NAVY }}
              >
                {project.solutionHeadline}
              </h2>

              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-600">
                {project.solutionParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {[
                  { src: spreadLeft, cap: project.spreadCaptions[0], frameIdx: 1 },
                  { src: spreadRight, cap: project.spreadCaptions[1], frameIdx: 2 },
                ].map((card) => (
                  <figure
                    key={card.frameIdx}
                    ref={(el) => {
                      frameRefs.current[pos(card.frameIdx)] = el;
                    }}
                    className="group"
                  >
                    <div
                      onClick={() => {
                        setModalIdx(pos(card.frameIdx));
                        setGalleryOpen(true);
                      }}
                      className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-2xl border border-slate-100 bg-slate-100 shadow-xs"
                    >
                      <Image
                        src={card.src}
                        alt={card.cap}
                        fill
                        unoptimized={project.unoptimized}
                        sizes="(min-width: 640px) 420px, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500">
                      {card.cap}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            )}

            {/* Section 03: Responsive / Mobile Screens Trio */}
            {on.mobile && (
            <section className="mt-12 border-t border-slate-100 pt-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                03 / Mobile Experience
              </p>
              <h2
                className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-[26px]"
                style={{ color: NAVY }}
              >
                {project.mobileHeadline}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {project.mobileDescription}
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-5">
                {[
                  { src: mob1, label: project.mobileCaptions[0], frameIdx: 3 },
                  { src: mob2, label: project.mobileCaptions[1], frameIdx: 4 },
                  { src: mob3, label: project.mobileCaptions[2], frameIdx: 5 },
                ].map((scr) => (
                  <figure
                    key={scr.frameIdx}
                    ref={(el) => {
                      frameRefs.current[pos(scr.frameIdx)] = el;
                    }}
                  >
                    <div
                      onClick={() => {
                        setModalIdx(pos(scr.frameIdx));
                        setGalleryOpen(true);
                      }}
                      className="relative aspect-[9/14] cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm"
                    >
                      <Image
                        src={scr.src}
                        alt={scr.label}
                        fill
                        unoptimized={project.unoptimized}
                        sizes="(min-width: 640px) 250px, 32vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-center text-[11px] font-medium text-slate-500">
                      {scr.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            )}

            {/* Section 04: Performance Breakdown Table + Client Testimonial */}
            {(on.outcomes || on.testimonial || project.technologies.length > 0) && (
            <section className="mt-12 border-t border-slate-100 pt-8">
              {on.outcomes && (
              <>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                04 / Outcomes &amp; Architecture
              </p>
              <h2
                className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-[26px]"
                style={{ color: NAVY }}
              >
                {project.outcomesHeadline}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {project.outcomesDescription}
              </p>

              {/* Clean Deliverable Metrics Table */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <span>Deliverable &amp; Focus Area</span>
                  <span>Measured Impact</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {project.deliverablesTable.map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-4 px-5 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0f2333]">
                          {row.name}
                        </p>
                        <p className="text-xs text-slate-500">{row.detail}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#0d7d71]">
                        {row.result}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              </>
              )}

              {/* Client Quote Testimonial */}
              {on.testimonial && (
              <blockquote className="mt-8 rounded-r-2xl border-l-4 border-[#0d9488] bg-slate-50/70 px-6 py-5">
                <p className="text-[15.5px] italic leading-relaxed text-slate-700">
                  &ldquo;{project.testimonial.quote}&rdquo;
                </p>
                <footer className="mt-3 flex items-center gap-2 text-xs">
                  <span className="font-bold text-[#0f2333]">
                    {project.testimonial.author}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500">{project.testimonial.role}</span>
                </footer>
              </blockquote>
              )}

              {/* Tech Stack Chips */}
              {project.technologies.length > 0 && (
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Stack:
                  </span>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </section>
            )}
          </article>

          {/* Right Sticky Sidebar: Metadata, 4 Impact KPIs & Conversion Card */}
          <aside className="space-y-5">
            <div className="lg:sticky lg:top-28 lg:space-y-5">
              {/* Structured Project Specs */}
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_20px_-14px_rgba(15,35,51,0.12)]">
                <dl className="divide-y divide-slate-100 text-xs">
                  <div className="flex items-start justify-between gap-3 py-2.5 first:pt-0">
                    <dt className="font-semibold uppercase tracking-wider text-slate-400">
                      Client
                    </dt>
                    <dd className="text-right font-semibold text-[#0f2333]">
                      {project.client || project.name}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2.5">
                    <dt className="font-semibold uppercase tracking-wider text-slate-400">
                      Year
                    </dt>
                    <dd className="text-right font-semibold text-[#0f2333]">
                      {project.year || "2025"}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2.5">
                    <dt className="font-semibold uppercase tracking-wider text-slate-400">
                      Category
                    </dt>
                    <dd className="text-right font-semibold text-[#0d7d71]">
                      {project.category}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 py-2.5 last:pb-0">
                    <dt className="font-semibold uppercase tracking-wider text-slate-400">
                      Scope
                    </dt>
                    <dd className="text-right font-medium text-slate-600">
                      {project.deliverables}
                    </dd>
                  </div>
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
              {on.metrics && (
              <div className="space-y-2.5">
                <p className="px-1 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
                  Key Impact
                </p>
                {project.metrics.slice(0, 4).map((m) => (
                  <div
                    key={m.label}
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
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {m.sublabel}
                    </p>
                  </div>
                ))}
              </div>
              )}

              {/* Dark Navy Conversion Box matching bottom-right reference card */}
              <div className="rounded-2xl bg-[#0d1624] p-6 text-white shadow-[0_18px_36px_-18px_rgba(13,22,36,0.65)]">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">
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
          <section className="mt-16 border-t border-slate-100 pt-12">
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
                      {rel.year || "2025"}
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
      {galleryOpen && (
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
                {modalIdx + 1} / {railImages.length}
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
                setModalIdx((i) => (i - 1 + railImages.length) % railImages.length)
              }
              aria-label="Previous gallery image"
              className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:left-3 cursor-pointer"
            >
              <CmsIcon k="PortfolioDetailView__i7" icon={ChevronLeft} className="h-5 w-5" />
            </button>

            <div className="relative h-full max-h-[68vh] w-full overflow-hidden rounded-2xl bg-slate-900">
              <Image
                src={railImages[modalIdx]}
                alt={`${project.name} gallery ${modalIdx + 1}`}
                fill
                unoptimized={project.unoptimized}
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setModalIdx((i) => (i + 1) % railImages.length)}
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
            {railImages.map((src, i) => (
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
                  unoptimized={project.unoptimized}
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
