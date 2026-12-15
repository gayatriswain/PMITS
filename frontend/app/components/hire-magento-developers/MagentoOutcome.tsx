"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../shared/Container";
import { ArrowRight, Emblem, Eyebrow, Icon, ease, fadeUp, heading, type IconName } from "../shared/MagentoShared";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { AlarmClock, ArrowRight as ArrowRightIcon, Calendar, ChartColumn, Code, Gauge, Puzzle, Rocket, ShieldCheck, ShoppingCart, SlidersHorizontal, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { CmsIcon } from "@/components/cms/CmsIcon";
import { html, rich } from "@/components/cms/rich";

const outcomes__cms: { n: string; title: string; text: string; icon: IconName; Icon: LucideIcon }[] = [
  { n: "01", title: "Faster Stores", text: "Optimized performance for speed that converts.", icon: "gauge", Icon: Gauge },
  { n: "02", title: "Smoother Journeys", text: "Seamless experiences that keep customers coming back.", icon: "cart", Icon: ShoppingCart },
  { n: "03", title: "Smarter Operations", text: "Custom features and integrations that reduce manual work.", icon: "puzzle", Icon: Puzzle },
  { n: "04", title: "Ready to Scale", text: "A future-ready architecture that grows with your business.", icon: "rocket", Icon: Rocket },
];

type Point = { title: string; text: string; icon: IconName; Icon: LucideIcon };
const does__cms: Point[] = [
  { title: "Clean & Scalable Code", text: "Built for performance, security and flexibility.", icon: "code", Icon: Code },
  { title: "Custom Development", text: "Features built around your business goals.", icon: "puzzle", Icon: Puzzle },
  { title: "Seamless Integrations", text: "Connect tools, automate workflows and save time.", icon: "sliders", Icon: SlidersHorizontal },
  { title: "Reliable Support", text: "Proactive maintenance and quick issue resolution.", icon: "shieldCheck", Icon: ShieldCheck },
];
const gets__cms: Point[] = [
  { title: "Better Performance", text: "Faster load times and smooth store performance.", icon: "trend", Icon: TrendingUp },
  { title: "Happier Customers", text: "Better experience, higher trust and repeat sales.", icon: "users", Icon: Users },
  { title: "More Efficiency", text: "Less manual work and operational bottlenecks.", icon: "clock", Icon: AlarmClock },
  { title: "Sustainable Growth", text: "A store that’s ready for more traffic, products and markets.", icon: "chart", Icon: ChartColumn },
];

/* The desktop timeline is drawn on a 1400 x 300 stage (taken from the design) and scales with it:
   four points with the emblem between the 2nd and 3rd, each text starting just right of its icon. */
const SW = 1400, SH = 300;
const px = (v: number) => `${(v / SW) * 100}%`;
const py = (v: number) => `${(v / SH) * 100}%`;
const NODES = [
  { x: 80, text: 230, no: [24, 172] },
  { x: 380, text: 210, no: [424, 40] },
  { x: 950, text: 220, no: [950, 40] },
  { x: 1200, text: 168, no: [1200, 40] },
];
const LINE = "M116 110 H344 M416 110 H515 C558 110 556 82 598 82 M782 82 C824 82 822 110 865 110 H914 M986 110 H1164";
const DOTS = [[116, 110], [344, 110], [416, 110], [515, 110], [598, 82], [782, 82], [865, 110], [914, 110], [986, 110], [1164, 110]];

type Outcome = (typeof outcomes__cms)[number];

function NodeIcon({ o, className = "" }: { o: Outcome; className?: string }) {
  return (
    <span className={`flex aspect-square items-center justify-center rounded-full border border-slate-100 bg-white text-[#0d9488] shadow-[0_12px_28px_-14px_rgba(12,30,61,0.45)] transition-colors duration-300 group-hover:bg-[#0d9488] group-hover:text-white ${className}`}>
      <Icon name={o.icon} pick={o.Icon} className="h-[48%] w-[48%]" />
    </span>
  );
}

function Timeline({ outcomes }: { outcomes: Outcome[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="@container relative hidden aspect-[1400/300] w-full xl:block">
      {/* rings around the emblem */}
      {[250, 330].map((d, k) => (
        <span
          key={d}
          aria-hidden
          className="mag-anim absolute aspect-square rounded-full border border-dashed border-[#0d9488]/20"
          style={{ left: px(690 - d / 2), top: py(82 - d / 2), width: px(d), animation: `magSpin ${40 - k * 10}s linear infinite ${k ? "reverse" : ""}` }}
        />
      ))}

      <svg aria-hidden viewBox={`0 0 ${SW} ${SH}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <motion.path d={LINE} stroke="#0d9488" strokeWidth="1.8" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} />
        {DOTS.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4.5" fill="#0d9488" />
        ))}
      </svg>

      {/* emblem */}
      <motion.span
        aria-hidden
        className="absolute aspect-square rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.3),transparent)]"
        style={{ left: px(690 - 135), top: py(82 - 135), width: px(270) }}
        animate={reduce ? undefined : { scale: [0.92, 1.1, 0.92] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
        className="absolute flex aspect-square items-center justify-center rounded-full bg-white shadow-[0_0_0_1cqw_rgba(249,115,22,0.07),0_1.6cqw_3.4cqw_-1cqw_rgba(249,115,22,0.55)]"
        style={{ left: px(690 - 92), top: py(82 - 92), width: px(184) }}
      >
        <Emblem sizes="90px" className="w-[44%]" />
      </motion.div>

      {outcomes.map((o, i) => {
        const { x, text, no } = NODES[i];
        return (
          <motion.div
            key={o.n}
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 + i * 0.15, ease }}
          >
            <span aria-hidden className="absolute -translate-x-1/2 -translate-y-1/2 text-[length:max(30px,3.2cqw)] font-light leading-none text-[#0d9488]/30" style={{ left: px(no[0]), top: py(no[1]) }}>
              {o.n}
            </span>
            <div className="group pointer-events-auto absolute" style={{ left: px(x - 36), top: py(74), width: px(72) }}>
              <NodeIcon o={o} />
            </div>
            <div className="pointer-events-auto absolute" style={{ left: px(x + 32), top: py(166), width: px(text) }}>
              <h3 className={`${heading.className} text-[length:max(12px,1.05cqw)] font-bold uppercase leading-tight text-[#0c1e3d]`}>{o.title}</h3>
              <p className="mt-[0.6cqw] text-[length:max(12px,0.98cqw)] leading-relaxed text-slate-500">{o.text}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/** Below the desktop width: one point per row, icon on the left, text on the right. */
function OutcomeList({ outcomes, className = "" }: { outcomes: Outcome[]; className?: string }) {
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${className}`}>
      {outcomes.map((o, i) => (
        <motion.li
          key={o.n}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1, ease }}
          className="group flex items-start gap-4"
        >
          <NodeIcon o={o} className="w-14 shrink-0" />
          <div className="min-w-0">
            <span aria-hidden className="block text-sm font-semibold text-[#0d9488]/50">{o.n}</span>
            <h3 className={`${heading.className} text-sm font-bold uppercase tracking-wide text-[#0c1e3d]`}>{o.title}</h3>
            <p className="text-small mt-1 text-slate-500">{o.text}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

export default function MagentoOutcome() {
  const $t = useCmsText();
  const outcomes = useCmsData("MagentoOutcome__outcomes", outcomes__cms);
  const does = useCmsData("MagentoOutcome__does", does__cms);
  const gets = useCmsData("MagentoOutcome__gets", gets__cms);
  const reduce = useReducedMotion();
  const [row, setRow] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16">
      <Container>
        <div className="relative">
          {/* heading */}
          <div className="relative z-10 max-w-[640px]">
            <Eyebrow variant="line" align="left" className="tracking-[0.12em]">{$t("MagentoOutcome__t1", "The outcome")}</Eyebrow>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={`text-h2 ${heading.className} mt-4 font-extrabold tracking-tight text-[#0c1e3d]`}
            >
              {rich($t("MagentoOutcome__t2m", "Real impact.<br>Measurable <span class=\"font-playfair italic text-[#0d9488]\">growth.</span>"))}
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-body mt-4 max-w-[430px] border-t border-slate-200 pt-4 text-slate-600">
              {rich($t("MagentoOutcome__t5", "When expert Magento developers build your store the right way, everything starts working better."))}</motion.p>
          </div>

          {/* timeline */}
          <div className="relative mt-8 xl:mt-0">
            {outcomes.length === NODES.length ? (
              <>
                <Timeline outcomes={outcomes} />
                <OutcomeList outcomes={outcomes} className="xl:hidden" />
              </>
            ) : (
              <OutcomeList outcomes={outcomes} />
            )}
          </div>

          {/* what we do / what you get */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="relative mt-12 rounded-2xl border border-slate-200/80 px-5 pb-6 pt-8 sm:px-8"
            onMouseLeave={() => setRow(null)}
          >
            <span className="absolute -top-3 left-3 whitespace-nowrap sm:left-[18%] rounded-md bg-[#0c1e3d] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{html($t("MagentoOutcome__t6", "What we do"))}</span>
            <span className="absolute -top-3 right-3 whitespace-nowrap sm:right-[18%] rounded-md bg-[#0d9488] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white md:right-auto md:left-[62%]">{html($t("MagentoOutcome__t7", "What you get"))}</span>

            <div className="grid gap-0 md:grid-cols-[1fr_80px_1fr]">
              <ul className="divide-y divide-slate-100">
                {does.map((r, i) => (
                  <motion.li
                    key={r.title}
                    onMouseEnter={() => setRow(i)}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className={`flex items-center gap-4 rounded-lg px-2 py-3 transition-colors ${row === i ? "bg-slate-50" : ""}`}
                  >
                    <Icon name={r.icon} pick={r.Icon} className={`h-6 w-6 shrink-0 transition-colors ${row === i ? "text-[#0d9488]" : "text-[#0c1e3d]"}`} />
                    <span>
                      <span className="block text-sm font-semibold text-[#0c1e3d]">{r.title}</span>
                      <span className="block text-xs text-slate-500">{r.text}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>

              <div className="relative flex items-center justify-center py-4 md:py-0">
                <span aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px bg-slate-200 md:block" />
                <motion.span
                  animate={reduce ? undefined : { x: [0, 6, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative flex h-12 w-12 rotate-90 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0d9488] shadow-md md:rotate-0"
                >
                  <CmsIcon k="MagentoOutcome__i1" icon={ArrowRightIcon} className="h-5 w-5"><ArrowRight className="h-5 w-5" /></CmsIcon>
                </motion.span>
              </div>

              <ul className="divide-y divide-slate-100">
                {gets.map((r, i) => (
                  <motion.li
                    key={r.title}
                    onMouseEnter={() => setRow(i)}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 + i * 0.1 }}
                    className={`flex items-center gap-4 rounded-lg px-2 py-3 transition-colors ${row === i ? "bg-[#0d9488]/[0.06]" : ""}`}
                  >
                    <Icon name={r.icon} pick={r.Icon} className="h-6 w-6 shrink-0 text-[#0d9488]" />
                    <span>
                      <span className="block text-sm font-semibold text-[#0c1e3d]">{r.title}</span>
                      <span className="block text-xs text-slate-500">{r.text}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* dark CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="relative mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#081a2e] via-[#0c1e3d] to-[#0a3340] px-6 py-6 text-white sm:px-8"
          >
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />
            <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
              <div className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center">
                <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none">
                  <motion.path
                    d="M50 4 L90 27 V73 L50 96 L10 73 V27 Z"
                    stroke="#2dd4bf"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4 }}
                  />
                </svg>
                <Emblem sizes="48px" className="w-[46px]" />
              </div>
              <h3 className={`text-h5 ${heading.className} font-semibold lg:max-w-[230px] lg:border-r lg:border-white/15 lg:pr-8`}>{rich($t("MagentoOutcome__t8m", "See what your Magento store <span class=\"text-[#2dd4bf]\">could improve.</span>"))}</h3>
              <p className="text-small max-w-[260px] text-slate-300">
                {rich($t("MagentoOutcome__t10", "Tell us about your store and our Magento experts will review it and show you what’s possible."))}</p>
              <div className="flex flex-col items-center gap-2 lg:ml-auto">
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href={$t("MagentoOutcome__t11", "#magento-proposal")} className="group inline-flex items-center gap-2 rounded-lg bg-[#0d9488] px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-[#0fa597]">
                    {$t("MagentoOutcome__t12", "Tell Us Your Challenge")}<CmsIcon k="MagentoOutcome__i2" icon={ArrowRightIcon} className="h-4 w-4 transition-transform group-hover:translate-x-1"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></CmsIcon>
                  </Link>
                  <Link href={$t("MagentoOutcome__t13", "#magento-proposal")} className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-white hover:bg-white/5">
                    <CmsIcon k="MagentoOutcome__i3" icon={Calendar} className="h-4 w-4"><Icon name="calendar" className="h-4 w-4" /></CmsIcon>
                    {$t("MagentoOutcome__t14", "Book a Consultation")}</Link>
                </div>
                <p className="text-caption flex items-center gap-1.5 text-slate-300">
                  <CmsIcon k="MagentoOutcome__i4" icon={ShieldCheck} className="h-4 w-4 text-[#2dd4bf]"><Icon name="shieldCheck" className="h-4 w-4 text-[#2dd4bf]" /></CmsIcon>
                  {rich($t("MagentoOutcome__t15", "No obligation. 100% confidential."))}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
