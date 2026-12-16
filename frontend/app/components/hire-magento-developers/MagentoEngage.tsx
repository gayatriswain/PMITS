"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../shared/Container";
import { ArrowRight, DotGrid, Emblem, Eyebrow, Icon, IMG, Lines, ease, fadeUp, heading, type IconName } from "../shared/MagentoShared";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { ArrowRight as ArrowRightIcon, Check, CircleCheck, ClipboardCheck, Laptop, MessagesSquare, Rocket, Target, UsersRound, type LucideIcon } from "lucide-react";
import { CmsIcon } from "@/components/cms/CmsIcon";
import { html, rich } from "@/components/cms/rich";

type Model = { n: string; title: string; tag: string; items: string[]; icon: IconName; Icon: LucideIcon; featured?: boolean };
const models__cms: Model[] = [
  { n: "01", title: "Project-Based", tag: "For defined needs.", icon: "clipboard", Icon: ClipboardCheck, items: ["Clear scope & deliverables", "Fixed timeline & budget", "Ideal for short-term projects"] },
  { n: "02", title: "Dedicated Developer", tag: "For ongoing progress.", icon: "devLaptop", Icon: Laptop, featured: true, items: ["Work with one dedicated expert", "Flexible hours & priority support", "Best for continuous development"] },
  { n: "03", title: "Development Team", tag: "For big ambitions.", icon: "team", Icon: UsersRound, items: ["Multi-expert team on demand", "Scalable to match your growth", "Ideal for complex projects"] },
];

const helpSteps__cms: { text: string; icon: IconName; Icon: LucideIcon }[] = [
  { text: "Share your\nrequirements", icon: "chat", Icon: MessagesSquare },
  { text: "We recommend the\nbest engagement", icon: "target", Icon: Target },
  { text: "You focus on growth,\nwe handle the rest", icon: "rocket", Icon: Rocket },
];

/* The desktop row is drawn on a 1200 x 450 stage (taken from the design) and scales with it.
   Order: left card, tall centre card, right card. */
const SW = 1200, SH = 450;
const px = (v: number) => `${(v / SW) * 100}%`;
const py = (v: number) => `${(v / SH) * 100}%`;
const PLACES = [
  { pedestal: { left: 52, top: 134, width: 215 }, card: { left: 40, top: 225, width: 350 } },
  { pedestal: { left: 474, top: 51, width: 252 }, card: { left: 430, top: 81, width: 340 } },
  { pedestal: { left: 933, top: 134, width: 215 }, card: { left: 810, top: 225, width: 350 } },
];
const LINES = [
  "M92 298 C46 300 10 288 10 260 C10 228 72 206 160 183 C250 154 300 150 372 112 C430 80 480 40 560 34",
  "M1108 298 C1154 300 1190 288 1190 260 C1190 228 1128 206 1040 183 C950 154 900 150 828 112 C770 80 720 40 640 34",
];

/** A glossy icon bubble standing on a ringed, glowing disc. */
function Pedestal({ m, i }: { m: Model; i: number }) {
  const reduce = useReducedMotion();
  const id = useId();
  const orange = !!m.featured;
  const deep = orange ? "#f4651c" : "#0b8fa3";
  const light = orange ? "#ffc49b" : "#8fe3ea";
  return (
    <div className="relative aspect-[220/150] w-full">
      {/* the base: a thick round slab with a lit lower edge */}
      <svg viewBox="0 0 220 150" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}side`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={orange ? "#fbd5bb" : "#d5e0ea"} />
            <stop offset="0.35" stopColor={orange ? "#fff4ec" : "#fbfdfe"} />
            <stop offset="0.75" stopColor={orange ? "#ffe3d0" : "#e6eef4"} />
            <stop offset="1" stopColor={orange ? "#f4b48c" : "#bccbd9"} />
          </linearGradient>
          <linearGradient id={`${id}top`} x1="0" x2="0.4" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor={orange ? "#fff1e8" : "#eef4f8"} />
          </linearGradient>
          <linearGradient id={`${id}edge`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={deep} stopOpacity={orange ? 0.9 : 0} />
            <stop offset="0.55" stopColor={light} />
            <stop offset="1" stopColor={deep} stopOpacity={orange ? 0.9 : 0.15} />
          </linearGradient>
          <filter id={`${id}blur`} x="-50%" y="-100%" width="200%" height="300%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        {/* shadow on the floor */}
        <ellipse cx="110" cy="121" rx="100" ry="27" fill={orange ? "#f97316" : "#33526e"} opacity={orange ? 0.4 : 0.22} filter={`url(#${id}blur)`} />
        {/* side wall */}
        <path d="M4 92 v16 c0 19 47.500 34 106 34 s106 -15 106 -34 v-16z" fill={`url(#${id}side)`} />
        <path d="M6 108 c3 18 49 31 104 31 s101 -13 104 -31" fill="none" stroke={`url(#${id}edge)`} strokeWidth="4.500" strokeLinecap="round" />
        {/* top face */}
        <ellipse cx="110" cy="92" rx="106" ry="34" fill={`url(#${id}top)`} stroke={orange ? "#fb9a5c" : "#ffffff"} strokeWidth="2" />
        <ellipse cx="110" cy="92" rx="103" ry="32" fill="none" stroke={orange ? "#fff" : "#dbe6ee"} strokeWidth="1" />
        {orange && <ellipse cx="110" cy="94" rx="68" ry="21" fill="none" stroke="#fdba8c" strokeWidth="1.600" />}
        {orange && [[5, 96], [214, 99], [196, 116]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#f97316" />)}
        {/* where the bubble touches the base */}
        <ellipse cx="110" cy="97" rx="48" ry="13" fill={deep} opacity="0.75" filter={`url(#${id}blur)`} />
      </svg>
      <motion.span
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3.6 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute left-[27%] top-0 block aspect-square w-[46%] rounded-full px-[2px] pb-[6px] pt-[2px] ${
          orange
            ? "bg-[linear-gradient(180deg,#fff_0%,#ffe4d3_45%,#f4651c_100%)] shadow-[0_14px_18px_-10px_rgba(194,65,12,0.7)]"
            : "bg-[linear-gradient(180deg,#fff_0%,#dff6f8_45%,#0b8fa3_100%)] shadow-[0_14px_18px_-10px_rgba(8,90,105,0.7)]"
        }`}
      >
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_38%_30%,#ffffff_40%,#f4f7fa_70%,#e7edf3)] shadow-[inset_0_-6px_12px_rgba(148,163,184,0.18),inset_0_3px_6px_#fff]">
          <Icon name={m.icon} pick={m.Icon} className={`h-[54%] w-[54%] ${orange ? "text-[#7c2d12]" : "text-[#0b6e86]"}`} />
        </span>
        {i === 0 && (
          <span className="absolute bottom-[6%] right-0 flex aspect-square w-[30%] items-center justify-center rounded-full border-2 border-white bg-[#0b8fa3] text-white shadow-md">
            <CmsIcon k="MagentoEngage__i3" icon={Check} className="h-[55%] w-[55%]"><svg viewBox="0 0 24 24" className="h-[55%] w-[55%]" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden><path d="m5 12 5 5 9-10" /></svg></CmsIcon>
          </span>
        )}
      </motion.span>
    </div>
  );
}

function Tick({ orange }: { orange: boolean }) {
  return (
    <CmsIcon k="MagentoEngage__i2" icon={CircleCheck} className={`h-[1.2em] w-[1.2em] shrink-0 ${orange ? "text-orange-500" : "text-[#0d9488]"}`}><svg viewBox="0 0 20 20" className={`h-[1.2em] w-[1.2em] shrink-0 ${orange ? "text-orange-500" : "text-[#0d9488]"}`} aria-hidden>
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="m5.6 10.4 3 3 5.8-6.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg></CmsIcon>
  );
}

/** Title, tag line and ticked points. `fluid` sizes the text with the desktop stage. */
function ModelText({ m, fluid }: { m: Model; fluid: boolean }) {
  const orange = !!m.featured;
  return (
    <div className="text-center">
      <h3 className={`${heading.className} font-bold uppercase leading-tight tracking-wide text-[#0c1e3d] ${fluid ? "text-[length:max(14px,1.6cqw)]" : "text-[17px]"}`}>{m.title}</h3>
      <p className={`mt-[0.35em] font-semibold ${orange ? "text-orange-500" : "text-[#0d9488]"} ${fluid ? "text-[length:max(12px,1.25cqw)]" : "text-sm"}`}>{m.tag}</p>
      <ul className={`mx-auto w-fit space-y-[0.7em] text-left text-slate-700 ${fluid ? "mt-[1.4cqw] text-[length:max(11px,1.15cqw)]" : "mt-4 text-[16.5px]"}`}>
        {m.items.map((p) => (
          <li key={p} className="flex items-center gap-[0.7em]">
            <Tick orange={orange} />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PopularTag({ className = "" }: { className?: string }) {
  const $t = useCmsText();
  return (
    <span className={`absolute left-1/2 -translate-x-1/2 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-orange-500 to-orange-400 px-[2.2em] py-[0.65em] font-bold uppercase tracking-wide text-white shadow-[0_10px_22px_-6px_rgba(249,115,22,0.8)] ${className}`}>
      <span className="mag-anim pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.5)_50%,transparent_70%)] bg-[length:200%_100%]" style={{ animation: "magShine 2.8s linear infinite" }} />
      <span className="relative">{html($t("MagentoEngage__t1", "Most Popular"))}</span>
    </span>
  );
}

function PlanNumber({ n, className = "" }: { n: string; className?: string }) {
  return (
    <span className={`block text-center font-bold leading-none text-[#0d9488] ${className}`}>
      {n}
      <span className="mx-auto mt-[0.25em] block h-[2px] w-[1em] rounded bg-[#0d9488]/60" />
    </span>
  );
}

const cardTone = (orange: boolean, active: boolean) =>
  orange
    ? "border-orange-200 bg-gradient-to-b from-white via-white to-[#fff4ec] shadow-[0_34px_70px_-34px_rgba(249,115,22,0.6)]"
    : `border-white bg-white/90 ${active ? "shadow-[0_34px_70px_-30px_rgba(13,148,136,0.5)]" : "shadow-[0_30px_60px_-34px_rgba(12,30,61,0.4)]"}`;

/** Cards and their bases rise into place together. */
const rise = (i: number) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay: 0.15 + i * 0.15, ease },
});

function DesktopStage({ models, active, setActive }: { models: Model[]; active: number; setActive: (i: number) => void }) {
  const reduce = useReducedMotion();
  return (
    <div className="@container relative mx-auto mt-10 hidden aspect-[1200/450] w-full max-w-[1200px] lg:block">
      {models.map((m, i) => {
        const { card } = PLACES[i];
        const tall = i === 1;
        return (
          <motion.div key={m.n} className="pointer-events-none absolute inset-0" {...rise(i)}>
            {tall && (
              <span className="absolute left-1/2 top-[-1%] -translate-x-1/2 text-[length:max(22px,2.7cqw)] font-bold leading-none text-[#0d9488]">{m.n}</span>
            )}
            <div
              onMouseEnter={() => setActive(i)}
              className={`pointer-events-auto absolute border transition-shadow duration-500 ${cardTone(!!m.featured, active === i)} ${
                tall ? "min-h-[27cqw] rounded-b-[2.4cqw] rounded-t-[14cqw] px-[1.5cqw] pb-[3.4cqw] pt-[12.6cqw]" : "min-h-[17.1cqw] rounded-[2.2cqw] px-[1.5cqw] pb-[1.8cqw] pt-[4.9cqw]"
              }`}
              style={{ left: px(card.left), top: py(card.top), width: px(card.width) }}
            >
              {!tall && <PlanNumber n={m.n} className={`absolute top-[1.4cqw] text-[length:max(20px,2.5cqw)] ${i === 0 ? "right-[3.6cqw]" : "left-[3.6cqw]"}`} />}
              <ModelText m={m} fluid />
              {m.featured && <PopularTag className="-bottom-[1.3cqw] text-[length:max(10px,0.95cqw)]" />}
            </div>
          </motion.div>
        );
      })}

      {/* the line that links the three plans: drawn over the cards, so its two ends rest on the side ones */}
      <svg aria-hidden viewBox={`0 0 ${SW} ${SH}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
        {LINES.map((d) => (
          <g key={d}>
            <motion.path d={d} stroke="#5fb8bd" strokeWidth="1.8" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 }} />
            {!reduce && <path d={d} stroke="#2dd4bf" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="14 216" style={{ animation: "magFlow2 3.2s linear infinite" }} />}
          </g>
        ))}
        {[[92, 298], [1108, 298], [560, 34], [640, 34]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="6" fill="#0d9488" stroke="#fff" strokeWidth="2.5" />
        ))}
        {[[372, 112, -29], [828, 112, 29]].map(([x, y, turn]) => (
          <path key={x} d="M-12 -7 -5 0 -12 7 M-2 -7 5 0 -2 7 M8 -7 15 0 8 7" transform={`translate(${x} ${y}) rotate(${turn})`} stroke="#0d9488" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>

      {models.map((m, i) => {
        const { pedestal } = PLACES[i];
        return (
          <motion.div key={m.n} className="pointer-events-none absolute inset-0" {...rise(i)}>
            <div className="absolute" style={{ left: px(pedestal.left), top: py(pedestal.top), width: px(pedestal.width) }}>
              <Pedestal m={m} i={i} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/** Phones and tablets (and any number of plans other than three): one card per plan. */
function CardList({ models, className = "" }: { models: Model[]; className?: string }) {
  return (
    <div className={`mx-auto mt-10 grid max-w-[420px] gap-10 md:max-w-none md:grid-cols-3 md:gap-4 ${className}`}>
      {models.map((m, i) => (
        <motion.div key={m.n} className="flex flex-col" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1, ease }}>
          <div className="relative z-10 mx-auto w-[190px]">
            <Pedestal m={m} i={i} />
          </div>
          <div className={`relative -mt-9 flex-1 border px-4 pb-9 pt-14 ${m.featured ? "rounded-b-[26px] rounded-t-[90px]" : "rounded-[26px]"} ${cardTone(!!m.featured, false)}`}>
            <PlanNumber n={m.n} className="mb-3 text-[24px]" />
            <ModelText m={m} fluid={false} />
            {m.featured && <PopularTag className="-bottom-3.5 text-xs" />}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function MagentoEngage() {
  const $t = useCmsText();
  const models = useCmsData("MagentoEngage__models", models__cms);
  const helpSteps = useCmsData("MagentoEngage__helpSteps", helpSteps__cms);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(1);

  return (
    <section className="relative overflow-hidden bg-[#f5f7fa] py-12 sm:py-16">
      <DotGrid className="left-[8%] top-16 hidden lg:grid" cols={6} rows={4} />
      <div aria-hidden className="pointer-events-none absolute right-[6%] top-14 hidden w-[180px] opacity-[0.06] grayscale lg:block">
        <Emblem sizes="180px" className="w-full drop-shadow-none" />
      </div>

      <Container className="relative">
        <div className="text-center">
          <Eyebrow>{$t("MagentoEngage__t2", "Flexible engagement")}</Eyebrow>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`text-h2 ${heading.className} mt-5 font-bold tracking-tight text-[#0c1e3d]`}
          >
            {(() => {
              const title = $t("MagentoEngage__t3m", "Engage your way.").trim();
              const sp = title.indexOf(" ");
              const lead = sp === -1 ? title : title.slice(0, sp);
              const tail = sp === -1 ? "" : title.slice(sp + 1);
              return (
                <>
                  {lead}{tail ? " " : ""}
                  {tail && (
                    <span className="relative inline-block text-[#0d9488]">
                      {tail}
                      <svg aria-hidden className="absolute -bottom-3 left-0 w-full" viewBox="0 0 220 18" preserveAspectRatio="none" fill="none">
                        <motion.path
                          d="M4 12 C 60 2, 150 2, 216 10"
                          stroke="#0b5f5a"
                          strokeWidth="5"
                          strokeLinecap="round"
                          initial={reduce ? false : { pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.5, ease }}
                        />
                      </svg>
                    </span>
                  )}
                </>
              );
            })()}
          </motion.h2>
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-body mx-auto mt-6 max-w-[460px] text-slate-600">
            {rich($t("MagentoEngage__t5", "Different needs. Different goals. Choose the engagement model that fits your project best."))}</motion.p>
        </div>

        {models.length === PLACES.length ? (
          <>
            <DesktopStage models={models} active={active} setActive={setActive} />
            <CardList models={models} className="lg:hidden" />
          </>
        ) : (
          <CardList models={models} />
        )}

        {/* Not sure banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="relative mx-auto mt-14 max-w-[1240px] overflow-hidden rounded-[22px] bg-gradient-to-r from-[#0a1a33] via-[#0c1e3d] to-[#0b2a44] px-6 py-7 text-white shadow-[0_30px_60px_-30px_rgba(12,30,61,0.8)] md:px-10"
        >
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative flex flex-col items-center gap-6 xl:flex-row xl:gap-8">
            <div className="relative h-[120px] w-[180px] shrink-0 xl:w-[160px]">
              <span aria-hidden className="absolute bottom-3 left-1/2 h-10 w-40 -translate-x-1/2 rounded-[50%] bg-cyan-400/30 blur-xl" />
              <Image src={$t("MagentoEngage__imgPlatform", "/magento/platform.webp")} alt="" width={IMG.platform.w} height={IMG.platform.h} sizes="180px" className="absolute bottom-[-14px] left-0 h-auto w-full" />
              <motion.div
                className="absolute bottom-[42px] left-1/2 w-[64px] -translate-x-1/2"
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Emblem sizes="64px" className="w-full" />
              </motion.div>
              {!reduce && [0, 1, 2].map((k) => (
                <motion.span
                  key={k}
                  aria-hidden
                  className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300"
                  style={{ left: `${15 + k * 35}%`, top: `${20 + (k % 2) * 30}%` }}
                  animate={{ opacity: [0, 1, 0], y: [0, -10, -20] }}
                  transition={{ duration: 2.4, delay: k * 0.7, repeat: Infinity }}
                />
              ))}
            </div>
            <div className="flex-1 text-center xl:text-left">
              <h3 className={`text-h5 ${heading.className} font-semibold`}>{html($t("MagentoEngage__t6", "Not sure which fits?"))}</h3>
              <p className={`text-body ${heading.className} font-medium text-[#2dd4bf]`}>{rich($t("MagentoEngage__t7", "We’ll help you find the right setup."))}</p>
              <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3 xl:flex-nowrap xl:justify-start xl:gap-x-6">
                {helpSteps.map((h) => (
                  <li key={h.text} className="flex items-center gap-2.5 whitespace-nowrap text-left text-[14px] leading-snug text-slate-300">
                    <Icon name={h.icon} pick={h.Icon} className="h-6 w-6 shrink-0 text-slate-200" />
                    <span>
                      <Lines text={h.text} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={$t("MagentoEngage__t8", "#magento-proposal")}
              className="group relative inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-xl border border-cyan-300/60 bg-gradient-to-r from-[#0e7490] to-[#0d9488] px-6 py-4 text-sm font-bold uppercase tracking-wide whitespace-nowrap text-white shadow-[0_0_30px_-6px_rgba(45,212,191,0.7)] transition hover:-translate-y-0.5"
            >
              <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/25 transition-[left] duration-700 group-hover:left-[120%]" />
              {$t("MagentoEngage__t9", "Let’s find the right setup")}<CmsIcon k="MagentoEngage__i1" icon={ArrowRightIcon} className="h-4 w-4 transition-transform group-hover:translate-x-1"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></CmsIcon>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
