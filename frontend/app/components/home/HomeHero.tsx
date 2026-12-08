"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  LayoutDashboard,
  Megaphone,
  PenTool,
  Search,
  ShoppingCart,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Container from "../shared/Container";
import { useFitScale } from "../shared/useFitScale";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon, cmsIcon } from "@/components/cms/CmsIcon";

/** "Reduce motion", applied only after hydration so server and client markup match. */
const subscribeNever = () => () => {};
function useSafeReducedMotion() {
  const prefers = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  return hydrated && !!prefers;
}

const NAVY = "#0f2340";
const GREEN = "#0b6b5e";
const EASE = [0.22, 1, 0.36, 1] as const;
const HERO_RISE_EASE = [0.16, 1, 0.3, 1] as const;
const DEFAULT_INDEX = 2; // AI & Automation centered on initial load (matches hero showcase)
const SCROLL_SEQUENCE = [2, 3, 4, 5, 6] as const;

/** Icon names the CMS may use for the ring cards. */
const ICONS: Record<string, LucideIcon> = { Code2: cmsIcon("HomeHero__i1", Code2), PenTool: cmsIcon("HomeHero__i2", PenTool), Sparkles: cmsIcon("HomeHero__i3", Sparkles), ShoppingCart: cmsIcon("HomeHero__i4", ShoppingCart), Megaphone: cmsIcon("HomeHero__i5", Megaphone), LayoutDashboard: cmsIcon("HomeHero__i6", LayoutDashboard), Search: cmsIcon("HomeHero__i7", Search) };

const ringServices__cms = [
  { icon: "Code2", title: "Web & App<br>Development", href: "/web-software/website-development" },
  { icon: "PenTool", title: "UI/UX<br>Design", href: "/design-innovation/ui-ux-design" },
  { icon: "Sparkles", title: "AI &amp;<br>Automation", href: "/design-innovation/custom-agentic-ai-solution" },
  { icon: "ShoppingCart", title: "eCommerce<br>Solutions", href: "/web-software/shopify-web-design" },
  { icon: "Megaphone", title: "Digital<br>Marketing", href: "/marketing-growth/digital-marketing" },
  { icon: "LayoutDashboard", title: "CRM &amp; Business<br>Solutions", href: "/web-software/custom-crm-solution" },
  { icon: "Search", title: "SEO &amp;<br>AI SEO", href: "/marketing-growth/ai-seo" },
];

type HeroSlideCopy = {
  badge: string;
  line1: string;
  line2Prefix: string;
  line2Em: string;
  description: string;
};

/** Dynamic upper copy synced cleanly to each active service on the podium. */
const SLIDE_COPY__cms: Record<number, HeroSlideCopy> = {
  0: {
    badge: "FULL-STACK WEB & MOBILE ENGINEERING",
    line1: "Custom Websites & Mobile Apps",
    line2Prefix: "Built For ",
    line2Em: "Scale & Speed",
    description:
      "From high-converting corporate platforms to iOS, Android, and custom web software — engineered with clean code for lasting business performance.",
  },
  1: {
    badge: "USER-CENTRIC DIGITAL PRODUCT DESIGN",
    line1: "Intuitive Digital Interfaces",
    line2Prefix: "That Customers ",
    line2Em: "Love to Use",
    description:
      "Research-backed UX architecture, interactive prototypes, and modern design systems crafted to turn visitors into engaged buyers.",
  },
  2: {
    badge: "TRUSTED IT PARTNER FOR GLOBAL BUSINESSES",
    line1: "Web, App & Digital Solutions",
    line2Prefix: "That Drive ",
    line2Em: "Business Growth",
    description:
      "We design, develop, and scale digital products — from websites and mobile apps to eCommerce, AI solutions, and digital marketing — that turn ideas into real business results.",
  },
  3: {
    badge: "HIGH-CONVERTING ONLINE STOREFRONTS",
    line1: "Scalable eCommerce Solutions",
    line2Prefix: "Designed To ",
    line2Em: "Convert More",
    description:
      "Custom Shopify, WooCommerce, Magento, and BigCommerce builds engineered for faster checkouts, higher order values, and seamless growth.",
  },
  4: {
    badge: "ROI-DRIVEN PERFORMANCE MARKETING",
    line1: "Data-Led Growth Campaigns",
    line2Prefix: "That Multiply ",
    line2Em: "Your Revenue",
    description:
      "Targeted Google Ads, social media strategy, and full-funnel conversion optimization built to bring qualified global traffic and measurable ROI.",
  },
  5: {
    badge: "TAILORED ENTERPRISE WORKFLOWS",
    line1: "Smart CRM & Business Systems",
    line2Prefix: "Built Around ",
    line2Em: "Your Sales Flow",
    description:
      "Custom CRM platforms, automated lead pipelines, and seamless integrations that eliminate manual bottlenecks and accelerate team output.",
  },
  6: {
    badge: "NEXT-GEN SEARCH & AI VISIBILITY",
    line1: "Rank Higher In Search",
    line2Prefix: "& Generative ",
    line2Em: "AI Answers",
    description:
      "Technical SEO, local visibility, and AI search optimization built so high-intent customers discover your business first across every platform.",
  },
};

const stats__cms = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Global Clients" },
  { value: "10+", label: "Industry Domains" },
];

/* ------------------------------------------------------------------ */
/* Futuristic Glass Podium + True 360° 3D Cylindrical Belt (12 Cards) */
/* ------------------------------------------------------------------ */

/** Stage matches Futuristic Glass Showcase Podium.png aspect ratio (2161 x 728 -> 1100 x 371). */
const STAGE = { w: 1100, h: 371 };
const BELT_SLOTS = 12; // 30° per slot -> full 360° circular ring orbit
const CYL_R = 496; // outer corner edges meet the glass ring ends (~44..1055)
const CYL_RY = 62;
const CYL_CY = 140;
const CARD = { w: 220, h: 100 };
const AUTOPLAY_MS = 3800;

/** Fades only the upper-center bowl behind the CTA buttons while preserving both curved side walls and back glass arcs. */
const TOP_BOWL_FADE =
  "radial-gradient(ellipse 52% 38% at 50% 4%, transparent 24%, rgba(0,0,0,0.4) 60%, #000 90%)";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Continuous 3D cylinder transform: gentle readable tilt on front outer cards (13° / 26° instead of 60°), exact 5px gaps, touching outer ring ends, and smooth 360° loop. */
function cylinderAt(slotIndex: number, phase: number, totalSlots: number) {
  let d = ((slotIndex - phase) % totalSlots + totalSlots) % totalSlots;
  if (d > totalSlots / 2) d -= totalSlots;

  const a = Math.abs(d);
  const dir = d < 0 ? -1 : 1;
  const rotDeg = d * (360 / totalSlots);
  const th = (rotDeg * Math.PI) / 180;
  const cos = Math.cos(th); // 1 at front center, 0 at ±90°, -1 at back center
  const sin = Math.sin(th);

  let absX = 0;
  let scale = 1.05;
  let absRot = 0;
  let absSlope = 0;

  if (a <= 1) {
    const t = a;
    absX = lerp(0, 222.3, t);
    scale = lerp(1.05, 0.95, t);
    absRot = lerp(0, 13, t);
    absSlope = lerp(0, 3.8, t);
  } else if (a <= 2) {
    const t = a - 1;
    absX = lerp(222.3, 417.1, t);
    scale = lerp(0.95, 0.89, t);
    absRot = lerp(13, 26, t);
    absSlope = lerp(3.8, 6.8, t);
  } else if (a <= 3) {
    const t = a - 2;
    absX = lerp(417.1, CYL_R, Math.sin((t * Math.PI) / 2));
    scale = lerp(0.89, 0.88, t);
    absRot = lerp(26, 90, t);
    absSlope = lerp(6.8, 7.2, t);
  } else {
    // Smooth back-half loop across 3..6 with readable mirrored angle so text is never backwards
    absX = CYL_R * Math.abs(sin);
    const persp = 6500;
    scale = (persp / (persp - CYL_R * cos)) * 0.95;
    const u = (a - 3) / Math.max(1, totalSlots / 2 - 3);
    absRot = lerp(90, 0, u);
    absSlope = (Math.atan((CYL_RY / CYL_R) * Math.abs(sin)) * 180) / Math.PI;
  }

  const x = STAGE.w / 2 + dir * absX - CARD.w / 2;
  const y = CYL_CY + CYL_RY * cos * (a > 2 ? 0.95 : 1) - CARD.h / 2;
  const rotateY = a <= 3 ? dir * absRot : -dir * absRot;
  const skewY = a <= 3 ? -dir * absSlope : dir * absSlope;

  // Front cards stay 100% solid (opacity 1); rear cards fade gracefully behind the upper copy (0.14..0.38)
  const uFade = Math.max(0, (cos + 1) / 1.25);
  const opacity = cos >= 0.25 ? 1 : 0.14 + 0.8 * Math.pow(uFade, 1.85);

  const zIndex = Math.round(50 + cos * 40);
  const isClickable = a <= 2.3;

  return { x, y, scale, rotateY, skewY, opacity, zIndex, isClickable };
}

type RingService = (typeof ringServices__cms)[number];
type BeltEntry = { service: RingService; serviceIndex: number; slotIndex: number };

function buildBelt(services: RingService[]): BeltEntry[] {
  const n = services.length;
  if (!n) return [];
  return Array.from({ length: BELT_SLOTS }, (_, slotIndex) => {
    let serviceIndex = slotIndex % n;
    // Prevent adjacent duplicate at wrap seam (slot 11 next to slot 0)
    if (slotIndex === BELT_SLOTS - 1 && serviceIndex === 0 && n > 1) {
      serviceIndex = 1;
    }
    return { service: services[serviceIndex], serviceIndex, slotIndex };
  });
}

function RingCard({
  entry,
  totalSlots,
  phase,
  isActive,
  onPick,
}: {
  entry: BeltEntry;
  totalSlots: number;
  phase: MotionValue<number>;
  isActive: boolean;
  onPick: () => void;
}) {
  const { service, slotIndex } = entry;
  const Icon = ICONS[service.icon] ?? Code2;

  const x = useTransform(phase, (p) => cylinderAt(slotIndex, p, totalSlots).x);
  const y = useTransform(phase, (p) => cylinderAt(slotIndex, p, totalSlots).y);
  const scale = useTransform(phase, (p) => cylinderAt(slotIndex, p, totalSlots).scale);
  const rotateY = useTransform(phase, (p) => cylinderAt(slotIndex, p, totalSlots).rotateY);
  const skewY = useTransform(phase, (p) => cylinderAt(slotIndex, p, totalSlots).skewY);
  const opacity = useTransform(phase, (p) => cylinderAt(slotIndex, p, totalSlots).opacity);
  const zIndex = useTransform(phase, (p) => cylinderAt(slotIndex, p, totalSlots).zIndex);
  const pointerEvents = useTransform(phase, (p) => (cylinderAt(slotIndex, p, totalSlots).isClickable ? "auto" : "none"));

  // Solid crisp card surface with generous padding & readable icon/label sizing on gentle-tilt outer cards
  const body = (
    <span
      className={`flex h-full w-full items-center rounded-[18px] transition-[background,box-shadow,color] duration-500 ${
        isActive
          ? "gap-3 px-4 bg-gradient-to-br from-[#0e7a68] via-[#075448] to-[#032e27] text-white shadow-[0_10px_34px_-4px_rgba(16,185,129,0.55),0_18px_36px_-10px_rgba(3,46,39,0.9),inset_0_1.5px_1px_rgba(255,255,255,0.5)] ring-1 ring-emerald-200/65"
          : "gap-2.5 px-3 bg-gradient-to-br from-[#ffffff] via-[#f9fefc] to-[#eef9f3] text-[#0f2340] shadow-[0_12px_26px_-14px_rgba(15,35,64,0.22),inset_0_1px_0_#ffffff] ring-1 ring-[#dff2e8] hover:to-[#e5f6ed]"
      }`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
          isActive
            ? "h-[50px] w-[50px] bg-white/14 text-white ring-1 ring-white/25"
            : "h-10 w-10 bg-[#eff9f4] text-[#0b6b5e] shadow-[0_2px_8px_-4px_rgba(11,107,94,0.2)] ring-1 ring-[#d3efe2]"
        }`}
      >
        <Icon className={isActive ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.75} />
      </span>
      <span className={`text-left font-bold leading-[1.2] tracking-tight ${isActive ? "text-[17.5px]" : "text-[14.5px]"}`}>
        {rich(service.title)}
      </span>
    </span>
  );

  return (
    <motion.div
      className="absolute left-0 top-0"
      style={{
        width: CARD.w,
        height: CARD.h,
        x,
        y,
        scale,
        rotateY,
        skewY,
        opacity,
        zIndex,
        pointerEvents,
      }}
    >
      {isActive ? (
        <Link href={service.href || "#"} className="block h-full w-full">
          {body}
        </Link>
      ) : (
        <button type="button" onClick={onPick} className="block h-full w-full cursor-pointer">
          {body}
        </button>
      )}
    </motion.div>
  );
}

function ServiceRing({
  belt,
  activeSlot,
  onSelect,
  onHoverChange,
}: {
  belt: BeltEntry[];
  activeSlot: number;
  onSelect: (slotIndex: number) => void;
  onHoverChange: (hovered: boolean) => void;
}) {
  const $t = useCmsText();
  const { ref, scale } = useFitScale(STAGE.w);
  const reduce = useSafeReducedMotion();
  const totalSlots = belt.length;

  // Unwrapped continuous phase so every step advances seamlessly around the 12-slot 3D circle in the same rotation direction
  const targetRef = useRef(activeSlot);
  const prevSlotRef = useRef(activeSlot);
  const phaseRaw = useMotionValue(activeSlot);
  const phase = useSpring(phaseRaw, reduce ? { duration: 0.01 } : { stiffness: 76, damping: 20, mass: 0.9 });

  useEffect(() => {
    const prev = prevSlotRef.current;
    if (prev !== activeSlot && totalSlots > 0) {
      const half = Math.floor(totalSlots / 2);
      const delta = (((activeSlot - prev) % totalSlots) + totalSlots + half) % totalSlots - half;
      targetRef.current += delta;
      phaseRaw.set(targetRef.current);
      prevSlotRef.current = activeSlot;
    }
  }, [activeSlot, totalSlots, phaseRaw]);

  return (
    <div
      ref={ref}
      className="pointer-events-none relative w-full"
      style={{ aspectRatio: `${STAGE.w} / ${STAGE.h}` }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: STAGE.w, height: STAGE.h, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
      >
        {/* Warm studio glow + emerald emerging halo inside the ring bowl */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[236px] h-[105px] w-[760px] -translate-x-1/2 rounded-[50%] blur-2xl"
          style={{ background: "radial-gradient(closest-side, rgba(255,229,165,0.88), rgba(255,243,210,0.48) 55%, transparent)" }}
          animate={reduce ? undefined : { opacity: [0.65, 0.95, 0.65] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        {!reduce && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[45px] h-[135px] w-[420px] -translate-x-1/2 rounded-[50%] blur-2xl"
            style={{ background: "radial-gradient(closest-side, rgba(16,185,129,0.22), rgba(167,243,208,0.12) 60%, transparent)" }}
            initial={{ opacity: 0.9, scale: 0.75 }}
            animate={{ opacity: 0.2, scale: 1.15 }}
            transition={{ duration: 2.0, ease: "easeOut" }}
          />
        )}

        {/* Futuristic Glass Showcase Podium base image */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ zIndex: 5, maskImage: TOP_BOWL_FADE, WebkitMaskImage: TOP_BOWL_FADE }}
        >
          <Image
            src={$t("HomeHero__t12", "/Futuristic Glass Showcase Podium.png")}
            alt=""
            width={2161}
            height={728}
            priority
            sizes="(min-width: 1100px) 1100px, 95vw"
            className="h-full w-full select-none object-contain"
          />
        </div>

        {/* Service cards mounted around the 3D cylindrical glass belt (no transformStyle on parent so zIndex keeps rear cards in front of Podium PNG bowl) */}
        <div
          className="relative h-full w-full"
          style={{ zIndex: 10, perspective: 6500, perspectiveOrigin: "50% 42%" }}
        >
          {belt.map((entry) => (
            <RingCard
              key={`belt-slot-${entry.slotIndex}`}
              entry={entry}
              totalSlots={totalSlots}
              phase={phase}
              isActive={entry.slotIndex === activeSlot}
              onPick={() => onSelect(entry.slotIndex)}
            />
          ))}

          {/* Soft studio fade veil behind center upper copy / CTAs while rear side cards remain visible */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[10px] h-[112px] w-[660px] -translate-x-1/2 rounded-[50%] blur-xl"
            style={{
              zIndex: 42,
              background: "radial-gradient(closest-side, rgba(255,255,255,0.68), rgba(248,253,251,0.34) 62%, transparent)",
            }}
          />

          {/* Subtle foreground curved glass rim highlights over side cards, behind active center card (z=90) */}
          <svg
            viewBox={`0 0 ${STAGE.w} ${STAGE.h}`}
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            style={{ zIndex: 82 }}
            fill="none"
            aria-hidden
          >
            <path d="M 38 88 A 512 60 0 0 0 1062 88" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
            <path d="M 38 92 A 512 60 0 0 0 1062 92" stroke="rgba(167,233,203,0.45)" strokeWidth="1.5" />
            <path d="M 38 200 A 512 60 0 0 0 1062 200" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Subtle luminous sweep along the front glass rim */}
        {!reduce && (
          <div className="pointer-events-none absolute inset-x-[6%] bottom-[27%] top-[36%] z-30 overflow-hidden rounded-[50%] opacity-35">
            <motion.div
              className="h-full w-32 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              initial={{ x: -160 }}
              animate={{ x: 1140 }}
              transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const AwsLogo = () => (
  <svg viewBox="0 0 60 36" className="h-5 w-auto" role="img" aria-label="AWS">
    <text x="4" y="20" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="19" fill="#232f3e">aws</text>
    <path d="M6 26c12 7 30 7 44 0" fill="none" stroke="#ff9900" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M45 23l6 2.5-3.5 5" fill="none" stroke="#ff9900" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GoogleG = () => (
  <svg viewBox="0 0 48 48" className="h-5 w-5" role="img" aria-label="Google">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

export default function HomeHero() {
  const SLIDE_COPY = useCmsData("HomeHero__SLIDE_COPY", SLIDE_COPY__cms);
  const $t = useCmsText();
  const services = useCmsData("HomeHero__ringServices", ringServices__cms);
  const stats = useCmsData("HomeHero__stats", stats__cms);
  const reduce = useSafeReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const belt = buildBelt(services);
  const totalSlots = belt.length;
  const safeDefault = DEFAULT_INDEX < totalSlots ? DEFAULT_INDEX : 0;

  const [activeSlot, setActiveSlot] = useState(safeDefault);
  const [paused, setPaused] = useState(false);
  const [scrollControlled, setScrollControlled] = useState(false);

  // Scroll-linked transitions across the sticky runway on desktop
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 120px", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (typeof window === "undefined" || window.innerWidth < 1024 || totalSlots < 2) return;
    if (latest <= 0.02) {
      if (scrollControlled) {
        setScrollControlled(false);
        setActiveSlot(safeDefault);
      }
      return;
    }
    setScrollControlled(true);
    const progress = Math.min(1, (latest - 0.02) / 0.98);
    const step = Math.min(SCROLL_SEQUENCE.length - 1, 1 + Math.floor(progress * (SCROLL_SEQUENCE.length - 1)));
    const nextSlot = SCROLL_SEQUENCE[step] % totalSlots;
    setActiveSlot((prev) => (prev === nextSlot ? prev : nextSlot));
  });

  // Gentle autoplay when sitting at top and not hovered or manually scrolling
  useEffect(() => {
    if (paused || scrollControlled || reduce || totalSlots < 2) return;
    const t = setInterval(() => setActiveSlot((s) => (s + 1) % totalSlots), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, scrollControlled, reduce, totalSlots]);

  const activeServiceIndex = belt[activeSlot]?.serviceIndex ?? 0;
  const currentSlide = SLIDE_COPY[activeServiceIndex % Object.keys(SLIDE_COPY).length] ?? SLIDE_COPY[2];
  const isDefaultSlide = activeServiceIndex === safeDefault;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-white lg:h-[190vh]"
    >
      <div className="relative overflow-hidden lg:sticky lg:top-[110px] lg:flex lg:min-h-[calc(100vh-110px)] lg:flex-col lg:justify-center">
        {/* Background studio image (/Hero-bg.webp) */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <Image
            src={$t("HomeHero__t13", "/Hero-bg.webp")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white/95" />
        </div>

        <Container className="relative z-10 pb-4 pt-8 sm:pb-5 sm:pt-9 lg:pb-4 lg:pt-8 xl:pb-5 xl:pt-10">
          {/* -------------------------- First-load entrance: emerges smoothly from INSIDE the ring (behind z-20 front rim -> rises to z-30) -------------------------- */}
          <motion.div
            className="relative mx-auto max-w-4xl text-center"
            initial={
              reduce
                ? false
                : { y: 170, scale: 0.78, opacity: 0, filter: "blur(6px)", zIndex: 5 }
            }
            animate={{ y: 0, scale: 1, opacity: 1, filter: "blur(0px)", zIndex: 30 }}
            transition={{
              y: { duration: 1.85, delay: 0.15, ease: EASE },
              scale: { duration: 1.85, delay: 0.15, ease: EASE },
              opacity: { duration: 1.1, delay: 0.18, ease: "easeOut" },
              filter: { duration: 1.45, delay: 0.2 },
              zIndex: { delay: 0.95 },
            }}
          >
            {/* Instant-swap copy on card change (zero delay) */}
            <div className="grid">
              <AnimatePresence initial={false}>
                <motion.div
                  key={`hero-copy-${activeServiceIndex}`}
                  className="col-start-1 row-start-1"
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  <div className="flex items-center justify-center gap-4">
                    <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-slate-300/80 sm:block" />
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/85 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] shadow-sm backdrop-blur-sm"
                      style={{ color: NAVY }}
                    >
                      <CmsIcon k="HomeHero__i8" icon={BadgeCheck} className="h-4 w-4 text-[#0b6b5e]" />
                      {isDefaultSlide ? html($t("HomeHero__t1", currentSlide.badge)) : currentSlide.badge}
                    </span>
                    <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-slate-300/80 sm:block" />
                  </div>

                  <div className="relative mx-auto w-fit">
                    <h1
                      className="mt-3.5 text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[42px] lg:text-[48px] xl:text-[54px]"
                      style={{ color: NAVY }}
                    >
                      {isDefaultSlide ? (
                        rich(
                          $t(
                            "HomeHero__t2m",
                            "Web, App &amp; Digital Solutions<br><span class=\"text-[#0b6b5e]\">That Drive <em>Business Growth</em></span>",
                          ),
                        )
                      ) : (
                        <>
                          {currentSlide.line1}
                          <br />
                          <span className="text-[#0b6b5e]">
                            {currentSlide.line2Prefix}
                            <em>{currentSlide.line2Em}</em>
                          </span>
                        </>
                      )}
                    </h1>

                    {/* Brush swoosh under emphasised phrase */}
                    <svg
                      viewBox="0 0 300 24"
                      className="pointer-events-none absolute -bottom-2.5 right-[1%] hidden w-[42%] sm:block"
                      fill="none"
                      aria-hidden
                    >
                      <motion.path
                        d="M4 18C80 6 190 2 296 10"
                        stroke="#0b6b5e"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: reduce ? 1 : 0.35 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    </svg>
                  </div>

                  <p className="mx-auto mt-3.5 max-w-2xl text-[14px] leading-relaxed text-slate-600 sm:text-[15.5px]">
                    {isDefaultSlide
                      ? rich(
                          $t(
                            "HomeHero__t3m",
                            "We design, develop, and scale digital products — from websites and mobile apps<br class=\"hidden md:block\"> to eCommerce, AI solutions, and digital marketing — that turn ideas into real business results.",
                          ),
                        )
                      : currentSlide.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Primary CTA buttons */}
            <div className="relative z-30 mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href={$t("HomeHero__t4", "/contact")}
                className="group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-[0_14px_26px_-14px_rgba(6,71,63,0.9)] transition hover:-translate-y-0.5 hover:brightness-110 sm:py-3"
                style={{ backgroundColor: GREEN }}
              >
                {html($t("HomeHero__t5", "Get a Free Consultation"))}
                <CmsIcon k="HomeHero__i9" icon={ArrowRight} className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={$t("HomeHero__t6", "/portfolio")}
                className="group inline-flex items-center gap-2.5 rounded-full border border-slate-300/90 bg-white/95 px-5 py-2.5 text-sm font-semibold shadow-xs transition hover:border-emerald-300 hover:bg-emerald-50/70 sm:py-3"
                style={{ color: NAVY }}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ backgroundColor: NAVY }}>
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden>
                    <path d="M7 4.5v15l12-7.5Z" />
                  </svg>
                </span>
                {html($t("HomeHero__t7", "See Our Work"))}
              </Link>
            </div>
          </motion.div>

          {/* -------------------------- Larger futuristic 360° glass showcase podium with balanced breathing room beneath CTAs -------------------------- */}
          <motion.div
            className="relative z-20 mx-auto -mt-10 hidden max-w-[1140px] sm:block sm:-mt-14 lg:-mt-[104px] xl:max-w-[1260px] xl:-mt-[118px] 2xl:max-w-[1340px] 2xl:-mt-[128px]"
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <ServiceRing
              belt={belt}
              activeSlot={activeSlot}
              onSelect={(slotIdx) => {
                setScrollControlled(false);
                setActiveSlot(slotIdx);
              }}
              onHoverChange={setPaused}
            />
          </motion.div>

          {/* Phones: clean responsive grid of the services */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:hidden">
            {services.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Code2;
              const isSelected = i === activeServiceIndex;
              return (
                <button
                  key={`${s.title}-${i}`}
                  type="button"
                  onClick={() => {
                    const foundSlot = belt.findIndex((b) => b.serviceIndex === i);
                    setActiveSlot(foundSlot >= 0 ? foundSlot : 0);
                  }}
                  className={`flex items-center gap-2.5 rounded-2xl px-3 py-3 text-left text-[13px] font-bold leading-tight ring-1 transition-all ${
                    isSelected
                      ? "bg-gradient-to-br from-[#0f7d6d] to-[#06473f] text-white ring-emerald-300/40 shadow-md"
                      : "bg-white/90 text-[#0f2340] ring-slate-200"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" strokeWidth={1.7} />
                  <span>{rich(s.title.replace(/<br\s*\/?>/gi, " "))}</span>
                </button>
              );
            })}
          </div>

          {/* -------------------------- proof strip -------------------------- */}
          <motion.div
            className="relative z-20 mx-auto mt-6 grid max-w-5xl grid-cols-2 items-center gap-y-5 sm:grid-cols-4 lg:mt-0 lg:flex lg:justify-between"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          >
            <div className="px-3 text-center lg:text-left">
              <p className="text-[20px] font-extrabold sm:text-[22px]" style={{ color: NAVY }}>
                {html($t("HomeHero__t8", "4.9/5"))} <span className="text-base tracking-tight text-amber-400">★★★★★</span>
              </p>
              <p className="text-xs text-slate-500">{rich($t("HomeHero__t9", "Based on 120+ client reviews"))}</p>
            </div>
            {stats.map((s, i) => (
              <div key={`${s.label}-${i}`} className="px-3 text-center lg:border-l lg:border-slate-200/90 lg:px-7">
                <p className="text-[20px] font-extrabold sm:text-[22px]" style={{ color: NAVY }}>
                  {s.value}
                </p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
            <div className="col-span-2 flex items-center justify-center sm:col-span-4 lg:border-l lg:border-slate-200/90 lg:pl-7">
              <div className="inline-flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-2 shadow-sm backdrop-blur-sm">
                <Image
                  src={$t("HomeHero__t10", "/clutch.webp")}
                  alt={$t("HomeHero__t11", "Clutch")}
                  width={779}
                  height={256}
                  className="h-4 w-auto"
                />
                <span className="h-4 w-px bg-slate-200" />
                <GoogleG />
                <span className="h-4 w-px bg-slate-200" />
                <AwsLogo />
              </div>
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
