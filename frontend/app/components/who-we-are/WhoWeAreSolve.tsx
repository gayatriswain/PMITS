"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { Allura, Barlow_Condensed } from "next/font/google";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { ArtIcon, CmsIcon } from "@/components/cms/CmsIcon";
import { ArrowRight, CodeXml, PenTool, Play, ShieldCheck, Target, TrendingUp } from "lucide-react";

const condensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const script = Allura({ subsets: ["latin"], weight: "400", display: "swap" });

const INK = "#071633";
const TEAL = "#0a8f94";
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];
const STEP_MS = 2600;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

/** "Reduce motion", applied only after hydration so server and client markup match. */
const subscribeNever = () => () => {};
function useSafeReducedMotion() {
  const prefers = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  return hydrated && !!prefers;
}

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const line = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-full w-full",
};

const TargetIcon = () => (
  <svg {...line} strokeWidth="1.8"><circle cx="11" cy="13" r="8.5" /><circle cx="11" cy="13" r="4.6" /><circle cx="11" cy="13" r="1.2" fill="currentColor" /><path d="m11 13 8-8M17.5 6.5V3l3-1v3.5H24" /></svg>
);
const PenIcon = () => (
  <svg {...line} strokeWidth="1.8"><path d="m12 19 7-7 3 3-7 7Z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18Z" /><path d="m2 2 7.6 7.6" /><circle cx="11" cy="11" r="2" /></svg>
);
const CodeIcon = () => (
  <svg {...line} strokeWidth="2.1"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4.5l-4 15" /></svg>
);
const GrowIcon = () => (
  <svg {...line} strokeWidth="1.9"><path d="M4 21v-4M9.5 21v-7M15 21v-5M20.500 21V11" strokeWidth="2.6" /><path d="m3 12 6-5 4 3 7-7M15.500 3H20v4.500" /></svg>
);
const ShieldIcon = () => (
  <svg {...line} strokeWidth="1.7"><path d="M12 3 19.5 6V11.5C19.5 16.8 16 20 12 21.5 8 20 4.5 16.8 4.5 11.5V6Z" /><path d="m8.7 12.2 2.2 2.1 4.4-4.8" /></svg>
);
const ArrowIcon = () => (
  <svg {...line} strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const STEPS__cms = [
  { Icon: Target, Art: TargetIcon, title: "Strategy", desc: ["Understand", "the business."] },
  { Icon: PenTool, Art: PenIcon, title: "Design", desc: ["Shape the", "experience."] },
  { Icon: CodeXml, Art: CodeIcon, title: "Build", desc: ["Bring the", "solution to life."] },
  { Icon: TrendingUp, Art: GrowIcon, title: "Grow", desc: ["Keep improving", "what comes next."] },
];

/* ------------------------------------------------------------------ */
/*  Geometry, in the pixel space of the design (1940 wide)             */
/* ------------------------------------------------------------------ */
const STAGE = { top: 245, w: 1940, h: 1205 };
const ART = { x: 662, y: 245, w: 1266, h: 1005 }; // public/who-we-are-solve-scene.webp
const CARD = { x: 1524, y: 849, w: 360, bottom: 1438 }; // sits exactly where the design places it
const STRIP = { x: 40, y: 1262, w: 1462, bottom: 1438 };

const u = (n: number) => `${(n / STAGE.w) * 100}cqw`;
const left = (x: number) => `${(x / STAGE.w) * 100}%`;
const top = (y: number) => `${((y - STAGE.top) / STAGE.h) * 100}%`;
const height = (h: number) => `${(h / STAGE.h) * 100}%`;

// front faces of the four blocks in the artwork, so the active step can light up its block
const BLOCK_FACES = [
  "1223,520 1531,405 1531,587 1223,668",
  "1221,673 1531,598 1531,784 1221,830",
  "1200,838 1515,798 1515,984 1200,986",
  "1157,993 1485,994 1485,1183 1157,1140",
];

/* ------------------------------------------------------------------ */
/*  Scene artwork with live highlights                                 */
/* ------------------------------------------------------------------ */
function SceneOverlay({ active, reduce, viewBox }: { active: number; reduce: boolean; viewBox: string }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" fill="none" aria-hidden>
      <defs>
        <radialGradient id="wwsGlow">
          <stop offset="0" stopColor="#5ff0ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>
      {BLOCK_FACES.map((points, i) => (
        <polygon
          key={points}
          points={points}
          fill="#22d3ee"
          stroke="#22d3ee"
          strokeWidth="3.500"
          strokeLinejoin="round"
          style={{
            fillOpacity: active === i ? 0.08 : 0,
            strokeOpacity: active === i ? 0.95 : 0,
            filter: "drop-shadow(0 0 10px rgba(34,211,238,0.9))",
            transition: "fill-opacity .5s ease, stroke-opacity .5s ease",
          }}
        />
      ))}
      {!reduce && (
        <>
          {/* breathing glow behind the </> mark */}
          <ellipse cx="995" cy="762" rx="150" ry="120" fill="url(#wwsGlow)" style={{ mixBlendMode: "screen" }}>
            <animate attributeName="opacity" values="0.15;0.75;0.15" dur="3.6s" repeatCount="indefinite" />
          </ellipse>
          {/* light running along the beam and the stair edge */}
          {[
            { path: "M885,1146 L1093,962", dur: "3.2s", begin: "0s" },
            { path: "M1006,1120 L1157,1141", dur: "2.4s", begin: "1.2s" },
          ].map((b) => (
            <circle key={b.path} r="7" fill="#e6fdff" style={{ filter: "drop-shadow(0 0 12px #22d3ee)" }}>
              <animateMotion path={b.path} dur={b.dur} begin={b.begin} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" dur={b.dur} begin={b.begin} repeatCount="indefinite" />
            </circle>
          ))}
          {/* sparks on the circuit lines */}
          {[
            [1142, 548],
            [752, 316],
            [1680, 575],
            [1105, 330],
          ].map(([cx, cy], i) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="#22d3ee" style={{ filter: "drop-shadow(0 0 8px #22d3ee)" }}>
              <animate attributeName="opacity" values="0.1;1;0.1" dur="2.8s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
              <animate attributeName="r" values="4;7;4" dur="2.8s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Left copy                                                          */
/* ------------------------------------------------------------------ */
/** `size(n)` turns a design pixel into a CSS size: stage-relative on desktop, rem-like when stacked. */
function Copy({ size, reduce }: { size: (n: number) => string; reduce: boolean }) {
  const $t = useCmsText();
  // the steps strip exists twice (desktop / stacked): scroll to whichever one is visible
  const showSteps = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!e.currentTarget.getAttribute("href")?.startsWith("#how-we-work")) return;
    const target = [...document.querySelectorAll<HTMLElement>("[data-how-we-work]")].find((el) => el.offsetParent !== null);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };
  return (
    <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <motion.p variants={fadeUp} className="flex items-center font-semibold uppercase" style={{ color: TEAL, fontSize: size(19), letterSpacing: "0.08em", gap: size(14) }}>
        <span className="h-px shrink-0" style={{ width: size(62), background: TEAL }} />
        {rich($t("WhoWeAreSolve__t10", "We don't just write code."))}
      </motion.p>

      <h2 className={`${condensed.className} uppercase`} style={{ fontSize: size(122), lineHeight: 0.86, marginTop: size(26), fontWeight: 800, letterSpacing: "-0.004em" }}>
        {[$t("WhoWeAreSolve__t11", "We Solve."), $t("WhoWeAreSolve__t12", "We Build.")].map((t) => (
          <motion.span key={t} variants={fadeUp} className="block whitespace-nowrap" style={{ color: INK, fontFamily: condensed.style.fontFamily }}>
            {t}
          </motion.span>
        ))}
        <motion.span variants={fadeUp} className="relative inline-block whitespace-nowrap">
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(95deg,#076d75 5%,#0b9ea3 45%,#1180bf 82%,#1760d6)", fontFamily: condensed.style.fontFamily }}>
            {html($t("WhoWeAreSolve__t13", "We Grow"))}
          </span>
          {/* the W's last stroke keeps climbing into an arrow */}
          <svg className="pointer-events-none absolute overflow-visible" style={{ right: "-0.59em", top: "-0.115em", width: "0.656em", height: "0.82em" }} viewBox="0 0 80 100" fill="none" aria-hidden>
            <motion.path d="M6 94 L62 20" stroke="#1668d4" strokeWidth="12" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.8, ease: EASE }} />
            <motion.path d="M44 24 L75 2 L76 40 Z" fill="#1668d4" initial={{ opacity: 0, scale: 0.3 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: 1.4 }} />
          </svg>
        </motion.span>
      </h2>

      <motion.div variants={fadeUp} className="relative inline-block -rotate-3" style={{ marginTop: size(14) }}>
        <p className={`${script.className} whitespace-nowrap leading-none`} style={{ color: INK, fontSize: size(94) }}>
          {rich($t("WhoWeAreSolve__t14", "With You."))}
        </p>
        <svg className="absolute overflow-visible" style={{ right: size(-8), bottom: size(0), width: size(150), height: size(16) }} viewBox="0 0 150 16" fill="none" preserveAspectRatio="none" aria-hidden>
          <motion.path d="M3 13 C45 5 100 3 147 4" stroke={TEAL} strokeWidth="2.6" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 1.2 }} />
        </svg>
      </motion.div>

      <motion.p variants={fadeUp} className="text-slate-700" style={{ fontSize: size(22.5), lineHeight: 1.72, marginTop: size(30), maxWidth: size(555) }}>
        {rich($t("WhoWeAreSolve__t15", "At ProManage IT Solutions, we blend strategy, creativity and technology to build digital solutions that drive measurable impact and meaningful growth."))}
      </motion.p>

      <motion.div variants={fadeUp} className="flex flex-wrap items-center" style={{ marginTop: size(42), gap: size(40) }}>
        <Link
          href={$t("WhoWeAreSolve__t16", "/contact")}
          className="group relative inline-flex items-center justify-between overflow-hidden font-semibold text-white transition hover:-translate-y-0.5"
          style={{
            background: "linear-gradient(100deg,#0a7f86 0%,#0a6d86 45%,#0a2e68 100%)",
            boxShadow: `0 ${size(22)} ${size(34)} ${size(-14)} rgba(10,90,150,0.65)`,
            borderRadius: size(12),
            fontSize: size(20),
            height: size(76),
            minWidth: size(290),
            paddingLeft: size(32),
            paddingRight: size(14),
            gap: size(22),
          }}
        >
          <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative whitespace-nowrap">{html($t("WhoWeAreSolve__t17", "Start a Conversation"))}</span>
          <span className="relative flex shrink-0 items-center justify-center rounded-full bg-white text-[#0a4f73] transition-transform group-hover:translate-x-1" style={{ width: size(42), height: size(42) }}>
            <span style={{ width: size(22), height: size(22) }}><CmsIcon k="WhoWeAreSolve__i1" icon={ArrowRight} className="h-full w-full"><ArrowIcon /></CmsIcon></span>
          </span>
        </Link>
        <Link href={$t("WhoWeAreSolve__t18", "#how-we-work")} onClick={showSteps} className="group inline-flex items-center" style={{ gap: size(18) }}>
          <span className="relative flex shrink-0 items-center justify-center rounded-full border bg-white/70 transition-transform group-hover:scale-110" style={{ width: size(66), height: size(66), borderColor: "#7fb5c4" }}>
            {!reduce && <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-teal-500/40" style={{ animationDuration: "2.4s" }} />}
            <CmsIcon k="WhoWeAreSolve__i2" icon={Play} style={{ width: size(24), height: size(24), marginLeft: size(4) }} color={INK} fill={INK}>
              <svg viewBox="0 0 24 24" style={{ width: size(24), height: size(24), marginLeft: size(4) }} fill={INK} aria-hidden>
                <path d="M7 4.500v15a1 1 0 0 0 1.500.86l12-7.500a1 1 0 0 0 0-1.72l-12-7.500A1 1 0 0 0 7 4.500Z" />
              </svg>
            </CmsIcon>
          </span>
          <span className="whitespace-nowrap font-semibold" style={{ color: INK, fontSize: size(20) }}>{html($t("WhoWeAreSolve__t19", "See How We Work"))}</span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Promise card                                                       */
/* ------------------------------------------------------------------ */
function PromiseCard({ size, className = "", style }: { size: (n: number) => string; className?: string; style?: React.CSSProperties }) {
  const $t = useCmsText();
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
      className={`relative flex flex-col overflow-hidden text-white ${className}`}
      style={{
        background: "linear-gradient(170deg,#0b2148 0%,#06142f 55%,#050f26 100%)",
        borderRadius: size(18),
        padding: `${size(40)} ${size(34)}`,
        boxShadow: `0 ${size(34)} ${size(54)} ${size(-26)} rgba(5,18,45,0.85)`,
        ...style,
      }}
    >
      <span aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-2xl" />
      <p className="flex items-center font-semibold uppercase text-[#3fe0dc]" style={{ fontSize: size(17), letterSpacing: "0.06em", gap: size(14) }}>
        <span className="shrink-0" style={{ width: size(34), height: size(34) }}><CmsIcon k="WhoWeAreSolve__i3" icon={ShieldCheck} className="h-full w-full"><ShieldIcon /></CmsIcon></span>
        {rich($t("WhoWeAreSolve__t4", "Our Promise"))}
      </p>
      <span className="block bg-[#3fe0dc]" style={{ width: size(48), height: size(3), marginTop: size(22) }} />
      <h3 className="font-bold uppercase" style={{ fontSize: size(26), lineHeight: 1.34, marginTop: size(22) }}>
        {rich($t("WhoWeAreSolve__t5m", "We don't just<br>deliver projects."))}
      </h3>
      <p className="font-bold uppercase text-[#3fe0dc]" style={{ fontSize: size(25), lineHeight: 1.38, marginTop: size(18) }}>
        {rich($t("WhoWeAreSolve__t7m", "We build what<br>makes it possible."))}
      </p>
      <span className="block bg-[#3fe0dc]" style={{ width: size(48), height: size(3), marginTop: size(26) }} />
      <p className="text-slate-300" style={{ fontSize: size(18), lineHeight: 1.68, marginTop: size(24) }}>
        {rich($t("WhoWeAreSolve__t9", "Every line of code, every design decision and every strategy we craft is aimed at one thing — helping your business move forward, faster."))}
      </p>
      <div className="mt-auto flex" style={{ gap: size(18), paddingTop: size(20) }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.span
            key={i}
            className="rounded-full bg-[#3fe0dc]"
            style={{ width: size(7), height: size(7) }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.22 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Steps strip                                                        */
/* ------------------------------------------------------------------ */
function Hexagon({ children, active, size }: { children: React.ReactNode; active: boolean; size: (n: number) => string }) {
  return (
    <span className="relative flex shrink-0 items-center justify-center transition-transform duration-500" style={{ width: size(96), height: size(106), transform: active ? "translateY(-4px) scale(1.06)" : "none", filter: `drop-shadow(0 ${size(10)} ${size(14)} ${active ? "rgba(10,143,148,0.4)" : "rgba(20,50,90,0.18)"})` }}>
      <span className="absolute inset-0 transition-colors duration-500" style={{ clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)", background: active ? "linear-gradient(150deg,#ffffff,#dcf5f5)" : "linear-gradient(150deg,#ffffff,#eef3f8)" }} />
      <span className="relative transition-colors duration-500" style={{ width: size(52), height: size(52), color: active ? TEAL : INK }}>{children}</span>
    </span>
  );
}

function StepsStrip({ active, onPick, onHold, size, desktop }: { active: number; onPick: (i: number) => void; onHold: (h: boolean) => void; size: (n: number) => string; desktop: boolean }) {
  const STEPS = useCmsData("WhoWeAreSolve__STEPS", STEPS__cms);
  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden border border-white bg-white/92 shadow-[0_26px_50px_-30px_rgba(10,35,70,0.45)] backdrop-blur-md"
      style={{ borderRadius: size(18) }}
      onMouseLeave={() => onHold(false)}
    >
      <ol className={`grid flex-1 ${desktop ? "grid-cols-4" : "grid-cols-1 sm:grid-cols-2"}`}>
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative flex">
            <button
              type="button"
              onMouseEnter={() => {
                onHold(true);
                onPick(i);
              }}
              onFocus={() => onPick(i)}
              onClick={() => onPick(i)}
              aria-current={active === i}
              className="flex w-full cursor-pointer items-center text-left"
              style={{ gap: size(24), padding: `${size(desktop ? 8 : 18)} ${size(14)} ${size(desktop ? 8 : 18)} ${size(34)}` }}
            >
              <Hexagon active={active === i} size={size}>
                <ArtIcon icon={s.Icon} art={<s.Art />} className="h-full w-full" />
              </Hexagon>
              <span className="min-w-0">
                <span className="block font-extrabold leading-none" style={{ color: active === i ? TEAL : "#12568a", fontSize: size(34) }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="block font-bold uppercase leading-tight" style={{ color: INK, fontSize: size(20), marginTop: size(8) }}>{s.title}</span>
                <span className="block text-slate-600" style={{ fontSize: size(17), lineHeight: 1.45, marginTop: size(6) }}>
                  <span className="block">{s.desc[0]}</span>
                  <span className="block">{s.desc[1]}</span>
                </span>
              </span>
            </button>
            {desktop && i < STEPS.length - 1 && (
              <span aria-hidden className="absolute top-1/2 z-10 flex -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full text-white transition-colors duration-500" style={{ right: 0, width: size(30), height: size(30), background: active > i ? TEAL : INK }}>
                <span style={{ width: size(16), height: size(16) }}><CmsIcon k="WhoWeAreSolve__i4" icon={ArrowRight} className="h-full w-full"><ArrowIcon /></CmsIcon></span>
              </span>
            )}
          </li>
        ))}
      </ol>
      {/* progress line: the bright segment follows the active step */}
      <div className="relative rounded-full bg-[#0b2a55]" style={{ height: size(4), margin: `0 ${size(26)} ${size(10)}` }}>
        <motion.span className="absolute inset-y-0 w-[14%] rounded-full" style={{ background: "linear-gradient(90deg,#0a8f94,#2ce0e4)" }} animate={{ left: `${active * 25 + 5.5}%` }} transition={{ duration: 0.7, ease: EASE }} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function WhoWeAreSolve() {
  const $t = useCmsText();
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (reduce || held || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % 4), STEP_MS);
    return () => clearTimeout(t);
  }, [active, reduce, held, inView]);

  const scene = $t("WhoWeAreSolve__t20", "/who-we-are-solve-scene.webp");
  const sceneAlt = $t("WhoWeAreSolve__t21", "ProManage IT Solutions: four stacked steps, Strategy, Design, Build and Grow, beside a dark code wall");
  // stacked layout: design pixels scaled down; the headline also follows the screen width
  const stacked = (n: number) => (n === 122 ? "clamp(52px, 15vw, 92px)" : `${Math.round(n * 0.72 * 10) / 10}px`);
  const stackedStrip = (n: number) => `${Math.round(n * 0.8 * 10) / 10}px`;

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-[#f4f8fb] py-8 xl:py-3">
      <Container className="relative">
        {/* ---------------------------- desktop: the designed composition ---------------------------- */}
        <div
          className="relative mx-auto hidden w-full xl:block [container-type:inline-size]"
          // never wider than what keeps the whole composition within one screen height
          style={{ aspectRatio: `${STAGE.w} / ${STAGE.h}`, maxWidth: `max(1180px, calc((100svh - 140px) * ${(STAGE.w / STAGE.h).toFixed(3)}))` }}
        >
          {/* 3D scene */}
          <motion.div
            className="absolute"
            style={{ left: left(ART.x), top: top(ART.y), width: left(ART.w), height: height(ART.h) }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div className="relative h-full w-full [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_95%,transparent),linear-gradient(to_bottom,transparent,#000_7%,#000_94%,transparent)]">
              <Image src={scene} alt={sceneAlt} fill sizes="(min-width: 1440px) 940px, 66vw" className="select-none" />
            </div>
            <SceneOverlay active={active} reduce={reduce} viewBox={`${ART.x} ${ART.y} ${ART.w} ${ART.h}`} />
          </motion.div>

          {/* copy */}
          <div className="absolute z-10" style={{ left: left(40), top: top(455), width: left(640) }}>
            <Copy size={u} reduce={reduce} />
          </div>

          {/* steps */}
          <motion.div
            id="how-we-work"
            data-how-we-work
            className="absolute z-20 scroll-mt-40"
            style={{ left: left(STRIP.x), top: top(STRIP.y), width: left(STRIP.w), height: height(STRIP.bottom - STRIP.y) }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          >
            <StepsStrip active={active} onPick={setActive} onHold={setHeld} size={u} desktop />
          </motion.div>

          {/* promise card, beside the blocks so it never covers their text */}
          <div className="absolute z-30" style={{ left: left(CARD.x), top: top(CARD.y), width: left(CARD.w), height: height(CARD.bottom - CARD.y) }}>
            <PromiseCard size={u} className="h-full" />
          </div>
        </div>

        {/* ---------------------------- tablet / mobile: stacked ---------------------------- */}
        <div className="xl:hidden">
          <Copy size={stacked} reduce={reduce} />
          {/* the scene without its right edge, where the desktop card sits */}
          <div className="relative mx-auto mt-8 w-full max-w-[640px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_6%,#000_94%,transparent)]" style={{ aspectRatio: `866 / ${ART.h}` }}>
            <div className="absolute left-0 top-0 h-full" style={{ width: `${(ART.w / 866) * 100}%` }}>
              <Image src={scene} alt={sceneAlt} fill sizes="(min-width: 640px) 940px, 150vw" />
              <SceneOverlay active={active} reduce={reduce} viewBox={`${ART.x} ${ART.y} ${ART.w} ${ART.h}`} />
            </div>
          </div>
          <div data-how-we-work className="mt-6">
            <StepsStrip active={active} onPick={setActive} onHold={setHeld} size={stackedStrip} desktop={false} />
          </div>
          <PromiseCard size={(n) => `${Math.round(n * 0.78 * 10) / 10}px`} className="mx-auto mt-6 max-w-[460px]" />
        </div>
      </Container>
    </section>
  );
}
