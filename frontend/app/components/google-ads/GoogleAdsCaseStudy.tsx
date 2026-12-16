"use client";
import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import Container from '../shared/Container';
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import Link from "next/link";
import { html, rich } from "@/components/cms/rich";

// Draw Dot Animation - syncs with the SVG clipPath wipe
const drawDot: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    // The line takes 1.6s to travel 100% width.
    transition: { duration: 0.4, delay: (i * 0.2), type: "spring", stiffness: 300, damping: 20 }
  })
};

const AUTOPLAY_MS = 6000;

/** "Reduce motion", applied only after hydration so server and client markup match. */
const subscribeNever = () => () => {};
function useSafeReducedMotion() {
  const prefers = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  return hydrated && !!prefers;
}

const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 48 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -48, transition: { duration: 0.25 } }),
};

/**
 * SAMPLE slides: layout examples only, NOT real client results. Each one is badged "Sample" on the
 * website and has no client name or testimonial. Replace them with approved case studies and set
 * sample to "" (editable in the CMS once the section registry is regenerated).
 */
const SAMPLE_STORIES__cms = [
  {
    sample: "yes",
    eyebrow: "Education Institute",
    title1: "More Enquiries.",
    title2: "Smarter Spend.",
    desc: "Example layout: a search campaign built around course keywords to bring in more admission enquiries.",
    industry: "Education",
    duration: "4 Months",
    image: "/case-educlimb.webp",
    stat1: "+120%",
    stat1Label: "Admission Enquiries",
    stat2: "-28%",
    stat2Label: "Cost Per Enquiry",
    stat3: "4.1x",
    stat3Label: "ROAS Improved",
    peak: "120",
  },
  {
    sample: "yes",
    eyebrow: "Health & Nutrition Brand",
    title1: "Better Traffic.",
    title2: "Stronger Sales.",
    desc: "Example layout: shopping and Performance Max campaigns focused on the products that sell best.",
    industry: "E-commerce",
    duration: "6 Months",
    image: "/case-nutrixia.webp",
    stat1: "+95%",
    stat1Label: "Online Orders",
    stat2: "-22%",
    stat2Label: "Cost Per Order",
    stat3: "5.0x",
    stat3Label: "ROAS Improved",
    peak: "95",
  },
  {
    sample: "yes",
    eyebrow: "Pet Care Business",
    title1: "Local Reach.",
    title2: "Real Bookings.",
    desc: "Example layout: location-targeted ads with call tracking to turn nearby searches into bookings.",
    industry: "Local Services",
    duration: "3 Months",
    image: "/case-pawsome.webp",
    stat1: "+140%",
    stat1Label: "Bookings",
    stat2: "-31%",
    stat2Label: "Cost Per Booking",
    stat3: "3.8x",
    stat3Label: "ROAS Improved",
    peak: "140",
  },
];

// chart shapes (a lower y is higher on the chart), one pair per slide
const CHARTS = [
  { leads: [82, 75, 67, 58, 48, 38, 28, 18, 8], cost: [22, 27, 34, 42, 50, 59, 67, 74, 80] },
  { leads: [80, 77, 70, 66, 55, 44, 36, 24, 14], cost: [28, 30, 35, 44, 52, 57, 64, 70, 76] },
  { leads: [84, 72, 68, 56, 52, 42, 30, 22, 12], cost: [20, 29, 36, 40, 51, 60, 65, 72, 78] },
  { leads: [78, 74, 62, 54, 44, 40, 26, 16, 10], cost: [24, 32, 33, 46, 54, 62, 69, 71, 82] },
];

// One "M x1,y1 L x2,y2" path per segment, exactly like the reference builds its graph.
function buildSegments(points: [number, number][]) {
  const segments: string[] = [];
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1];
    const [x2, y2] = points[i];
    segments.push(`M${x1},${y1} L${x2},${y2}`);
  }
  return segments;
}

/** `trustedSlot` is the site-wide client logos strip (global CMS section), passed in by the page. */
export default function GoogleAdsCaseStudy({ trustedSlot }: { trustedSlot?: React.ReactNode } = {}) {
  const $t = useCmsText();
  const reduce = useSafeReducedMotion();
  const samples = useCmsData("GoogleAdsCaseStudy__SAMPLE_STORIES", SAMPLE_STORIES__cms);

  // slide 1 keeps the existing CMS text keys, so earlier edits in the admin still apply
  const first = {
    sample: "",
    eyebrow: rich($t("GoogleAdsCaseStudy__t9", "Interior Design Studio")),
    title: rich($t("GoogleAdsCaseStudy__t10m", "Luxury Leads.<br>Lower Costs.")),
    desc: rich($t("GoogleAdsCaseStudy__t12", "We helped a luxury interior design studio generate high-quality leads while reducing cost per lead by 40%.")),
    industry: rich($t("GoogleAdsCaseStudy__t14", "Interior Design")),
    duration: rich($t("GoogleAdsCaseStudy__t16", "3 Months")),
    image: $t("GoogleAdsCaseStudy__t6", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80"),
    imageAlt: $t("GoogleAdsCaseStudy__t7", "Interior"),
    stat1: html($t("GoogleAdsCaseStudy__t18", "+186%")),
    stat1Label: rich($t("GoogleAdsCaseStudy__t19", "Qualified Leads")),
    stat1Note: rich($t("GoogleAdsCaseStudy__t20", "vs previous 3 months")),
    stat2: "-40%",
    stat2Label: rich($t("GoogleAdsCaseStudy__t21", "Cost Per Lead")),
    stat2Note: rich($t("GoogleAdsCaseStudy__t22", "vs previous 3 months")),
    stat3: html($t("GoogleAdsCaseStudy__t23", "6.2x")),
    stat3Label: rich($t("GoogleAdsCaseStudy__t24", "ROAS Improved")),
    stat3Note: rich($t("GoogleAdsCaseStudy__t25", "vs previous 3 months")),
    peak: html($t("GoogleAdsCaseStudy__t28", "186")),
  };
  const stories = [
    first,
    ...samples.map((x) => ({ ...x, title: <>{x.title1}<br />{x.title2}</>, imageAlt: x.eyebrow, stat1Note: "example figure", stat2Note: "example figure", stat3Note: "example figure" })),
  ];
  const total = stories.length;

  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const inView = useInView(carouselRef, { amount: 0.4 });
  const touchX = useRef<number | null>(null);

  const current = Math.min(index, total - 1);
  const go = (to: number, dir: number) => setSlide([(to + total) % total, dir]);
  const prev = () => go(current - 1, -1);
  const next = () => go(current + 1, 1);

  // autoplay: only while on screen, and never while the visitor is reading or using it
  const playing = !reduce && inView && !hovered && !focused && total > 1;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setSlide([(current + 1) % total, 1]), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [playing, current, total]);

  const story = stories[current];
  const isSample = !!story.sample;

  // Cost Per Lead (grey) falls while Leads (teal) rises
  const { cost: costY, leads: leadsY } = CHARTS[current % CHARTS.length];
  const leadsPts: [number, number][] = leadsY.map((y, i) => [i * 12.5, y]);
  const costPts: [number, number][] = costY.map((y, i) => [i * 12.5, y]);
  const leadsSegments = buildSegments(leadsPts);
  const costSegments = buildSegments(costPts);
  // Straight-segment leads line, closed down to the bottom corners, for the gradient fill under it.
  const leadsAreaPath = `M${leadsPts[0][0]},${leadsPts[0][1]} ${leadsPts.slice(1).map(([x, y]) => `L${x},${y}`).join(" ")} L100,100 L0,100 Z`;

  return (
    <section className="py-8 sm:py-12 lg:py-14 bg-[#fafdfc] overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-10">
          <p className="text-caption text-[#00897b] font-bold tracking-widest uppercase mb-3">{rich($t("GoogleAdsCaseStudy__t1", "Real Results • Real Growth"))}</p>
          <h2 className="text-h2 font-bold text-[#132a43] mb-3 font-serif">{rich($t("GoogleAdsCaseStudy__t2m", "Stories of Growth.<br>Backed by <span class=\"text-[#00897b]\">Real Results.</span>"))}</h2>
          <p className="text-small text-slate-500 max-w-xl mx-auto">
            {rich($t("GoogleAdsCaseStudy__t5", "We help businesses turn ad spend into measurable growth through smart Google Ads strategies."))}</p>
        </div>

        {/* Carousel Area */}
        <div
          ref={carouselRef}
          className="relative max-w-6xl mx-auto mb-7"
          role="region"
          aria-roledescription="carousel"
          aria-label="Case studies"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
          }}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
          }}
        >
          
          {/* Navigation Arrows */}
          <button type="button" onClick={prev} aria-label="Previous case study" className="max-lg:hidden absolute -left-3 xl:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center z-30 cursor-pointer text-[#004e48] transition-all hover:scale-110 hover:bg-[#e0f2f1] active:scale-95">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          
          <button type="button" onClick={next} aria-label="Next case study" className="max-lg:hidden absolute -right-3 xl:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#004e48] rounded-full shadow-md flex items-center justify-center z-30 cursor-pointer text-white transition-all hover:scale-110 hover:bg-[#003d38] active:scale-95">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>

          {/* Main Card */}
          <div className="bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-50 overflow-hidden relative z-10 lg:min-h-[500px]" aria-live={playing ? "off" : "polite"}>
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial={reduce ? false : "enter"}
                animate="center"
                exit={reduce ? undefined : "exit"}
                className="flex flex-col lg:flex-row lg:min-h-[500px]"
                role="group"
                aria-roledescription="slide"
                aria-label={`${current + 1} of ${total}`}
              >
            
            {/* Left Panel - Info */}
            <div className="w-full lg:w-[35%] relative flex flex-col sm:max-lg:flex-row overflow-hidden bg-white">
              <div className="relative z-20 px-5 pt-6 pb-5 sm:px-6 lg:px-8 lg:pt-7 flex flex-col sm:max-lg:w-[60%] sm:max-lg:shrink-0 sm:max-lg:justify-center">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 border border-teal-100 text-[#00897b] text-[14px] font-bold tracking-wider uppercase mb-5 shadow-sm">
                    <span>★</span> {isSample ? "Sample Case Study" : html($t("GoogleAdsCaseStudy__t8", "Featured Case Study"))}</div>
                  
                  <div className="grid grid-cols-[auto_1fr] items-center gap-x-3.5 sm:flex sm:items-start sm:gap-6">
                    <div className="w-14 h-14 bg-[#004e48] rounded-[1.25rem] flex items-center justify-center text-white shadow-[0_8px_16px_rgba(0,78,72,0.2)] shrink-0">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19v-2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2M4 15V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M9 22h6"/></svg>
                    </div>
                    
                    <div className="max-sm:contents">
                      <p className="text-[#00897b] text-[14px] font-bold tracking-[0.15em] uppercase sm:mb-4 sm:mt-1">{story.eyebrow}</p>
                      
                      <h3 className="text-h4 font-bold text-[#132a43] mb-4 max-sm:col-span-2 max-sm:mt-4 max-sm:mb-2.5 font-serif relative z-30 tracking-tight">
                        {story.title}</h3>
                      
                      <p className="text-small text-slate-600 mb-5 sm:max-w-[300px] max-sm:col-span-2 relative z-30 font-medium">
                        {story.desc}</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 flex items-center gap-8 border-t border-slate-200/80">
                  <div>
                    <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span className="text-[14px] font-bold tracking-wider uppercase">{html($t("GoogleAdsCaseStudy__t13", "Industry"))}</span>
                    </div>
                    <p className="text-small font-semibold text-[#1a2b3c]">{story.industry}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      <span className="text-[14px] font-bold tracking-wider uppercase">{html($t("GoogleAdsCaseStudy__t15", "Duration"))}</span>
                    </div>
                    <p className="text-small font-semibold text-[#1a2b3c]">{story.duration}</p>
                  </div>
                </div>
              </div>

              {/* photo fills whatever height is left under the text */}
              <div className="relative min-h-[150px] flex-1 sm:max-lg:min-h-0">
                <div className="absolute inset-0 bg-gradient-to-b sm:max-lg:bg-gradient-to-r from-white via-white/20 to-transparent z-10"></div>
                <img src={story.image} alt={story.imageAlt} className={`absolute inset-0 w-full h-full object-cover ${isSample ? "object-[50%_38%]" : "object-bottom"}`} />
              </div>
            </div>

            {/* Middle Panel - Results & Chart */}
            <div className="w-full lg:w-[40%] bg-white p-6 lg:p-8 border-t lg:border-t-0 lg:border-l border-slate-100 flex flex-col justify-between relative z-20">
              <div>
                <p className="text-caption flex items-center gap-2 text-[#132a43] font-bold tracking-widest uppercase mb-5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00897b" strokeWidth="3"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                  {rich($t("GoogleAdsCaseStudy__t17", "The Results"))}</p>
                
                <div className="grid grid-cols-1 gap-2.5 mb-5 sm:grid-cols-3 sm:gap-4 sm:mb-7">
                  <div className="flex items-center gap-3 rounded-2xl bg-[#f4f9f8] px-3 py-3 text-left sm:flex-col sm:gap-0 sm:px-1.5 sm:py-3.5 sm:text-center lg:block lg:rounded-none lg:bg-transparent lg:p-0 lg:text-left">
                    <div className="w-10 h-10 shrink-0 sm:mb-2 bg-[#e0f2f1] rounded-2xl flex items-center justify-center text-[#00897b] lg:w-12 lg:h-12 lg:mb-4">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    </div>
                    <div className="max-sm:grid max-sm:flex-1 max-sm:grid-cols-[1fr_auto] max-sm:items-center max-sm:gap-x-3">
                      <h4 className="max-sm:col-start-2 max-sm:row-start-1 max-sm:row-span-2 max-sm:!mb-0 text-h4 font-bold text-[#00897b] mb-1">{story.stat1}</h4>
                      <p className="max-sm:col-start-1 max-sm:row-start-1 text-caption font-bold text-[#132a43] mb-1">{story.stat1Label}</p>
                      <p className="max-sm:col-start-1 max-sm:row-start-2 text-[14px] text-slate-400">{story.stat1Note}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-[#f4f9f8] px-3 py-3 text-left sm:flex-col sm:gap-0 sm:px-1.5 sm:py-3.5 sm:text-center lg:block lg:rounded-none lg:bg-transparent lg:p-0 lg:text-left">
                    <div className="w-10 h-10 shrink-0 sm:mb-2 bg-white lg:bg-slate-50 rounded-2xl flex items-center justify-center text-slate-500 lg:w-12 lg:h-12 lg:mb-4 border border-slate-100">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
                    </div>
                    <div className="max-sm:grid max-sm:flex-1 max-sm:grid-cols-[1fr_auto] max-sm:items-center max-sm:gap-x-3">
                      <h4 className="max-sm:col-start-2 max-sm:row-start-1 max-sm:row-span-2 max-sm:!mb-0 text-h4 font-bold text-[#132a43] mb-1">{story.stat2}</h4>
                      <p className="max-sm:col-start-1 max-sm:row-start-1 text-caption font-bold text-[#132a43] mb-1">{story.stat2Label}</p>
                      <p className="max-sm:col-start-1 max-sm:row-start-2 text-[14px] text-slate-400">{story.stat2Note}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-[#f4f9f8] px-3 py-3 text-left sm:flex-col sm:gap-0 sm:px-1.5 sm:py-3.5 sm:text-center lg:block lg:rounded-none lg:bg-transparent lg:p-0 lg:text-left">
                    <div className="w-10 h-10 shrink-0 sm:mb-2 bg-white lg:bg-slate-50 rounded-2xl flex items-center justify-center text-[#00897b] lg:w-12 lg:h-12 lg:mb-4 border border-slate-100">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/></svg>
                    </div>
                    <div className="max-sm:grid max-sm:flex-1 max-sm:grid-cols-[1fr_auto] max-sm:items-center max-sm:gap-x-3">
                      <h4 className="max-sm:col-start-2 max-sm:row-start-1 max-sm:row-span-2 max-sm:!mb-0 text-h4 font-bold text-[#00897b] mb-1">{story.stat3}</h4>
                      <p className="max-sm:col-start-1 max-sm:row-start-1 text-caption font-bold text-[#132a43] mb-1">{story.stat3Label}</p>
                      <p className="max-sm:col-start-1 max-sm:row-start-2 text-[14px] text-slate-400">{story.stat3Note}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Animated Chart */}
              <div className="relative pt-4">
                <div className="flex items-center gap-6 mb-5 text-[14px] font-bold uppercase tracking-wider text-slate-500">
                  <div className="flex items-center gap-2"><span className="w-4 h-1 bg-[#00897b] rounded-full"></span> {html($t("GoogleAdsCaseStudy__t26", "Leads"))}</div>
                  <div className="flex items-center gap-2"><span className="w-4 h-1 bg-[#a3b1c6] rounded-full"></span> {html($t("GoogleAdsCaseStudy__t27", "Cost Per Lead"))}</div>
                </div>
                
                <div className="relative w-full h-[140px]">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between border-b border-slate-100 pb-6">
                    <div className="w-full h-px bg-slate-100/60"></div>
                    <div className="w-full h-px bg-slate-100/60"></div>
                    <div className="w-full h-px bg-slate-100/60"></div>
                  </div>
                  
                  {/* SVG Container for Lines and Fill */}
                  <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                    
                    <defs>
                      {/* Gradient Fill for Leads */}
                      <linearGradient id="gradientFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00897b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#00897b" stopOpacity="0" />
                      </linearGradient>

                      {/* ClipPath Wipe Animation */}
                      <clipPath id="wipeClip">
                        <motion.rect
                          x="0" y="-10" height="120"
                          initial={{ width: 0 }}
                          whileInView={{ width: 100 }}
                          transition={{ duration: 1.6, ease: "linear" }}
                          viewport={{once: true}}
                        />
                      </clipPath>
                    </defs>

                    {/* Group masked by the animated ClipPath */}
                    <g clipPath="url(#wipeClip)">
                      {/* Background Gradient Area */}
                      <path
                        d={leadsAreaPath}
                        fill="url(#gradientFill)"
                      />

                      {/* Cost Per Lead Line */}
                      {costSegments.map((seg, i) => (
                        <path
                          key={`cost-seg-${i}`}
                          d={seg}
                          fill="none" stroke="#a3b1c6" strokeWidth="2.5" strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}

                      {/* Leads Line */}
                      {leadsSegments.map((seg, i) => (
                        <path
                          key={`leads-seg-${i}`}
                          d={seg}
                          fill="none" stroke="#00897b" strokeWidth="2.5" strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}
                    </g>
                  </svg>

                  {/* Cost Dots (HTML divs for perfect circles) - Animated pop */}
                  {costY.map((y, i) => (
                    <motion.div
                      key={`cost-${i}`}
                      className="absolute bg-white rounded-full z-10"
                      style={{
                        left: `${i * 12.5}%`,
                        top: `${y}%`,
                        width: '8px',
                        height: '8px',
                        transform: 'translate(-50%, -50%)',
                        border: '2px solid #a3b1c6'
                      }}
                      variants={drawDot} custom={i} initial="hidden" whileInView="visible" viewport={{once: true}}
                    />
                  ))}

                  {/* Leads Dots - Animated pop */}
                  {leadsY.map((y, i) => (
                    <motion.div
                      key={`lead-${i}`}
                      className={`absolute bg-white rounded-full z-20`}
                      style={{
                        left: `${i * 12.5}%`,
                        top: `${y}%`,
                        width: i === 8 ? '12px' : '8px',
                        height: i === 8 ? '12px' : '8px',
                        transform: 'translate(-50%, -50%)',
                        border: `${i === 8 ? '3px' : '2px'} solid #00897b`
                      }}
                      variants={drawDot} custom={i} initial="hidden" whileInView="visible" viewport={{once: true}}
                    />
                  ))}

                  {/* Tooltip (Animated entry) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.5 }} viewport={{once: true}}
                    className="absolute right-0 top-[-6px] lg:top-[-25px] -translate-y-full transform bg-white shadow-[0_5px_15px_rgba(0,0,0,0.1)] border border-slate-50 rounded-lg px-3 py-1.5 flex flex-col items-center z-30"
                  >
                    <span className="text-[#00897b] font-bold text-sm leading-tight">{story.peak}</span>
                    <span className="text-slate-400 text-[14px] font-bold uppercase tracking-wider">{html($t("GoogleAdsCaseStudy__t29", "Leads"))}</span>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45 border-b border-r border-slate-50"></div>
                  </motion.div>

                  {/* X Axis labels */}
                  <div className="absolute -bottom-3 sm:bottom-0 left-0 w-full flex justify-between text-[14px] text-slate-400 font-medium">{rich($t("GoogleAdsCaseStudy__t30m", "<span>Week 1</span><span>Week 4</span><span>Week 8</span><span>Week 12</span>"))}</div>
                </div>
              </div>
            </div>

            {/* Right Panel - Testimonial */}
            <div className="w-full lg:w-[25%] bg-[#fafdfc] p-6 lg:p-8 border-t lg:border-t-0 lg:border-l border-slate-100 flex flex-col justify-center relative z-20 max-lg:items-center max-lg:text-center">
              {isSample ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 text-center">
                  <p className="text-[14px] font-bold uppercase tracking-wider text-[#00897b]">Sample layout</p>
                  <p className="mt-2 text-small text-slate-500">
                    These figures are examples, not client results. An approved client story and quote will appear here.
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-[#004e48] text-5xl lg:text-6xl font-serif leading-none max-lg:h-7 lg:mb-4 opacity-80">“</div>
                  <p className="text-body text-[#132a43] mb-4 lg:mb-6 font-medium sm:max-lg:max-w-[32em]">
                    {rich($t("GoogleAdsCaseStudy__t34m", "\"ProManage delivered exactly what they promised. Our <span class=\"text-[#00897b]\">leads increased</span> and our <span class=\"text-[#00897b]\">cost finally went down.</span>\""))}
                  </p>
              
                  <div className="w-10 h-px bg-slate-200 mb-4 lg:mb-6"></div>
              
                  <div className="flex items-center gap-3 text-left">
                    <img src={$t("GoogleAdsCaseStudy__t38", "https://i.pravatar.cc/150?img=11")} alt={$t("GoogleAdsCaseStudy__t39", "Rohit Bansal")} className="w-10 h-10 rounded-full object-cover shadow-sm" />
                    <div>
                      <h5 className="text-sm font-bold text-[#132a43]">{html($t("GoogleAdsCaseStudy__t40", "Rohit Bansal"))}</h5>
                      <p className="text-caption text-slate-500">{rich($t("GoogleAdsCaseStudy__t41", "Founder"))}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
            
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <button type="button" onClick={prev} aria-label="Previous case study" className="lg:hidden mr-3 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#004e48] shadow-sm active:scale-95">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            {stories.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i, i > current ? 1 : -1)}
                aria-label={`Show case study ${i + 1}`}
                aria-current={i === current}
                className="group flex h-5 cursor-pointer items-center"
              >
                <span className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${i === current ? "w-8 bg-[#004e48]/25" : "w-2 bg-slate-200 group-hover:bg-slate-300"}`}>
                  {i === current && (
                    <motion.span
                      key={`${current}-${playing}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-[#004e48]"
                      initial={{ width: playing ? "0%" : "100%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: playing ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
                    />
                  )}
                </span>
              </button>
            ))}
            <button type="button" onClick={next} aria-label="Next case study" className="lg:hidden ml-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#004e48] text-white shadow-sm active:scale-95">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        {/* Client logos: the global "Trusted by" strip, edited once in the CMS for the whole site */}
        {trustedSlot && <div className="max-w-6xl mx-auto">{trustedSlot}</div>}

        {/* Bottom CTA Banner */}
        <div className="max-w-6xl mx-auto mt-5 bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] p-5 md:px-7 flex flex-col md:flex-row items-center justify-between gap-5">
          
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-[#f4f9f8] rounded-full flex items-center justify-center text-[#00897b] shrink-0 border border-teal-50">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><polyline points="2 12 12 2 22 12"/></svg>
            </div>
            <div>
              <h3 className="text-h6 font-bold text-[#132a43]">{rich($t("GoogleAdsCaseStudy__t52m", "Ready to see <span class=\"text-[#00897b]\">real results</span><br class=\"hidden sm:block\"> for your business?"))}</h3>
            </div>
          </div>
          
          <div className="hidden lg:block text-sm text-slate-500 font-medium">{rich($t("GoogleAdsCaseStudy__t55m", "Let's build a Google Ads strategy<br>that drives measurable growth."))}</div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto shrink-0">
            <Link href={$t("GoogleAdsCaseStudy__u2", "/testimonials")} className="w-full sm:w-auto px-6 py-3.5 bg-white text-[#1a2b3c] border border-slate-200 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
              {$t("GoogleAdsCaseStudy__t57", "View More Case Studies")}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link href={$t("GoogleAdsCaseStudy__u1", "/contact")} className="w-full sm:w-auto px-6 py-3.5 bg-[#004e48] text-white rounded-lg text-sm font-bold hover:bg-[#003d38] transition-colors shadow-lg flex items-center justify-center gap-2">
              {$t("GoogleAdsCaseStudy__t58", "Get Free Strategy")}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
          
        </div>

      </Container>
    </section>
  );
}
