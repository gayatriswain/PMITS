"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../shared/Container";
import CountUp from "../shared/CountUp";
import TrustedBar from "../shared/TrustedBar";
import { BC, CartArt, CtaStrip, Eyebrow, Icon, Swoosh, ease, fadeUp, heading, useSeen, type IconName } from "./BigCommerceShared";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { Check, Clock, Network, Search, ShoppingCart, TrendingUp, Zap, type LucideIcon } from "lucide-react";
import { CmsIcon } from "@/components/cms/CmsIcon";

/*
 * NOTE: the case study below is placeholder content ("Hearth & Haven" is a fictional brand and
 * the quote/person are illustrative). Replace with a real, approved client story before launch.
 */
const BRAND = "Hearth & Haven";

const results__cms: { icon: IconName; Icon: LucideIcon; value: React.ReactNode; label: [string, string] }[] = [
  { icon: "trend", Icon: TrendingUp, value: <CountUp to={3.2} decimals={1} suffix="x" />, label: ["Revenue Growth", "in just 12 months"] },
  { icon: "cart", Icon: ShoppingCart, value: <CountUp to={2.7} decimals={1} suffix="x" />, label: ["Increase in", "Conversion Rate"] },
  { icon: "network", Icon: Network, value: <CountUp to={40} suffix="%+" />, label: ["Growth in", "International Sales"] },
];

/* Chart milestones on the image's growth curve (image pixels). */
const milestones__cms = [
  { x: 670, y: 742, label: "MONTH 1", sub: "Laying the foundation", drop: 1.8 },
  { x: 1060, y: 677, label: "MONTH 6", sub: "Strong momentum", drop: 5.5 },
  { x: 1516, y: 416, label: "MONTH 12", sub: "Breakout growth", drop: 20 },
];
const IW = BC.home.w, IH = BC.home.h;
const px = (x: number) => `${(x / IW) * 100}%`;
const py = (y: number) => `${(y / IH) * 100}%`;

export default function BigCommerceImpact() {
  const $t = useCmsText();
  const results = useCmsData("BigCommerceImpact__results", results__cms);
  const milestones = useCmsData("BigCommerceImpact__milestones", milestones__cms);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, 0.25);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f6f8fe] to-[#eef3fc] py-12 sm:py-16">
      <Container className="relative">
        <div className="mx-auto max-w-[820px] text-center">
          <Eyebrow variant="line" className="tracking-[0.3em]">{$t("BigCommerceImpact__t1", "Real brands. Real results.")}</Eyebrow>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`text-h2 ${heading.className} mt-5 font-bold tracking-tight text-[#0b1a4a]`}
          >
            {$t("BigCommerceImpact__t2", "Your Growth.")}<br />
            {$t("BigCommerceImpact__t3", "Our")}{" "}
            <span className="relative inline-block text-[#2348e6]">
              {html($t("BigCommerceImpact__t4", "Real Impact."))}<Swoosh className="-bottom-2 left-0 h-3 w-[60%]" />
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-body mt-5 text-slate-600">
            {rich($t("BigCommerceImpact__t5", "See how businesses like yours scale higher with BigCommerce."))}</motion.p>
        </div>

        <div className="mt-10 grid items-center gap-10 xl:grid-cols-[0.62fr_1fr] xl:gap-8">
          {/* story */}
          <div>
            <motion.span variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="inline-block rounded-full bg-gradient-to-r from-[#2348e6] to-[#3b6cf6] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
              {html($t("BigCommerceImpact__t6", "Success story"))}</motion.span>
            <motion.p variants={fadeUp} custom={0.5} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-4 font-serif text-[34px] italic leading-none text-[#1f2937]">
              {BRAND}
              <span className="ml-1 align-top text-[10px] not-italic tracking-[0.3em] text-slate-500">{html($t("BigCommerceImpact__t7", "HOME"))}</span>
            </motion.p>
            <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-body mt-3 max-w-[340px] text-slate-600">
              {rich($t("BigCommerceImpact__t8", "From inspiration to impact—scaling globally with BigCommerce."))}</motion.p>
            <ul className="mt-6 grid grid-cols-1 divide-y divide-slate-200 border-t border-slate-200 pt-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:pt-6">
              {results.map((r, i) => (
                <motion.li
                  key={r.label[0]}
                  variants={fadeUp}
                  custom={1.5 + i * 0.4}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="group flex items-center gap-4 py-3.5 sm:block sm:px-3 sm:py-0 sm:first:pl-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white bg-white text-[#2348e6] shadow-[0_10px_22px_-12px_rgba(35,72,230,0.6)] transition-transform group-hover:-translate-y-1 sm:h-12 sm:w-12">
                    <Icon name={r.icon} pick={r.Icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <div className="min-w-0 sm:mt-3">
                    <p className={`${heading.className} text-[24px] font-bold leading-tight text-[#1d3fd8] sm:text-[26px]`}>{r.value}</p>
                    <p className="text-caption mt-0.5 text-slate-600">
                      <span className="font-medium text-[#0b1a4a]">{r.label[0]}</span>{" "}
                      <span className="sm:block">{r.label[1]}</span>
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
            <motion.figure
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-7 max-w-[420px] rounded-2xl border border-white bg-white/90 p-5 shadow-[0_20px_44px_-28px_rgba(11,26,74,0.45)]"
            >
              <div className="flex gap-4">
                <span className="font-serif text-5xl leading-none text-[#2348e6]">“</span>
                <blockquote className="text-[14px] leading-relaxed text-slate-700">
                  {rich($t("BigCommerceImpact__t9", "BigCommerce gave us the flexibility, performance, and scalability to take our brand to the next level globally."))}</blockquote>
              </div>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-amber-300 text-sm font-bold text-white">{html($t("BigCommerceImpact__t10", "EM"))}</span>
                <span>{rich($t("BigCommerceImpact__t11m", "<span class=\"block text-sm font-semibold text-[#0b1a4a]\">Elena Marsh</span><span class=\"block text-xs text-slate-500\">Founder &amp; Creative Director</span>"))}</span>
              </figcaption>
            </motion.figure>
          </div>

          {/* showcase */}
          <div ref={ref} className="relative mx-auto aspect-[1753/897] w-full max-w-[860px] [container-type:inline-size] 2xl:max-w-[980px]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={seen ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 1, ease }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_56%_58%_at_50%_50%,black_78%,transparent_100%)]">
                <Image src={BC.home.src} alt={`${BRAND} storefront on tablet and phone`} fill sizes="(min-width:1280px) 860px, 92vw" className="object-contain" />
              </div>

              {/* tablet header */}
              <div className="absolute flex items-center justify-between" style={{ left: px(480), top: py(80), width: px(760), height: py(60) }}>
                <span className="font-serif text-[1.55cqw] italic text-[#1f2937]">{BRAND}</span>
                <span className="flex items-center gap-[1.4cqw] text-[0.62cqw] font-medium tracking-wider text-slate-600">
                  <span>{html($t("BigCommerceImpact__t13", "SHOP"))}</span><span>{html($t("BigCommerceImpact__t14", "COLLECTIONS"))}</span><span>{html($t("BigCommerceImpact__t15", "ABOUT US"))}</span><span>{html($t("BigCommerceImpact__t16", "SALE"))}</span>
                  <CmsIcon k="BigCommerceImpact__i1" icon={Search} className="h-[1cqw] w-[1cqw]"><Icon name="search" className="h-[1cqw] w-[1cqw]" /></CmsIcon>
                  <CmsIcon k="BigCommerceImpact__i2" icon={ShoppingCart} className="h-[1cqw] w-[1cqw]"><Icon name="cart" className="h-[1cqw] w-[1cqw]" /></CmsIcon>
                </span>
              </div>
              {/* tablet hero */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={seen ? { opacity: 1, x: 0 } : undefined}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="absolute"
                style={{ left: px(500), top: py(215) }}
              >
                <p className={`${heading.className} text-[2cqw] font-medium leading-[1.2] text-[#1f2937]`}>{rich($t("BigCommerceImpact__t17m", "Timeless Style.<br>Inspired Living."))}</p>
                <span className="mt-[1cqw] inline-block rounded-full bg-[#1f2937] px-[1.2cqw] py-[0.45cqw] text-[0.6cqw] font-semibold tracking-wider text-white">{html($t("BigCommerceImpact__t19", "SHOP NOW"))}</span>
              </motion.div>
              {/* category labels */}
              {[
                [$t("BigCommerceImpact__t20", "FURNITURE"), 570],
                [$t("BigCommerceImpact__t21", "BED & BATH"), 750],
                [$t("BigCommerceImpact__t22", "DÉCOR"), 935],
                [$t("BigCommerceImpact__t23", "LIGHTING"), 1122],
              ].map(([t, x]) => (
                <span key={t} className="absolute -translate-x-1/2 text-[0.55cqw] font-semibold tracking-wider text-slate-600" style={{ left: px(x as number), top: py(628) }}>{t}</span>
              ))}
              {/* phone */}
              <div className="absolute flex items-center justify-between text-[#1f2937]" style={{ left: px(212), top: py(282), width: px(196) }}>
                <span className="text-[0.9cqw]">☰</span>
                <span className="font-serif text-[0.8cqw] italic">{BRAND}</span>
                <CmsIcon k="BigCommerceImpact__i3" icon={ShoppingCart} className="h-[0.9cqw] w-[0.9cqw]"><Icon name="cart" className="h-[0.9cqw] w-[0.9cqw]" /></CmsIcon>
              </div>
              <p className={`${heading.className} absolute text-[0.95cqw] font-medium leading-[1.2] text-[#1f2937]`} style={{ left: px(218), top: py(345) }}>{rich($t("BigCommerceImpact__t24m", "Timeless Style.<br>Inspired Living."))}</p>
              <p className="absolute text-[0.75cqw] font-semibold text-[#1f2937]" style={{ left: px(222), top: py(565) }}>{rich($t("BigCommerceImpact__t26", "Best Sellers"))}</p>

              {/* milestones */}
              {milestones.map((m, i) => (
                <div key={m.label} className="absolute" style={{ left: px(m.x), top: py(m.y) }}>
                  {!reduce && <span className="mag-anim absolute h-[1.4cqw] w-[1.4cqw] rounded-full border-2 border-blue-500" style={{ animation: `magPing 2.2s ease-out ${i * 0.5}s infinite` }} />}
                  <span className="absolute border-l border-dashed border-blue-400/60" style={{ top: "0.6cqw", height: `${m.drop}cqw` }} />
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={seen ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: 1 + i * 0.3 }}
                    className="absolute w-[14cqw] -translate-x-1/2 text-center"
                    style={{ top: `${m.drop + 0.6}cqw` }}
                  >
                    <span className="block text-[1.05cqw] font-bold tracking-wider text-[#2348e6]">{m.label}</span>
                    <span className="block text-[0.95cqw] text-slate-600">{m.sub}</span>
                  </motion.span>
                </div>
              ))}
              {/* 12-month bubble */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={seen ? { opacity: 1, scale: 1 } : undefined}
                transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
                className="absolute w-[10%] rounded-2xl border border-white bg-white/95 py-[0.8cqw] text-center shadow-[0_18px_36px_-18px_rgba(35,72,230,0.6)]"
                style={{ left: px(1310), top: py(60) }}
              >
                <span className="mx-auto block w-fit rounded-full bg-blue-50 px-[0.7cqw] text-[0.6cqw] font-bold tracking-wider text-[#2348e6]">{html($t("BigCommerceImpact__t27", "12 MONTHS"))}</span>
                <span className={`${heading.className} mt-[0.3cqw] block text-[2.4cqw] font-bold text-[#1d3fd8]`}>{html($t("BigCommerceImpact__t28", "3.2x"))}</span>
                <span className="block text-[0.75cqw] leading-tight text-slate-600">{rich($t("BigCommerceImpact__t29m", "Revenue<br>Growth"))}</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="mt-10">
          <TrustedBar />
        </div>

        <div className="mt-10">
          <CtaStrip
            dark
            title={$t("BigCommerceImpact__t32", "Ready to Make Your")}
            accent={$t("BigCommerceImpact__accent", "Growth Happen?")}
            tileIcon={<CmsIcon k="BigCommerceImpact__i7" icon={ShoppingCart} className="h-9 w-9 text-white"><CartArt id="cta" className="h-9 w-9" /></CmsIcon>}
            text={$t("BigCommerceImpact__t33", "Join thousands of brands turning potential into performance with BigCommerce.")}
            checks={[
              { icon: <CmsIcon k="BigCommerceImpact__i4" icon={Check} className="h-4 w-4"><Icon name="check" className="h-4 w-4" /></CmsIcon>, label: $t("BigCommerceImpact__t34", "No credit card required") },
              { icon: <CmsIcon k="BigCommerceImpact__i5" icon={Zap} className="h-4 w-4"><Icon name="bolt" className="h-4 w-4" /></CmsIcon>, label: $t("BigCommerceImpact__t35", "Setup in minutes") },
              { icon: <CmsIcon k="BigCommerceImpact__i6" icon={Clock} className="h-4 w-4"><Icon name="clock" className="h-4 w-4" /></CmsIcon>, label: $t("BigCommerceImpact__t36", "Cancel anytime") },
            ]}
          />
        </div>
      </Container>
    </section>
  );
}
