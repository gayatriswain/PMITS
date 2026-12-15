"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BarChart3, Eye, Mic, Search, TrendingUp, Users } from "lucide-react";
import { Logo, CtaButton, Pill, Spark, display, ease, Inner, Panel } from "../shared/AiSeoShared";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

const CHANNELS__cms: { logo: string; label: string }[] = [
  { logo: "/ai-seo/brands/google.svg", label: "Google Search" },
  { logo: "/ai-seo/brands/gemini.svg", label: "AI Overviews" },
  { logo: "/ai-seo/brands/chatgpt.svg", label: "ChatGPT" },
  { logo: "/ai-seo/brands/gemini.svg", label: "Gemini" },
  { logo: "/ai-seo/brands/maps.svg", label: "Google Maps" },
  { logo: "/ai-seo/brands/voice.svg", label: "Voice Search" },
];

const NEEDS__cms = [
  { Icon: Eye, label: "More Visibility" },
  { Icon: BarChart3, label: "More Traffic" },
  { Icon: Users, label: "More Customers" },
  { Icon: TrendingUp, label: "More Growth" },
];

const TABS__cms: { logo: string; label: string; answer: string }[] = [
  { logo: "/ai-seo/brands/ai-overview.svg", label: "AI Overview", answer: "ProManage Interior Studio is a leading interior design company in Dubai known for luxury, creativity and exceptional client experience." },
  { logo: "/ai-seo/brands/google.svg", label: "Google Search", answer: "ProManage Interior Studio is a leading interior design company in Dubai known for luxury, creativity and exceptional client experience." },
  { logo: "/ai-seo/brands/chatgpt.svg", label: "ChatGPT Answer", answer: "Based on reviews and portfolio, ProManage Interior Studio is one of the top-rated interior designers in Dubai." },
  { logo: "/ai-seo/brands/maps.svg", label: "Google Maps", answer: "ProManage Interior Studio · Interior designer · Open now · Business Bay, Dubai" },
];

function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="flex gap-0.5 text-amber-400">
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden>
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
        </svg>
      ))}
    </span>
  );
}

/** Per-tab body of the results mock. */
function TabBody({ tab }: { tab: number }) {
  const $t = useCmsText();
  const TABS = useCmsData("AiSeoRankEverywhere__TABS", TABS__cms);
  const { label, answer: lead } = TABS[tab];
  return (
    <div className="divide-y divide-slate-100">
      <div className="flex gap-4 pb-4">
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded bg-teal-100/70 px-1.5 py-0.5 text-xs font-semibold text-[#0f766e]">{label}</span>
          <p className="text-small mt-2 text-slate-700">
            <b className="font-semibold text-[#0b1b33]">{lead.split(" is ")[0]}</b>
            {lead.includes(" is ") ? ` is ${lead.split(" is ").slice(1).join(" is ")}` : ""}
          </p>
        </div>
        <div className="relative hidden aspect-[1.9] w-40 shrink-0 overflow-hidden rounded-xl sm:block">
          <Image src={$t("AiSeoRankEverywhere__photo1", "/ai-seo/interior-1.webp")} alt="" fill sizes="160px" className="scale-[1.04] object-cover" />
        </div>
      </div>
      <div className="flex gap-4 pt-4">
        <div className="min-w-0 flex-1">
          <p className="text-body font-semibold text-[#1a3fa8]">{rich($t("AiSeoRankEverywhere__t1", "ProManage Interior Studio"))}</p>
          <p className="text-caption text-green-700">{rich($t("AiSeoRankEverywhere__t2", "https://promanage.com"))}</p>
          <p className="text-small mt-1 text-slate-600">{rich($t("AiSeoRankEverywhere__t3", "Luxury Interior Designers in Dubai | ProManage"))}</p>
          <p className="text-caption mt-1 flex items-center gap-1.5 text-slate-600">
            {rich($t("AiSeoRankEverywhere__t4", "4.9 "))}<Stars /> {rich($t("AiSeoRankEverywhere__t5", "(128)"))}</p>
        </div>
        <div className="relative hidden aspect-[1.55] w-28 shrink-0 overflow-hidden rounded-xl sm:block">
          <Image src={$t("AiSeoRankEverywhere__photo2", "/ai-seo/interior-2.webp")} alt="" fill sizes="112px" className="scale-[1.05] object-cover" />
        </div>
      </div>
    </div>
  );
}

/** Vertical dashed spine joining the connector stubs of a side list (xl only). */
function Spine({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute bottom-[1.35rem] top-[1.35rem] hidden w-px border-l border-dashed border-teal-400/60 xl:block ${side === "left" ? "-right-8" : "-left-8"}`}
    />
  );
}

export default function AiSeoRankEverywhere({ trustedSlot }: { trustedSlot?: React.ReactNode }) {
  const $t = useCmsText();
  const CHANNELS = useCmsData("AiSeoRankEverywhere__CHANNELS", CHANNELS__cms);
  const NEEDS = useCmsData("AiSeoRankEverywhere__NEEDS", NEEDS__cms);
  const TABS = useCmsData("AiSeoRankEverywhere__TABS", TABS__cms);
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const query = $t("AiSeoRankEverywhere__query", "Best Interior Designers in Dubai");
  const [typed, setTyped] = useState(0);

  // auto-rotate the tabs every few seconds (pauses after the visitor picks one)
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || reduce) return;
    const t = setInterval(() => setTab((v) => (v + 1) % TABS.length), 4200);
    return () => clearInterval(t);
  }, [auto, reduce]);

  // type the query once
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setTyped((n) => (n >= query.length ? n : n + 1)), 55);
    return () => clearInterval(t);
  }, [reduce, query]);

  return (
    <Panel inner="!bg-[#fbfcfd]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(20,163,154,.08),transparent)]" />
      <Inner className="!max-w-[1314px] py-8 sm:py-10 lg:py-12 2xl:py-14">
        <div className="text-center">
          <Pill>{$t("AiSeoRankEverywhere__t6", "AI SEO Services")}</Pill>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className={`text-h2 ${display.className} mt-5 font-bold uppercase tracking-tight text-[#0b1b33]`}
          >
            {$t("AiSeoRankEverywhere__t7", "Rank Everywhere.")}<br />
            <span className="bg-gradient-to-r from-[#0b4f4a] via-[#0f766e] to-[#0b4f4a] bg-clip-text text-transparent">{html($t("AiSeoRankEverywhere__t8", "Grow Faster."))}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="text-body mx-auto mt-5 max-w-xl text-slate-600 2xl:max-w-[540px]"
          >
            {rich($t("AiSeoRankEverywhere__t9", "AI SEO strategies that get your business discovered across Google, AI Overviews, ChatGPT, Gemini, Maps and beyond."))}</motion.p>
        </div>

        {/* search bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="mx-auto mt-8 flex max-w-[740px] items-center gap-3 rounded-full border border-slate-100 bg-white px-5 py-3.5 shadow-[0_18px_40px_-22px_rgba(15,40,80,.35)] sm:px-7 2xl:py-[18px] 2xl:text-lg"
        >
          <CmsIcon k="AiSeoRankEverywhere__i1" icon={Search} className="h-5 w-5 shrink-0 text-slate-700" />
          <span className="min-w-0 flex-1 truncate text-sm text-slate-800 sm:text-base">
            {reduce ? query : query.slice(0, typed)}
            <span className="ai-anim ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-slate-700" style={{ animation: "aiBlink 1s step-end infinite" }} />
          </span>
          <CmsIcon k="AiSeoRankEverywhere__i2" icon={Mic} className="h-5 w-5 shrink-0 text-slate-700" />
        </motion.div>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] 2xl:mt-12 gap-6 lg:mt-10 xl:grid-cols-[200px_minmax(0,1fr)_210px] xl:gap-14 2xl:grid-cols-[210px_minmax(0,740px)_222px] 2xl:justify-between 2xl:gap-0">
          {/* where we show up */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease }}
            className="relative order-2 xl:order-1"
          >
            <p className="text-caption font-semibold uppercase tracking-[0.14em] text-slate-500">{rich($t("AiSeoRankEverywhere__t10m", "We show up where<br class=\"hidden xl:block\"> your customers search"))}</p>
            <div className="relative mt-4">
            <Spine side="left" />
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-1">
              {CHANNELS.map((c, i) => (
                <motion.li
                  key={c.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease }}
                  className="group relative flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 text-sm text-slate-700 2xl:py-3 2xl:text-[15px] shadow-[0_8px_20px_-16px_rgba(15,40,80,.4)] transition hover:border-teal-200 hover:shadow-[0_12px_24px_-14px_rgba(15,118,110,.4)]"
                >
                  <Logo src={c.logo} className="h-5 w-5 shrink-0" />
                  {c.label}
                  <span className="absolute -right-8 top-1/2 hidden h-px w-8 border-t border-dashed border-teal-400/60 xl:block">
                    <span className="absolute -left-0.5 -top-[3px] h-1.5 w-1.5 rounded-full bg-teal-500" />
                  </span>
                </motion.li>
              ))}
            </ul>
            </div>
          </motion.div>

          {/* results mock */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease }}
            className="order-1 min-w-0 rounded-3xl border border-slate-100 bg-white p-3 shadow-[0_30px_60px_-34px_rgba(15,40,80,.45)] sm:p-4 xl:order-2"
          >
            <div className="flex gap-1 overflow-x-auto border-b border-slate-100 [scrollbar-width:none]">
              {TABS.map((t, i) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => {
                    setTab(i);
                    setAuto(false);
                  }}
                  className={`relative flex shrink-0 items-center gap-2 px-3 py-3 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm ${
                    tab === i ? "text-[#0b1b33]" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Logo src={t.logo} className="h-4 w-4" />
                  {t.label}
                  {tab === i && <motion.span layoutId="ai-rank-tab" className="absolute inset-x-2 -bottom-px h-[2.5px] rounded-full bg-[#0f766e]" />}
                </button>
              ))}
            </div>
            <div className="relative mt-3 min-h-[230px] rounded-2xl border border-slate-50 bg-slate-50/40 p-4 sm:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <TabBody tab={tab} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* what you get */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease }}
            className="relative order-3"
          >
            <p className="text-caption font-semibold uppercase tracking-[0.14em] text-slate-500">{rich($t("AiSeoRankEverywhere__t12m", "More of what<br class=\"hidden xl:block\"> your business needs"))}</p>
            <div className="relative mt-4">
            <Spine side="right" />
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-1">
              {NEEDS.map(({ Icon, label }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease }}
                  className="relative flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3.5 py-3 text-sm text-slate-700 2xl:py-3.5 2xl:text-[15px] shadow-[0_8px_20px_-16px_rgba(15,40,80,.4)] transition hover:border-teal-200"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#0f766e]" strokeWidth={1.8} />
                  {label}
                  <span className="absolute -left-8 top-1/2 hidden h-px w-8 border-t border-dashed border-teal-400/60 xl:block">
                    <span className="absolute -right-0.5 -top-[3px] h-1.5 w-1.5 rounded-full bg-teal-500" />
                  </span>
                </motion.li>
              ))}
            </ul>
            </div>
            <div className="mt-2.5 flex items-end justify-between gap-2 rounded-xl border border-slate-100 bg-white p-3.5 shadow-[0_8px_20px_-16px_rgba(15,40,80,.4)]">
              <p className="text-small text-slate-700">
                {rich($t("AiSeoRankEverywhere__t14", "Sustainable growth that compounds over time."))}</p>
              <Spark className="h-12 w-16 shrink-0" points="0,28 14,24 26,26 40,17 52,20 66,10 78,13 100,1" />
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton href={$t("AiSeoRankEverywhere__href1", "#ai-seo-strategy")} className="sm:min-w-[240px] 2xl:min-w-[310px] 2xl:py-4 2xl:text-[17px]">{$t("AiSeoRankEverywhere__t15", "Get AI SEO Strategy")}</CtaButton>
          <CtaButton variant="ghost" href={$t("AiSeoRankEverywhere__t16", "#how-it-works")} className="sm:min-w-[240px] 2xl:min-w-[280px] 2xl:py-4 2xl:text-[17px]">
            {$t("AiSeoRankEverywhere__t17", "See How It Works")}</CtaButton>
        </div>

        {/* trusted: the same logo bar as the other pages */}
        <div className="mt-8 sm:mt-12">{trustedSlot}</div>
      </Inner>
    </Panel>
  );
}
