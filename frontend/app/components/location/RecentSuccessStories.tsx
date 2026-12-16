"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Container from "../shared/Container";
import { useCmsData, useCmsSaved, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { ArtIcon, CmsIcon } from "@/components/cms/CmsIcon";
import { ArrowRight, Briefcase, Building2, GraduationCap, HeartPulse, type LucideIcon } from "lucide-react";

const stories__cms = [
  {
    Icon: HeartPulse as LucideIcon,
    name: "CarePlus Hospital",
    badge: "Healthcare",
    service: "Website Design & SEO",
    image: "/website1.webp",
    firstNumber: "+220%",
    firstLabel: "Organic Traffic",
    secondNumber: "+140%",
    secondLabel: "Appointment Bookings",
    linkText: "View Case Study",
    link: "/testimonials",
  },
  {
    Icon: Building2 as LucideIcon,
    name: "Urban Space",
    badge: "Real Estate",
    service: "WordPress Development",
    image: "/website1.webp",
    firstNumber: "+127%",
    firstLabel: "Organic Traffic",
    secondNumber: "+115%",
    secondLabel: "Leads Generated",
    linkText: "View Case Study",
    link: "/testimonials",
  },
  {
    Icon: GraduationCap as LucideIcon,
    name: "EduBright Academy",
    badge: "Education",
    service: "Website Design & SEO",
    image: "/website1.webp",
    firstNumber: "+200%",
    firstLabel: "Organic Traffic",
    secondNumber: "+150%",
    secondLabel: "Enquiries",
    linkText: "View Case Study",
    link: "/testimonials",
  },
];

type Story = (typeof stories__cms)[number];

const BLANK: Story = {
  Icon: Briefcase,
  name: "",
  badge: "",
  service: "",
  image: "",
  firstNumber: "",
  firstLabel: "",
  secondNumber: "",
  secondLabel: "",
  linkText: "View Case Study",
  link: "/testimonials",
};

/** Side cards alternate between two light tints; whichever card is in the centre turns black. */
const LIGHT_THEMES = [
  { badgeColor: "text-orange-500", badgeBg: "bg-white", bgClass: "bg-[#F8FAFC]", textColor: "text-[#0F172A]", subtextColor: "text-slate-500", statsColor: "text-[#0D9488]" },
  { badgeColor: "text-orange-500", badgeBg: "bg-white", bgClass: "bg-[#FFF9F3]", textColor: "text-[#0F172A]", subtextColor: "text-slate-500", statsColor: "text-[#0D9488]" },
];
const HIGHLIGHT = { badgeColor: "text-teal-400", badgeBg: "bg-white/10", bgClass: "bg-[#0B1218]", textColor: "text-white", subtextColor: "text-slate-300", statsColor: "text-white" };

/** The badge icon follows the badge text; other industries get the briefcase. */
const ICONS: { match: RegExp; paths: string[] }[] = [
  {
    match: /health|hospital|clinic|medical|dental|wellness/i,
    paths: ["M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z", "M12 8v4", "M10 10h4"],
  },
  {
    match: /estate|property|construction|interior|architect/i,
    paths: ["M3 21h18", "M9 8h1", "M9 12h1", "M9 16h1", "M14 8h1", "M14 12h1", "M14 16h1", "M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"],
  },
  { match: /educat|school|academy|college|learning/i, paths: ["M22 10v6M2 10l10-5 10 5-10 5z", "M6 12v5c3 3 9 3 12 0v-5"] },
  { match: /commerce|retail|shop|store/i, paths: ["M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6", "M10 21h.01", "M18 21h.01"] },
];
const BRIEFCASE = ["M4 8h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z", "M8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"];

const AUTOPLAY_MS = 3500;
const SLIDE_MS = 600;
const GAP = 24; // px, matches gap-6

/** Media query that renders `onServer` during SSR and hydration, so the markup always matches. */
function useMedia(query: string, onServer: boolean) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => onServer,
  );
}

const Arrow = ({ size, back }: { size: number; back?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={back ? "rotate-180" : ""}>
    <path d="M5 12h14"></path>
    <path d="M12 5l7 7-7 7"></path>
  </svg>
);

/** smooth: fade between the light and black looks (off while the row silently jumps back to the start). */
function StoryCard({ story, index, viewText, active, smooth }: { story: Story; index: number; viewText: string; active: boolean; smooth: boolean }) {
  const theme = active ? HIGHLIGHT : LIGHT_THEMES[index % LIGHT_THEMES.length];
  const fade = smooth ? "transition-all duration-500" : "transition-none";
  const icon = ICONS.find((i) => i.match.test(story.badge))?.paths ?? BRIEFCASE;
  const stats = [
    { value: story.firstNumber, label: story.firstLabel },
    { value: story.secondNumber, label: story.secondLabel },
  ].filter((s) => s.value);
  return (
    <div
      data-active={active || undefined}
      className={`relative h-full overflow-hidden rounded-3xl ${theme.bgClass} ${fade} flex flex-col-reverse justify-end gap-4 p-5 @min-[380px]:flex-row @min-[380px]:items-center @min-[380px]:justify-start @min-[380px]:gap-0 group border ${
        active ? "border-white/10 shadow-[0_14px_24px_-14px_rgba(2,6,23,0.65)] lg:scale-[1.05]" : "border-slate-100/60 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.14)]"
      }`}
    >
      {/* Card Content Top */}
      <div className={`relative z-20 flex flex-col pr-2 ${story.image ? "w-full @min-[380px]:w-[42%]" : "w-full"}`}>
        {story.badge && (
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${theme.badgeBg} ${fade} self-start mb-2`}>
            <span className={`${theme.badgeColor} ${fade}`}>
              <ArtIcon
                icon={story.Icon}
                className="h-3.5 w-3.5"
                art={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    {icon.map((d) => (
                      <path key={d} d={d}></path>
                    ))}
                  </svg>
                }
              />
            </span>
            <span className={`text-[14px] @min-[380px]:text-[14px] font-bold ${theme.textColor} ${fade}`}>{story.badge}</span>
          </div>
        )}

        <h3 className={`text-base xl:text-lg font-bold mb-1 ${theme.textColor} ${fade}`}>{story.name}</h3>
        <p className={`text-[14px] @min-[380px]:text-[14px] xl:text-[14px] font-medium mb-3 ${theme.subtextColor} ${fade}`}>{story.service}</p>

        {/* Stats Row */}
        <div className="flex gap-3 mb-3">
          {stats.map((stat, sIdx) => (
            <div key={sIdx} className="flex flex-col gap-1">
              <span className={`text-base xl:text-lg font-extrabold ${theme.statsColor} ${fade}`}>{stat.value}</span>
              <span className={`text-[14px] @min-[380px]:text-[14px] xl:text-[14px] font-medium leading-tight ${theme.textColor} ${fade}`}>{stat.label}</span>
            </div>
          ))}
        </div>

        {story.link && (
          <Link href={story.link} className={`inline-flex items-center gap-1.5 text-xs @min-[380px]:text-[14px] xl:text-[14px] font-bold ${theme.textColor} ${fade} hover:opacity-70 mt-auto pb-1`}>
            {story.linkText || viewText}
            <CmsIcon k="RecentSuccessStories__i1" icon={ArrowRight} className="h-3.5 w-3.5"><Arrow size={14} /></CmsIcon>
          </Link>
        )}
      </div>

      {/* Image Container */}
      {story.image && (
        <div className="relative z-10 flex w-full items-center justify-center @min-[380px]:w-[58%] @min-[380px]:justify-end @min-[380px]:pl-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- CMS images keep their own aspect ratio */}
          <img
            src={story.image}
            alt={story.name}
            className="h-auto max-h-full w-full max-w-full rounded-xl @min-[380px]:w-auto shadow-lg border border-black/5 group-hover:-translate-y-1 transition-transform duration-500 object-contain"
          />
        </div>
      )}
    </div>
  );
}

/**
 * Endless auto-sliding row: 3 cards on desktop, 2 on tablets, 1 on phones, moving one card at a
 * time; the card that reaches the centre is highlighted in black. It pauses on hover / keyboard focus / off screen, and does not auto-move for visitors who
 * prefer reduced motion. With fewer cards than fit on screen there is nothing to slide.
 */
function StoryCarousel({ stories }: { stories: Story[] }) {
  const isDesktop = useMedia("(min-width: 1024px)", true);
  const isTablet = useMedia("(min-width: 640px)", true);
  const reduced = useMedia("(prefers-reduced-motion: reduce)", false);
  const perView = isDesktop ? 3 : isTablet ? 2 : 1;
  const count = stories.length;
  const loop = count > 1 && count >= perView;

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const position = loop ? Math.min(index, count) : 0;

  /** Place of the highlighted card inside the visible window: the middle one (with two, the first). */
  const centre = Math.max(Math.floor((Math.min(perView, count) - 1) / 2), 0);
  const activeSlide = position + centre;
  const activeStory = count ? activeSlide % count : 0;

  // the first cards are repeated at the end, so the row can keep moving forward
  const slides = loop ? [...stories, ...stories.slice(0, perView)] : stories;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const playing = loop && !reduced && !hovered && !focused && onScreen;
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setAnimate(true);
      setIndex((i) => (i >= count ? i : i + 1));
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [playing, count, index]);

  // on the repeated cards: once the slide ends, jump back to the real ones without animation
  useEffect(() => {
    if (!loop || index < count) return;
    const timer = setTimeout(
      () => {
        setAnimate(false);
        setIndex(0);
      },
      reduced ? 0 : SLIDE_MS + 40,
    );
    return () => clearTimeout(timer);
  }, [loop, index, count, reduced]);

  const afterPaint = (run: () => void) => requestAnimationFrame(() => requestAnimationFrame(run));
  const go = (to: number) => {
    setAnimate(true);
    setIndex(to);
  };
  const next = () => {
    if (position < count) go(position + 1);
  };
  const previous = () => {
    if (position > 0) return go(position - 1);
    setAnimate(false);
    setIndex(count);
    afterPaint(() => go(count - 1));
  };

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-[#0D9488] hover:text-[#0D9488]";

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (loop && Math.abs(dx) > 40) (dx < 0 ? next : previous)();
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Success stories"
    >
      {/* the padding keeps the card shadows from being clipped */}
      <div className="-mx-2 -my-6 overflow-hidden px-2 py-6">
        <div
          className="flex gap-6"
          style={{
            transform: `translateX(calc(${-position} * (100% + ${GAP}px) / ${perView}))`,
            transition: animate && !reduced ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)` : "none",
          }}
        >
          {slides.map((story, i) => (
            <div
              key={i}
              data-slide={i % count}
              // cards outside the visible window can't be focused or read twice
              inert={loop && (i < position || i >= position + perView)}
              className="@container min-w-0 shrink-0 basis-full sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]"
            >
              <StoryCard story={story} index={i % count} viewText={BLANK.linkText} active={i === activeSlide} smooth={animate && !reduced} />
            </div>
          ))}
        </div>
      </div>

      {loop && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" onClick={previous} className={arrowClass} aria-label="Previous story">
            <CmsIcon k="RecentSuccessStories__i2" icon={ArrowRight} className="h-[18px] w-[18px] rotate-180"><Arrow size={18} back /></CmsIcon>
          </button>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {stories.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go((i - centre + count) % count)}
                aria-label={`Show story ${i + 1}: ${s.name}`}
                aria-current={i === activeStory}
                className={`h-2 rounded-full transition-all duration-300 ${i === activeStory ? "w-6 bg-[#0D9488]" : "w-2 bg-slate-300 hover:bg-slate-400"}`}
              />
            ))}
          </div>
          <button type="button" onClick={next} className={arrowClass} aria-label="Next story">
            <CmsIcon k="RecentSuccessStories__i3" icon={ArrowRight} className="h-[18px] w-[18px]"><Arrow size={18} /></CmsIcon>
          </button>
        </div>
      )}
    </div>
  );
}

export default function RecentSuccessStories() {
  const $t = useCmsText();
  const coded = useCmsData("RecentSuccessStories__stories", stories__cms);
  const saved = useCmsSaved("RecentSuccessStories__stories");
  // A card added in the admin shows only what was typed for it (never another client's numbers),
  // and stays hidden until it has a name or an image.
  const stories: Story[] = Array.isArray(saved)
    ? saved.map((s, i) => ({ ...BLANK, ...(s as Partial<Story>), Icon: coded[i]?.Icon ?? BLANK.Icon })).filter((s) => s.name.trim() || s.image.trim())
    : coded;

  return (
    <section className="pt-6 pb-8 sm:pt-8 sm:pb-12 md:pt-10 md:pb-16 bg-white">
      <Container>
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-14 relative z-10">
          <div>
            <h4 className="text-[#0D9488] font-bold tracking-widest text-sm uppercase mb-4">{html($t("RecentSuccessStories__t22", "RECENT SUCCESS STORIES"))}</h4>
            <h2 className="text-h2 font-extrabold text-[#0F172A] font-serif">{rich($t("RecentSuccessStories__t23m", "Real Results. Real Impact. <br> For <span class=\"text-[#0D9488]\">Noida</span> Businesses."))}</h2>
            <div className="w-12 h-1 bg-[#0D9488] mt-6"></div>
          </div>
          <Link href={$t("RecentSuccessStories__t27", "/testimonials")} className="hidden md:inline-flex shrink-0 whitespace-nowrap items-center gap-2 font-bold text-[#0D9488] hover:text-teal-800 transition-colors mt-6 md:mt-0">
            {$t("RecentSuccessStories__t28", "View All Case Studies")}<CmsIcon k="RecentSuccessStories__i4" icon={ArrowRight} className="h-5 w-5"><Arrow size={20} /></CmsIcon>
          </Link>
        </div>

        <StoryCarousel stories={stories} />

        {/* Mobile View All Link */}
        <div className="mt-5 flex justify-center md:hidden">
           <Link href={$t("RecentSuccessStories__t27", "/testimonials")} className="inline-flex items-center gap-2 font-bold text-[#0D9488] hover:text-teal-800 transition-colors">
            {$t("RecentSuccessStories__t28", "View All Case Studies")}<CmsIcon k="RecentSuccessStories__i4" icon={ArrowRight} className="h-5 w-5"><Arrow size={20} /></CmsIcon>
          </Link>
        </div>
      </Container>
    </section>
  );
}
