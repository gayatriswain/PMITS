"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";

const NAVY = "#132a43";
const DEEP_GREEN = "#0b4f41";
const TEAL = "#0f8a83";
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

interface ShowcaseCard {
  views: string;
  image: string;
  alt: string;
  video?: string;
}

interface PillarItem {
  title: string;
  subtitle: string;
  icon: "target" | "users" | "bars" | "rocket";
}

const SHOWCASE_CARDS__cms: ShowcaseCard[] = [
  { views: "225K", image: "/content-product-shots.webp", alt: "Skincare beauty reel campaign" },
  { views: "412K", image: "/content-ugc.webp", alt: "Product unboxing UGC social reel" },
  { views: "1.2M", image: "/content-lifestyle.webp", alt: "Featured wellness creator campaign", video: "/video1.mp4" },
  { views: "750K", image: "/content-reels.webp", alt: "Brand skincare routine campaign" },
  { views: "520K", image: "/content-stories.webp", alt: "Lifestyle brand storytelling campaign" },
];

const PILLARS__cms: PillarItem[] = [
  { title: "Build", subtitle: "Brand Awareness", icon: "target" },
  { title: "Grow", subtitle: "Audience Engagement", icon: "users" },
  { title: "Generate", subtitle: "Quality Leads", icon: "bars" },
  { title: "Drive", subtitle: "Measurable Results", icon: "rocket" },
];

// Center card (index 2) enters first, then inner pair (1 & 3), then outer pair (0 & 4) emerge from both sides.
const FAN_LAYOUT = [
  {
    zClass: "z-0 hidden sm:block",
    mask: "linear-gradient(to bottom, black 74%, transparent 100%)",
    initial: { opacity: 0, x: 150, y: 24, rotate: 0, scale: 0.88 },
    animate: { opacity: 1, x: 0, y: 36, rotate: -7.5, scale: 0.96 },
    delay: 0.62,
  },
  {
    zClass: "z-10",
    mask: "linear-gradient(to bottom, black 80%, transparent 100%)",
    initial: { opacity: 0, x: 85, y: 12, rotate: 0, scale: 0.92 },
    animate: { opacity: 1, x: 0, y: 16, rotate: -4, scale: 0.99 },
    delay: 0.4,
  },
  {
    zClass: "z-20",
    mask: undefined,
    initial: { opacity: 0, x: 0, y: 34, rotate: 0, scale: 0.9 },
    animate: { opacity: 1, x: 0, y: -4, rotate: 0, scale: 1.07 },
    delay: 0.08,
  },
  {
    zClass: "z-10",
    mask: "linear-gradient(to bottom, black 80%, transparent 100%)",
    initial: { opacity: 0, x: -85, y: 12, rotate: 0, scale: 0.92 },
    animate: { opacity: 1, x: 0, y: 16, rotate: 4, scale: 0.99 },
    delay: 0.4,
  },
  {
    zClass: "z-0 hidden sm:block",
    mask: "linear-gradient(to bottom, black 74%, transparent 100%)",
    initial: { opacity: 0, x: -150, y: 24, rotate: 0, scale: 0.88 },
    animate: { opacity: 1, x: 0, y: 36, rotate: 7.5, scale: 0.96 },
    delay: 0.62,
  },
];

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#0b4f41" aria-hidden>
      <path d="M12 2.5 L14.9 8.6 L21.5 9.3 L16.6 13.8 L18 20.4 L12 17 L6 20.4 L7.4 13.8 L2.5 9.3 L9.1 8.6 Z" />
    </svg>
  );
}

function PlayTriangle({ size = 8 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <polygon points="5 3 20 12 5 21 5 3" />
    </svg>
  );
}

function PillarIcon({ type }: { type: PillarItem["icon"] }) {
  switch (type) {
    case "target":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <circle cx="14" cy="14" r="10.5" fill="#d9f2ea" stroke={TEAL} strokeWidth="1.7" />
          <circle cx="14" cy="14" r="6" stroke={TEAL} strokeWidth="1.7" />
          <circle cx="14" cy="14" r="2.2" fill={TEAL} />
          <path d="M18.5 9.5 23 5M20 5h3v3" stroke="#1e7d74" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <circle cx="14" cy="10" r="3.2" fill="#4fb8aa" />
          <circle cx="7.5" cy="11.5" r="2.3" fill="#8ad4c8" />
          <circle cx="20.5" cy="11.5" r="2.3" fill="#8ad4c8" />
          <path d="M8.5 22c0-3 2.5-5 5.5-5s5.5 2 5.5 5v1h-11v-1Z" fill={TEAL} />
          <path d="M3.5 22c0-2.2 1.8-3.8 4-3.8.8 0 1.5.2 2.1.5A6.5 6.5 0 0 0 7.5 23h-4v-1Z" fill="#76cbbe" />
          <path d="M24.5 22c0-2.2-1.8-3.8-4-3.8-.8 0-1.5.2-2.1.5a6.5 6.5 0 0 1 2.1 4.3h4v-1Z" fill="#76cbbe" />
        </svg>
      );
    case "bars":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <rect x="4" y="16" width="4.2" height="7" rx="1.2" fill="#8ad4c8" />
          <rect x="10.2" y="12" width="4.2" height="11" rx="1.2" fill="#4fb8aa" />
          <rect x="16.4" y="8" width="4.2" height="15" rx="1.2" fill={TEAL} />
          <path d="M5 12.5 11.5 7l4 2.5 7-5" stroke="#136e66" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19.5 4.5h3v3" stroke="#136e66" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "rocket":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <path d="M16.5 4.5c3.5 0 6.5 1.5 7 7-3.5 3.8-6.6 5.5-9.5 6.3L9.8 13.6c.8-2.9 2.5-6 6.7-9.1Z" fill="#5cc2b4" stroke={TEAL} strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="17.2" cy="10.8" r="2" fill="#fff" />
          <path d="M10.5 14.5 7 15.8l2 3.2 1.5-1.2M13.5 17.5 12.2 21l-3.2-2 1.2-1.5" fill="#9ae0d5" />
          <path d="M6 22c1.2-1.8 2.5-2.2 3.5-1.2.8.8.4 2.1-1.5 3.2-1.1-.4-1.6-1-2-2Z" fill={TEAL} />
        </svg>
      );
  }
}

export default function SocialMediaMarketingHero() {
  const $t = useCmsText();
  const cards = useCmsData("SocialMediaMarketingHero__cards", SHOWCASE_CARDS__cms);
  const pillars = useCmsData("SocialMediaMarketingHero__pillars", PILLARS__cms);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(32);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTimeUpdate = () => {
      if (v.duration && Number.isFinite(v.duration)) {
        setProgress(Math.min(100, Math.max(4, (v.currentTime / v.duration) * 100)));
      }
    };
    v.addEventListener("timeupdate", onTimeUpdate);
    return () => v.removeEventListener("timeupdate", onTimeUpdate);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="relative w-full overflow-x-clip bg-white pt-10 pb-4 lg:pt-12 lg:pb-6">
      {/* Subtle pastel organic background shapes flanking the showcase cards */}
      <div
        className="pointer-events-none absolute -left-24 bottom-8 h-[320px] w-[420px] rounded-[46%_54%_62%_38%/52%_44%_56%_48%] bg-[#dff3e4]/85"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-8 h-[320px] w-[420px] rounded-[54%_46%_38%_62%/48%_56%_44%_52%] bg-[#eae6fa]/85"
        aria-hidden
      />

      <Container className="relative z-10">
        {/* ======================= HEADER & FLOATING SOCIAL PROOF ======================= */}
        <div className="relative mx-auto w-full max-w-[1140px] pt-1 text-center">
          {/* Left floating rating pill (desktop) — close to center copy with clean margin */}
          <motion.div
            initial={{ opacity: 0, x: -24, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="hidden lg:block absolute left-0 xl:left-[2%] top-[106px] xl:top-[96px] lg:max-xl:scale-[0.84] lg:origin-left select-none z-20"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#e8f6ea] border border-[#d2ecd6] px-4 py-2 shadow-[0_12px_28px_-12px_rgba(15,35,51,0.14)]">
              <div className="flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <span className="text-[12.5px] font-bold text-[#132a43]">
                {html($t("SocialMediaMarketingHero__ratingValue", "4.9"))}
              </span>
              <span className="text-[12px] text-slate-600 font-medium">
                {html($t("SocialMediaMarketingHero__ratingText", "from 120+ brands"))}
              </span>
            </div>
            {/* Subtle curved mint arrow pointing toward center copy */}
            <svg
              className="ml-auto mr-3 mt-1.5 text-[#7cc2ab] rotate-[6deg]"
              width="66"
              height="42"
              viewBox="0 0 66 42"
              fill="none"
              aria-hidden
            >
              <path
                d="M6 4C16 24 34 32 58 34"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M52 28.5 59 34l-6.5 4.8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* Right floating engagements pill (desktop) — close to center copy with clean margin */}
          <motion.div
            initial={{ opacity: 0, x: 24, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="hidden lg:flex absolute right-0 xl:right-[2%] top-[112px] xl:top-[102px] lg:max-xl:scale-[0.86] lg:origin-right items-center gap-3 rounded-2xl bg-white border border-slate-100 px-4 py-2.5 shadow-[0_14px_34px_-12px_rgba(15,35,51,0.16)] select-none z-20"
          >
            <div className="flex items-center gap-1 text-[16px] leading-none" aria-hidden>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-50">👍</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-50">❤️</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-yellow-50">😄</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-50">😮</span>
            </div>
            <div className="text-left leading-tight">
              <p className="text-[13px] font-extrabold text-[#132a43]">
                {html($t("SocialMediaMarketingHero__engValue", "+12.4K"))}
              </p>
              <p className="text-[10.5px] font-medium text-slate-500">
                {html($t("SocialMediaMarketingHero__engLabel", "Engagements"))}
              </p>
            </div>
          </motion.div>

          {/* Center headline stack — side padding clears both floating badges cleanly at all desktop widths */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto w-full max-w-[680px] lg:max-w-none lg:px-[215px] xl:px-[255px]">
            <motion.div variants={fadeUp} className="inline-flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-slate-400/70" aria-hidden />
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-slate-600">
                {html($t("SocialMediaMarketingHero__t1", "Social Media Marketing"))}
              </span>
              <span className="h-px w-8 bg-slate-400/70" aria-hidden />
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-[clamp(30px,3.6vw,50px)] font-extrabold tracking-tight leading-[1.08]"
              style={{ color: NAVY }}
            >
              <span className="relative inline-block">
                {html($t("SocialMediaMarketingHero__t2", "Social Media Growth"))}
                {/* Decorative crimson spark accent top-right */}
                <svg
                  className="pointer-events-none absolute -top-4 -right-6 h-7 w-7 text-[#e11d48]"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden
                >
                  <path d="M8 14L4 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M13 12L15 3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M17 16L24 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </span>
              <span className="block mt-1">
                {rich(
                  $t(
                    "SocialMediaMarketingHero__t4m",
                    "that <span class=\"font-serif italic text-[#0b4f41]\">Gets You Seen</span>"
                  )
                )}
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-4 mx-auto max-w-[540px] text-[15px] sm:text-[16px] leading-relaxed text-slate-600">
              {rich(
                $t(
                  "SocialMediaMarketingHero__t7",
                  "We plan, create and manage social media for your brand — from scroll-stopping content to results you can measure."
                )
              )}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={$t("SocialMediaMarketingHero__t8", "/contact")}
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(11,79,65,0.58)] transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: DEEP_GREEN }}
              >
                <span>{$t("SocialMediaMarketingHero__t9", "Book a Free Strategy Call")}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </Link>

              <Link
                href={$t("SocialMediaMarketingHero__t10", "/portfolio")}
                className="inline-flex items-center gap-2.5 rounded-full bg-white border border-slate-200 px-6 py-3 text-[13.5px] font-semibold shadow-[0_6px_18px_-8px_rgba(15,35,51,0.12)] transition-colors hover:border-slate-300"
                style={{ color: NAVY }}
              >
                <PlayTriangle size={9} />
                <span>{$t("SocialMediaMarketingHero__t11", "See How It Works")}</span>
              </Link>
            </motion.div>

            {/* Compact proof badges on mobile/tablet */}
            <motion.div variants={fadeUp} className="mt-5 flex lg:hidden flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f6ea] border border-[#d2ecd6] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#132a43]">
                <StarIcon />
                <span>{$t("SocialMediaMarketingHero__ratingValue", "4.9")} {$t("SocialMediaMarketingHero__ratingText", "from 120+ brands")}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#132a43] shadow-sm">
                <span>👍 ❤️</span>
                <span>{$t("SocialMediaMarketingHero__engValue", "+12.4K")} {$t("SocialMediaMarketingHero__engLabel", "Engagements")}</span>
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* ======================= FANNED REEL SHOWCASE CARDS ======================= */}
        <div className="relative mt-9 sm:mt-11 mx-auto max-w-[1160px]">
          <div className="relative flex items-end justify-center gap-2.5 sm:gap-3.5 md:gap-4 px-2 pt-3 pb-8 sm:pb-10">
            {cards.slice(0, 5).map((card, i) => {
              const layout = FAN_LAYOUT[i] ?? FAN_LAYOUT[2];
              const isCenter = i === 2;
              return (
                <motion.div
                  key={`${card.views}-${i}`}
                  initial={layout.initial}
                  animate={layout.animate}
                  transition={{ duration: 0.72, delay: layout.delay, ease: EASE }}
                  style={
                    layout.mask
                      ? { WebkitMaskImage: layout.mask, maskImage: layout.mask }
                      : undefined
                  }
                  className={`relative shrink-0 w-[31%] sm:w-[18.4%] aspect-[9/12.8] overflow-hidden rounded-[18px] sm:rounded-[20px] ${
                    isCenter
                      ? "bg-slate-900 shadow-[0_24px_48px_-14px_rgba(15,35,51,0.36)] ring-1 ring-white/80"
                      : "bg-white shadow-[0_14px_32px_-14px_rgba(15,35,51,0.22)] ring-1 ring-white/75"
                  } ${layout.zClass}`}
                >
                  {isCenter && card.video ? (
                    <video
                      ref={videoRef}
                      src={card.video}
                      poster={card.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 640px) 32vw, 220px"
                      className="object-cover"
                      priority={i >= 1 && i <= 3}
                    />
                  )}

                  {/* Top-left play view count badge */}
                  <div className="absolute left-2.5 top-2.5 sm:left-3 sm:top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-[#132a43] shadow-sm">
                    <PlayTriangle size={7} />
                    <span>{card.views}</span>
                  </div>

                  {/* Center card dark player scrubber bar */}
                  {isCenter && (
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-3 pb-7 pt-10 text-white sm:pb-9">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause preview video" : "Play preview video"}
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white/95 hover:text-white"
                      >
                        {isPlaying ? (
                          <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                            <rect x="3" y="2.5" width="3.5" height="11" rx="0.8" />
                            <rect x="9.5" y="2.5" width="3.5" height="11" rx="0.8" />
                          </svg>
                        ) : (
                          <PlayTriangle size={9} />
                        )}
                      </button>

                      <div className="relative h-[3px] flex-1 rounded-full bg-white/35">
                        <span
                          className="absolute inset-y-0 left-0 rounded-full bg-white"
                          style={{ width: `${progress}%` }}
                        />
                        <span
                          className="absolute top-1/2 h-2 w-2 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white shadow"
                          style={{ left: `${progress}%` }}
                        />
                      </div>

                      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <path d="M5.5 2.5H2.5v3M10.5 2.5h3v3M5.5 13.5H2.5v-3M10.5 13.5h3v-3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </motion.div>
              );
            })}

          </div>
        </div>

        {/* ======================= FLOATING BOTTOM 4-PILLAR BAR ======================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
          className="relative z-30 -mt-12 sm:-mt-16 mx-auto max-w-[830px] rounded-2xl bg-white border border-slate-100/90 px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_18px_46px_-14px_rgba(15,35,51,0.16)]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-3 lg:gap-y-0 lg:divide-x lg:divide-slate-200/80">
            {pillars.slice(0, 4).map((p, i) => (
              <div key={`${p.title}-${i}`} className="flex items-center gap-2.5 px-2 lg:px-4 first:lg:pl-1 last:lg:pr-1">
                <span className="shrink-0">
                  <PillarIcon type={p.icon} />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="text-[12.5px] font-extrabold text-[#132a43]">{p.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 lg:whitespace-nowrap">{p.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
