"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../shared/Container";
import { ArrowRight, BC, DotGrid, Eyebrow, Icon, QUOTE_HREF, ease, fadeUp, heading, useSeen, type IconName } from "./BigCommerceShared";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { ArrowRight as ArrowRightIcon, ChartColumn, Gauge, LayoutGrid, Puzzle, ShieldCheck, Store, type LucideIcon } from "lucide-react";
import { CmsIcon } from "@/components/cms/CmsIcon";

/* Exact midpoints of the 6 frosted sectors inside coding.webp (r=214 around CX=490, CY=215), with compact 54px icons. */
const SW = 980, SH = 430, ICON = 54;
type F = { title: string; text: string; icon: IconName; Icon: LucideIcon; x: number; y: number; side: "l" | "r" };
const ORBIT_SLOTS: Array<{ x: number; y: number; side: "l" | "r" }> = [
  { x: 352, y: 51, side: "l" },
  { x: 278, y: 189, side: "l" },
  { x: 318, y: 342, side: "l" },
  { x: 630, y: 53, side: "r" },
  { x: 702, y: 189, side: "r" },
  { x: 662, y: 342, side: "r" },
];
const feats__cms: F[] = [
  { title: "Custom Storefronts", text: "Design unique, conversion-focused storefronts that reflect your brand and captivate customers.", icon: "store", Icon: Store, ...ORBIT_SLOTS[0] },
  { title: "Powerful Integrations", text: "Connect with 100+ apps and tools to streamline your workflow and extend your store’s capabilities.", icon: "puzzle", Icon: Puzzle, ...ORBIT_SLOTS[1] },
  { title: "Scalable Infrastructure", text: "Enterprise-grade platform that grows with your business—no matter the size or scale.", icon: "grid", Icon: LayoutGrid, ...ORBIT_SLOTS[2] },
  { title: "Secure & Reliable", text: "Bank-grade security with 99.99% uptime to keep your store and customer data always protected.", icon: "shieldCheck", Icon: ShieldCheck, ...ORBIT_SLOTS[3] },
  { title: "Performance Optimized", text: "Lightning-fast load times and optimized performance for higher conversions.", icon: "gauge", Icon: Gauge, ...ORBIT_SLOTS[4] },
  { title: "Actionable Insights", text: "Real-time analytics and reports to track what matters and drive smarter growth.", icon: "chart", Icon: ChartColumn, ...ORBIT_SLOTS[5] },
];
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function BigCommerceFeatures() {
  const $t = useCmsText();
  const feats = useCmsData("BigCommerceFeatures__feats", feats__cms);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  const live = useSeen(ref, 0.3, false);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (reduce || !live || hold) return;
    const t = setInterval(() => setActive((a) => (a + 1) % feats.length), 2300);
    return () => clearInterval(t);
  }, [reduce, live, hold]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f7f9fc] to-[#f1f5fa] py-7 sm:py-16">
      <DotGrid className="left-[3%] top-[30%] hidden xl:grid" cols={8} rows={10} />
      <DotGrid className="bottom-[16%] right-[3%] hidden xl:grid" cols={8} rows={6} />
      <Container className="relative">
        <div className="mx-auto max-w-[820px] text-center">
          <Eyebrow variant="line" className="tracking-[0.3em]">{$t("BigCommerceFeatures__t1", "BigCommerce Development")}</Eyebrow>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`text-h2 ${heading.className} mt-5 font-bold tracking-tight text-[#0b1a4a]`}
          >
            {$t("BigCommerceFeatures__t2", "Build Commerce.")}<br />
            {$t("BigCommerceFeatures__t3", "Scale ")}<span className="text-[#0d8f9a]">{html($t("BigCommerceFeatures__t4", "Success."))}</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-body mt-4 text-slate-600">{rich($t("BigCommerceFeatures__t5m", "End-to-end BigCommerce development for stores that<br class=\"hidden sm:block\"> <span class=\"font-semibold text-[#0d8f9a]\">grow bigger, sell smarter, and scale faster.</span>"))}</motion.p>
        </div>

        {/* desktop stage */}
        <div ref={ref} className="relative mx-auto mt-8 hidden aspect-[980/430] w-full max-w-[1160px] xl:block 2xl:max-w-[1280px]" onMouseLeave={() => setHold(false)}>
          {/* coding workspace inside its glowing ring + baked concentric track sectors (centered at CX=490, CY=215) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={seen ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.1, ease }}
            className="absolute [container-type:inline-size]"
            style={{ left: pct(109, SW), top: pct(-10, SH), width: pct(831, SW), aspectRatio: "1736 / 906" }}
          >
            <div className="absolute inset-0 [mask-image:radial-gradient(circle_at_45.9%_51.9%,black_44%,transparent_66%)]">
              <Image src={BC.coding.src} alt={$t("BigCommerceFeatures__t7", "BigCommerce developer coding a storefront")} fill sizes="1000px" className="object-contain" />
            </div>
            {/* wordmark on the blank monitor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={seen ? { opacity: 1 } : undefined}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
              style={{ left: "49.6%", top: "39%" }}
            >
              <svg viewBox="0 0 40 34" className="mx-auto mb-[0.3cqw] w-[2.2cqw]" aria-hidden>
                <path d="M4 32 36 2v30Z" fill="#0b1a4a" />
                <path d="M18 18h8a5 5 0 0 1 0 10h-8Z" fill="#fff" />
              </svg>
              <p className={`${heading.className} text-[1.25cqw] font-bold tracking-tight text-[#0b1a4a]`}>{rich($t("BigCommerceFeatures__t8", "BIGCOMMERCE"))}</p>
            </motion.div>
            {/* spinning arc over the ring */}
            {!reduce && (
              <svg viewBox="0 0 100 100" className="mag-anim absolute" style={{ left: "25.1%", top: "12.1%", width: "41.5%", aspectRatio: "1", animation: "magSpin 14s linear infinite" }} aria-hidden>
                <circle cx="50" cy="50" r="48.5" fill="none" stroke="#22d3ee" strokeWidth="0.8" strokeDasharray="18 286" strokeLinecap="round" />
              </svg>
            )}
          </motion.div>

          {/* L-shaped pin connectors: teal dot clear of title text → elbow → top-inner edge of icon */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${SW} ${SH}`} fill="none" aria-hidden>
            {feats.map((f, i) => {
              const slot = ORBIT_SLOTS[i] ?? f;
              const s = slot.side === "l" ? -1 : 1;
              const x1 = slot.x + s * 46, y1 = slot.y - 25;
              const xMid = slot.x + s * 31;
              const x2 = slot.x + s * 20, y2 = slot.y - 18;
              const on = i === active;
              return (
                <g key={f.title}>
                  <motion.path
                    d={`M${x1} ${y1} L${xMid} ${y1} L${x2} ${y2}`}
                    stroke="#0d8f9a"
                    strokeOpacity={on ? 0.95 : 0.48}
                    strokeWidth={on ? 1.6 : 1.15}
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={seen ? { pathLength: 1 } : undefined}
                    transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
                  />
                  <circle cx={x1} cy={y1} r={on ? 3.5 : 2.6} fill="#0d8f9a" />
                </g>
              );
            })}
          </svg>

          {feats.map((f, i) => {
            const slot = ORBIT_SLOTS[i] ?? f;
            const on = i === active;
            return (
              <motion.button
                key={f.title}
                type="button"
                onMouseEnter={() => { setHold(true); setActive(i); }}
                onFocus={() => setActive(i)}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={seen ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1, type: "spring", stiffness: 200, damping: 16 }}
                className="absolute aspect-square z-10"
                style={{ left: pct(slot.x - ICON / 2, SW), top: pct(slot.y - ICON / 2, SH), width: pct(ICON, SW) }}
              >
                <span
                  className={`relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-white to-[#f3f7fb] shadow-[0_14px_28px_-14px_rgba(11,26,74,0.36)] ring-1 transition-all duration-300 ${
                    on ? "scale-110 text-[#0d8f9a] ring-[#0d8f9a]/40" : "text-[#0d8f9a] ring-white"
                  }`}
                >
                  {on && !reduce && <span className="absolute inset-0 animate-ping rounded-full border border-[#0d8f9a]/40 [animation-duration:1.8s]" />}
                  <Icon name={f.icon} pick={f.Icon} className="h-[46%] w-[46%]" />
                </span>
                <span
                  className={`absolute top-1/2 -translate-y-1/2 w-[192px] ${slot.side === "l" ? "right-[calc(100%+48px)] text-right" : "left-[calc(100%+48px)] text-left"}`}
                >
                  <span className={`${heading.className} block text-[15.5px] font-semibold transition-colors ${on ? "text-[#0d8f9a]" : "text-[#0b1a4a]"}`}>{f.title}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-slate-600">{f.text}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* mobile / tablet */}
        <div className="mt-8 xl:hidden">
          <div className="relative mx-auto aspect-square w-[min(100%,380px)] overflow-hidden rounded-full border-4 border-cyan-200/70 shadow-[0_0_40px_rgba(34,211,238,0.35)]">
            <Image src={BC.coding.src} alt={$t("BigCommerceFeatures__t7", "BigCommerce developer coding a storefront")} fill sizes="380px" className="scale-[2.05] object-cover object-[46%_50%]" />
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {feats.map((f, i) => (
              <motion.div key={f.title} variants={fadeUp} custom={i * 0.4} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex gap-4 rounded-2xl border border-white bg-white p-5 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0d8f9a]/10 text-[#0d8f9a]">
                  <Icon name={f.icon} pick={f.Icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className={`${heading.className} block font-semibold text-[#0b1a4a]`}>{f.title}</span>
                  <span className="mt-1 block text-[16px] leading-relaxed text-slate-600">{f.text}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-10 flex flex-col items-center gap-5 xl:mt-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <Link href={$t("BigCommerceFeatures__href1", "#bigcommerce-quote")} className="group inline-flex items-center justify-center gap-8 rounded-md bg-[#0d8f9a] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(13,143,154,0.9)] transition hover:-translate-y-0.5 hover:bg-[#0b7c86]">
              {$t("BigCommerceFeatures__t10", "Start Your Project")}<CmsIcon k="BigCommerceFeatures__i1" icon={ArrowRightIcon} className="h-4 w-4 transition-transform group-hover:translate-x-1"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></CmsIcon>
            </Link>
            <Link href={$t("BigCommerceFeatures__href2", "#bigcommerce-quote")} className="group inline-flex items-center justify-center gap-8 rounded-md border border-[#0d8f9a]/70 bg-white/70 px-9 py-3.5 text-[15px] font-semibold text-[#0d8f9a] transition hover:-translate-y-0.5 hover:bg-white">
              {$t("BigCommerceFeatures__t11", "View Our Work")}<CmsIcon k="BigCommerceFeatures__i2" icon={ArrowRightIcon} className="h-4 w-4 transition-transform group-hover:translate-x-1"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></CmsIcon>
            </Link>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="flex -space-x-2">
              {[
                [$t("BigCommerceFeatures__t12", "RS"), "from-amber-300 to-orange-400"],
                [$t("BigCommerceFeatures__t13", "AK"), "from-sky-300 to-blue-500"],
                [$t("BigCommerceFeatures__t14", "NP"), "from-teal-300 to-cyan-600"],
              ].map(([t, g]) => (
                <span key={t} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br text-[14px] font-bold text-white ${g}`}>{t}</span>
              ))}
            </span>
            <span>{rich($t("BigCommerceFeatures__t15m", "Let’s build something <span class=\"font-semibold text-[#0d8f9a]\">amazing</span> together."))}</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
