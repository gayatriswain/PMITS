"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import DottedMap from "dotted-map/without-countries";
import Container from "../shared/Container";
import CountUp from "../shared/CountUp";
import WORLD_DOT_MAP from "../shared/worldDotMap";
import { ArrowRight, Eyebrow, Icon, QUOTE_HREF, ease, fadeUp, heading, type IconName } from "./BigCommerceShared";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { ArrowRight as ArrowRightIcon, ShieldCheck, Store, Users, type LucideIcon } from "lucide-react";
import { ArtIcon, CmsIcon } from "@/components/cms/CmsIcon";

/* Brands that run on the BigCommerce platform; each logo is an image that can be replaced from the CMS. */
const platformBrands__cms: { image: string }[] = [
  { image: "/hire-bigcommerce/brand-paige.png" },
  { image: "/hire-bigcommerce/brand-ben-and-jerrys.png" },
  { image: "/hire-bigcommerce/brand-skullcandy.png" },
  { image: "/hire-bigcommerce/brand-toms.png" },
  { image: "/hire-bigcommerce/brand-molton-brown.png" },
  { image: "/hire-bigcommerce/brand-ted-baker.png" },
];

/** Alt text for the bundled logos. */
const BRAND_ALT: Record<string, string> = {
  "/hire-bigcommerce/brand-paige.png": "PAIGE",
  "/hire-bigcommerce/brand-ben-and-jerrys.png": "Ben & Jerry’s",
  "/hire-bigcommerce/brand-skullcandy.png": "Skullcandy",
  "/hire-bigcommerce/brand-toms.png": "TOMS",
  "/hire-bigcommerce/brand-molton-brown.png": "Molton Brown",
  "/hire-bigcommerce/brand-ted-baker.png": "Ted Baker",
};

const stats__cms: { icon: IconName; Icon: LucideIcon; value: React.ReactNode; label: [string, string] }[] = [
  { icon: "store", Icon: Store, value: <CountUp to={60000} suffix="+" />, label: ["Active Stores", "and Counting"] },
  { icon: "network", Icon: Globe, value: <CountUp to={120} suffix="+" />, label: ["Countries", "Globally"] },
  { icon: "users", Icon: Users, value: "Millions", label: ["of Shoppers Served", "Worldwide"] },
  { icon: "shieldCheck", Icon: ShieldCheck, value: <CountUp to={99.99} decimals={2} suffix="%" />, label: ["Platform Uptime", "You Can Rely On"] },
];

/** Precomputed dense world map split cleanly into Left (Americas) and Right (Eurasia/Oceania) wings. */
const worldMap = new DottedMap({ map: JSON.parse(WORLD_DOT_MAP) });
const allPts = worldMap.getPoints();

function buildWingSvgUri(pts: typeof allPts, viewBox: string) {
  const circles = pts.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="0.32" fill="#9bd3e2"/>`).join("");
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${circles}</svg>`,
  )}`;
}

const LEFT_WING_URI = buildWingSvgUri(allPts.filter((p) => p.x <= 48), "0 0 49 66");
const RIGHT_WING_URI = buildWingSvgUri(allPts.filter((p) => p.x >= 50), "50 0 74 66");

function RealWorldDotMap() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
      {/* Left wing (Americas) with soft inner feather fade */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LEFT_WING_URI}
        alt=""
        className="absolute left-0 lg:left-[2%] top-1/2 -translate-y-1/2 h-[205px] lg:h-[225px] w-auto max-w-none select-none opacity-85"
        style={{
          maskImage: "linear-gradient(to right, #000 0%, #000 72%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, #000 0%, #000 72%, transparent 100%)",
        }}
      />
      {/* Right wing (Eurasia & Oceania) with soft inner feather fade */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={RIGHT_WING_URI}
        alt=""
        className="absolute right-0 lg:right-[2%] top-1/2 -translate-y-1/2 h-[205px] lg:h-[225px] w-auto max-w-none select-none opacity-85"
        style={{
          maskImage: "linear-gradient(to left, #000 0%, #000 74%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to left, #000 0%, #000 74%, transparent 100%)",
        }}
      />
    </div>
  );
}

export default function BigCommerceTrusted() {
  const $t = useCmsText();
  const platformBrands = useCmsData("BigCommerceTrusted__platformBrands", platformBrands__cms).filter((b) => b.image);
  const stats = useCmsData("BigCommerceTrusted__stats", stats__cms);
  return (
    <section className="relative overflow-hidden bg-[#f7f9fc] py-7 sm:py-16">
      <Container className="relative">
        <div className="mx-auto max-w-[820px] text-center">
          <Eyebrow variant="line" className="tracking-[0.25em]">{$t("BigCommerceTrusted__t1", "Trusted by 60,000+ businesses worldwide")}</Eyebrow>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`text-h2 ${heading.className} mt-5 font-bold tracking-tight text-[#0b1a4a]`}
          >
            {$t("BigCommerceTrusted__t2", "Powering ")}<span className="text-[#0d8f9a]">{html($t("BigCommerceTrusted__t3", "60,000+"))}</span> {$t("BigCommerceTrusted__t4", "Stores")}<br />
            {$t("BigCommerceTrusted__t5", "Across the Globe")}</motion.h2>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-3 block h-[3px] w-12 rounded bg-[#0d8f9a]"
          />
          <motion.p variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-body mx-auto mt-4 max-w-[560px] text-slate-600">
            {rich($t("BigCommerceTrusted__t6", "From startups to global enterprises, BigCommerce empowers brands of all sizes to build, grow, and succeed online."))}</motion.p>
        </div>

        {/* brand strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="relative z-20 mx-auto mt-10 max-w-[1100px] overflow-hidden rounded-2xl border border-white bg-white px-4 py-7 shadow-[0_24px_50px_-34px_rgba(11,26,74,0.45)]"
        >
          <div className="flex w-max items-center md:w-full">
            {/* marquee on small screens, static evenly spaced row from md up */}
            <ul className="mag-anim flex w-max items-center max-md:[animation:bcMarquee_26s_linear_infinite] md:w-full md:justify-between">
              {[...platformBrands, ...platformBrands].map((b, i) => (
                <li key={i} className={`flex shrink-0 items-center px-8 md:px-0 ${i >= platformBrands.length ? "md:hidden" : ""} ${i % platformBrands.length > 0 ? "md:border-l md:border-slate-200" : ""} md:flex-1 md:justify-center md:px-3`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.image} alt={BRAND_ALT[b.image] ?? "Brand logo"} className="h-11 w-auto max-w-[150px] select-none object-contain transition duration-300 hover:scale-105" />
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* stats with real dotted world map wings */}
        <div className="relative mx-auto mt-7 max-w-[1360px] overflow-hidden md:mt-10 md:py-8">
          <RealWorldDotMap />
          <ul className="relative z-10 mx-auto grid max-w-[740px] grid-cols-2 gap-y-8 md:grid-cols-4">
            {stats.map((s, i) => (
              <motion.li
                key={s.label[0]}
                variants={fadeUp}
                custom={i * 0.6}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="group relative flex flex-col items-center px-3 text-center"
              >
                {i > 0 && (
                  <span
                    aria-hidden
                    className="hidden md:block absolute left-0 top-5 bottom-3 w-px bg-slate-200/90"
                  />
                )}
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-100 bg-white text-[#0d8f9a] shadow-[0_10px_24px_-14px_rgba(13,143,154,0.6)] transition-transform duration-300 group-hover:-translate-y-1">
                  {s.icon === "network" ? <ArtIcon icon={s.Icon} art={<Globe className="h-7 w-7" strokeWidth={1.65} />} className="h-7 w-7" strokeWidth={1.65} /> : <Icon name={s.icon} pick={s.Icon} className="h-7 w-7" />}
                </span>
                <p className={`${heading.className} mt-3 text-[25px] sm:text-[26px] font-bold text-[#0b1a4a] leading-tight`}>{s.value}</p>
                <p className="mt-1 text-[13px] leading-snug text-slate-600">
                  {s.label[0]}
                  <br />
                  {s.label[1]}
                </p>
              </motion.li>
            ))}
          </ul>
          <div className="relative z-10 mt-6 flex justify-center sm:mt-9">
            <Link href={$t("BigCommerceTrusted__href", "#bigcommerce-quote")} className="group inline-flex items-center gap-3 text-[14px] sm:text-[15px] font-semibold text-[#0d8f9a]">
              {$t("BigCommerceTrusted__t7", "See all customer stories")}<span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0d8f9a] text-white transition-transform group-hover:translate-x-1">
                <CmsIcon k="BigCommerceTrusted__i1" icon={ArrowRightIcon} className="h-4 w-4"><ArrowRight className="h-4 w-4" /></CmsIcon>
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
