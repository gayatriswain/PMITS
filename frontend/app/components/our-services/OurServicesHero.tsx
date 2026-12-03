"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useSyncExternalStore } from "react";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";

const NAVY = "#0f2340";
const TEAL = "#0d9488";
const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/** "Reduce motion", applied only after hydration so server and client markup match. */
const subscribeNever = () => () => {};
function useSafeReducedMotion() {
  const prefers = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  return hydrated && !!prefers;
}

/* ------------------------------------------------------------------ */
/* Icons (line style, teal)                                            */
/* ------------------------------------------------------------------ */

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const ICONS: Record<string, React.ReactNode> = {
  web: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
      <rect x="2.5" y="4" width="19" height="13" rx="2" />
      <path d="M8 21h8M12 17v4M9.5 8.5 7.5 10.5l2 2M14.5 8.5l2 2-2 2" />
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
      <path d="M12 2.5 18.5 9 12 21.5 5.5 9Z" />
      <path d="M12 2.5V12M12 12a1.6 1.6 0 1 0 0 .01M5.5 9h13" />
    </svg>
  ),
  marketing: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
      <path d="M3.5 10v4h3l7 4.5v-13L6.5 10Z" />
      <path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11M6.5 14l1 5.5h2.5L9 14" />
    </svg>
  ),
  ecommerce: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
      <path d="M2.5 3.5h2.8l2.4 11.2a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L21 7.5H6" />
      <circle cx="9.5" cy="20" r="1.2" />
      <circle cx="17.5" cy="20" r="1.2" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5" />
      <path d="M9.6 14.5 11 9.5h.4l1.4 5M10.1 13h2.2M14.6 9.5v5" />
    </svg>
  ),
  crm: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke}>
      <path d="M12 3 21 7.5 12 12 3 7.5Z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </svg>
  ),
};

const leftServices__cms = [
  { icon: "web", title: "Web & App<br>Development" },
  { icon: "design", title: "UI/UX<br>Design" },
  { icon: "marketing", title: "Digital<br>Marketing" },
];

const rightServices__cms = [
  { icon: "ecommerce", title: "eCommerce<br>Solutions" },
  { icon: "ai", title: "AI &amp;<br>Automation" },
  { icon: "crm", title: "CRM &amp;<br>Business Solutions" },
];

type Service = (typeof leftServices__cms)[number];

/* ------------------------------------------------------------------ */
/* Desktop diagram: everything is laid out on a 1100 x 340 stage        */
/* ------------------------------------------------------------------ */

const STAGE = { w: 1100, h: 340 };
const CHIP_W = 250;
const ROWS = [62, 170, 278]; // chip centres
const HUB = { x: 550, y: 160, w: 240, h: 209 }; // the icon image (1343 x 1171) shown 240 wide // centre and size of the 3D block
/** Where each line leaves the icon: close together on its glowing teal layer (offsets from HUB centre). */
const ENDS = [
  { dx: 92, dy: 8 },
  { dx: 94, dy: 25 },
  { dx: 94, dy: 42 },
];

/** Intro order (seconds): the icon appears, then lines grow out from behind it, then the cards. */
const LINE_START = 0.75;
const LINE_DURATION = 0.8;
const ROW_STAGGER = 0.12;
const lineDelay = (row: number) => LINE_START + row * ROW_STAGGER;
const cardDelay = (row: number) => lineDelay(row) + LINE_DURATION - 0.1;

/** Straight out of the icon, an S-bend in the middle, then straight to the dot beside the card. */
function linePath(side: "left" | "right", row: number) {
  const y = ROWS[row];
  const sy = HUB.y + ENDS[row].dy;
  const dir = side === "left" ? -1 : 1;
  const sx = HUB.x + dir * ENDS[row].dx;
  const ex = side === "left" ? CHIP_W + 14 : STAGE.w - CHIP_W - 14;
  const run = Math.abs(ex - sx);
  const a = sx + dir * run * 0.22; // end of the straight part at the icon
  const b = ex - dir * run * 0.28; // start of the straight part at the card
  const bend = (b - a) * 0.5;
  return `M${sx},${sy} L${a},${sy} C${a + bend},${sy} ${b - bend},${y} ${b},${y} L${ex},${y}`;
}

function ServiceChip({ service, delay, side }: { service: Service; delay: number; side: "left" | "right" }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -24 : 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className="h-full"
    >
      <div
        className="group flex h-full items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/95 px-4 shadow-[0_14px_30px_-18px_rgba(15,35,64,0.35)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_22px_40px_-20px_rgba(13,148,136,0.45)]"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#0f2340] transition-colors duration-300 group-hover:border-teal-200 group-hover:bg-teal-50 group-hover:text-[#0d9488]">
          {ICONS[service.icon] ?? ICONS.web}
        </span>
        <span className="text-[15px] font-bold leading-snug lg:max-xl:text-[13.5px]" style={{ color: NAVY }}>
          {rich(service.title)}
        </span>
      </div>
    </motion.div>
  );
}

/** The 3D code-bracket icon in the middle, floating over a pool of light. */
function Hub({ reduce, src, alt }: { reduce: boolean; src: string; alt: string }) {
  const loop = (duration: number) => ({ duration, repeat: Infinity, ease: "easeInOut" as const });
  return (
    <motion.div
      className="relative h-full w-full"
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {/* pool of light under the icon */}
      <motion.span
        className="absolute left-[4%] right-[4%] top-[74%] h-[22%] rounded-[50%] blur-xl"
        style={{ background: "radial-gradient(closest-side, rgba(20,184,166,0.7), rgba(94,234,212,0.35) 60%, transparent)" }}
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55], scaleX: [0.94, 1.05, 0.94] }}
        transition={loop(3.2)}
      />
      <motion.div className="absolute inset-0" animate={reduce ? undefined : { y: [0, -5, 0] }} transition={loop(4)}>
        <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 240px, 180px" className="select-none object-contain" draggable={false} />
      </motion.div>
    </motion.div>
  );
}

function Connectors() {
  const paths = (["left", "right"] as const).flatMap((side) => ROWS.map((_, row) => ({ side, row, d: linePath(side, row) })));
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} fill="none" aria-hidden>
      <defs>
        <linearGradient id="os-line-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="1" stopColor="#99f6e4" />
        </linearGradient>
        <linearGradient id="os-line-r" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="1" stopColor="#99f6e4" />
        </linearGradient>
        <filter id="os-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {paths.map(({ side, row, d }) => (
        <g key={`${side}-${row}`}>
          {/* soft halo */}
          <motion.path d={d} stroke="#99f6e4" strokeWidth="8" strokeLinecap="round" filter="url(#os-glow)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.35 }} transition={{ duration: LINE_DURATION, delay: lineDelay(row), ease: "easeOut" }} />
          {/* line */}
          <motion.path d={d} stroke={`url(#os-line-${side === "left" ? "l" : "r"})`} strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: LINE_DURATION, delay: lineDelay(row), ease: "easeOut" }} />
          {/* glowing dot where the line reaches the block */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: lineDelay(row) }}>
            <circle cx={side === "left" ? HUB.x - ENDS[row].dx : HUB.x + ENDS[row].dx} cy={HUB.y + ENDS[row].dy} r="7" fill="#5eead4" opacity="0.5" filter="url(#os-glow)" />
            <circle cx={side === "left" ? HUB.x - ENDS[row].dx : HUB.x + ENDS[row].dx} cy={HUB.y + ENDS[row].dy} r="3.5" fill="#14b8a6" />
          </motion.g>
          {/* connection dot at the chip */}
          <motion.circle
            cx={side === "left" ? CHIP_W + 14 : STAGE.w - CHIP_W - 14}
            cy={ROWS[row]}
            r="6"
            fill={TEAL}
            stroke="#ccfbf1"
            strokeWidth="3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: lineDelay(row) + LINE_DURATION - 0.05, type: "spring", stiffness: 320, damping: 18 }}
          />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export default function OurServicesHero() {
  const $t = useCmsText();
  const leftServices = useCmsData("OurServicesHero__leftServices", leftServices__cms);
  const rightServices = useCmsData("OurServicesHero__rightServices", rightServices__cms);
  const reduce = useSafeReducedMotion();
  const hubSrc = $t("OurServicesHero__t8", "/service/Glossy 3D Code Bracket Icon.webp");
  const hubAlt = $t("OurServicesHero__t9", "3D code icon");

  const chipStyle = (side: "left" | "right", row: number) => ({
    [side]: 0,
    top: `${((ROWS[row] - 38) / STAGE.h) * 100}%`,
    width: `${(CHIP_W / STAGE.w) * 100}%`,
    height: `${(76 / STAGE.h) * 100}%`,
  });

  return (
    <section className="relative overflow-hidden bg-white pt-8 pb-4 sm:pt-12 lg:pt-12">
      {/* soft corner light */}
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-teal-100/60 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-24 h-[420px] w-[420px] rounded-full bg-cyan-100/60 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[58%] h-[300px] w-[760px] -translate-x-1/2 rounded-full bg-teal-50 blur-[90px]" />

      <Container className="relative">
        {/* ---------------------------- copy ---------------------------- */}
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/70 px-3.5 py-1.5 text-xs font-bold" style={{ color: NAVY }}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke={TEAL} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
            </svg>
            {html($t("OurServicesHero__t1", "Our Services"))}
          </span>

          <h1 className="mt-5 text-[32px] font-extrabold leading-[1.12] tracking-tight sm:text-[44px] lg:text-[54px]" style={{ color: NAVY }}>
            {rich($t("OurServicesHero__t2m", "End-to-End Digital Solutions<br><span class=\"text-[#0d9488]\">for Modern Businesses</span>"))}
          </h1>

          <p className="text-body mx-auto mt-5 max-w-2xl text-slate-600">
            {rich($t("OurServicesHero__t3m", "From design and development to marketing and automation — we offer<br class=\"hidden md:block\"> a complete suite of services to build, grow and scale your business."))}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href={$t("OurServicesHero__t4", "/contact")}
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(13,148,136,0.8)] transition hover:-translate-y-0.5 hover:brightness-110"
              style={{ backgroundColor: TEAL }}
            >
              {html($t("OurServicesHero__t5", "Get a Free Consultation"))}
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
            <Link
              href={$t("OurServicesHero__t6", "/portfolio")}
              className="group inline-flex items-center gap-2.5 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold transition hover:border-teal-300 hover:bg-teal-50/60"
              style={{ color: NAVY }}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-400 transition-colors group-hover:border-teal-500 group-hover:text-[#0d9488]">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden>
                  <path d="M7 4.5v15l12-7.5Z" />
                </svg>
              </span>
              {html($t("OurServicesHero__t7", "Explore All Services"))}
            </Link>
          </div>
        </motion.div>

        {/* ---------------------------- desktop diagram ---------------------------- */}
        <div className="relative mx-auto mt-4 hidden w-full max-w-[1100px] lg:block" style={{ aspectRatio: `${STAGE.w} / ${STAGE.h}` }}>
          <Connectors />
          <div
            className="absolute"
            style={{ left: `${((HUB.x - HUB.w / 2) / STAGE.w) * 100}%`, top: `${((HUB.y - HUB.h / 2) / STAGE.h) * 100}%`, width: `${(HUB.w / STAGE.w) * 100}%`, height: `${(HUB.h / STAGE.h) * 100}%` }}
          >
            <Hub reduce={reduce} src={hubSrc} alt={hubAlt} />
          </div>
          {leftServices.slice(0, 3).map((s, i) => (
            <div key={`l-${i}`} className="absolute" style={chipStyle("left", i)}>
              <ServiceChip service={s} side="left" delay={cardDelay(i)} />
            </div>
          ))}
          {rightServices.slice(0, 3).map((s, i) => (
            <div key={`r-${i}`} className="absolute" style={chipStyle("right", i)}>
              <ServiceChip service={s} side="right" delay={cardDelay(i)} />
            </div>
          ))}
        </div>

        {/* ---------------------------- phones and tablets ---------------------------- */}
        <div className="mt-8 lg:hidden">
          <div className="mx-auto h-[157px] w-[180px]">
            <Hub reduce={reduce} src={hubSrc} alt={hubAlt} />
          </div>
          <div className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
            {[...leftServices, ...rightServices].map((s, i) => (
              <div key={i} className="h-[72px]">
                <ServiceChip service={s} side={i < leftServices.length ? "left" : "right"} delay={0.7 + i * 0.08} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
