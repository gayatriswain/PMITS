"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChartNoAxesCombined, Code2, FilePenLine, FileSearch, Globe, Waypoints } from "lucide-react";
import { H2, Hl, Pill, ease, Inner, Panel } from "../shared/AiSeoShared";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";

const AGENTS__cms = [
  { Icon: FileSearch, title: "Search Intelligence", text: "Finds how your customers search and what AI shows.", tone: "teal" },
  { Icon: FilePenLine, title: "Content Intelligence", text: "Creates content that ranks, engages and gets referenced by AI.", tone: "violet" },
  { Icon: Globe, title: "GEO & AI Visibility", text: "Optimizes for AI Overviews, ChatGPT, Gemini, Perplexity and more.", tone: "blue" },
  { Icon: Code2, title: "Technical Intelligence", text: "Improves speed, structure, indexing and overall site performance.", tone: "orange" },
  { Icon: Waypoints, title: "Entity Intelligence", text: "Builds strong entities so AI understands, trusts and recommends your brand.", tone: "teal" },
  { Icon: ChartNoAxesCombined, title: "Performance Intelligence", text: "Continuously learns, tests and adapts for better rankings and growth.", tone: "violet" },
] as const;

const TONE = {
  teal: { bg: "bg-teal-50", fg: "text-teal-600", dot: "bg-teal-500", chip: "bg-teal-50 text-teal-700" },
  violet: { bg: "bg-violet-50", fg: "text-violet-600", dot: "bg-violet-500", chip: "bg-violet-50 text-violet-700" },
  blue: { bg: "bg-sky-50", fg: "text-sky-600", dot: "bg-sky-500", chip: "bg-sky-50 text-sky-700" },
  orange: { bg: "bg-orange-50", fg: "text-orange-500", dot: "bg-orange-500", chip: "bg-orange-50 text-orange-600" },
};

/* ------------------------------- connector pointers (lg+) ------------------------------- */

/** x of card i's centre: six equal cards with a 12px gap between them. */
const centre = (i: number) => `calc((100% - 60px) / 6 * ${i + 0.5} + ${12 * i}px)`;

/** Which cards each bracket joins, and how far (px) its bar sits from the cards. */
const LINKS = [
  { from: 0, to: 2, reach: 18 },
  { from: 1, to: 4, reach: 28 },
  { from: 3, to: 5, reach: 18 },
];

/** Rounded brackets above / below the cards, a ring where each line meets a card and a pulse running along it. */
function Pointers({ flip = false }: { flip?: boolean }) {
  const reduce = useReducedMotion();
  const edge = flip ? "top" : "bottom"; // the side that touches the cards
  return (
    <div className="relative z-10 hidden h-8 lg:block" aria-hidden>
      {LINKS.map(({ from, to, reach }, i) => (
        <span
          key={from}
          className={`absolute border-x-[1.5px] border-sky-300/70 ${flip ? "top-0 rounded-b-xl border-b-[1.5px]" : "bottom-0 rounded-t-xl border-t-[1.5px]"}`}
          style={{ left: centre(from), width: `calc((100% - 60px) / 6 * ${to - from} + ${12 * (to - from)}px)`, height: reach }}
        >
          {!reduce && (
            <motion.span
              className={`absolute h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sky-500 shadow-[0_0_8px_2px_rgba(56,189,248,0.7)] ${flip ? "-bottom-[4px]" : "-top-[4px]"}`}
              initial={{ left: "4%", opacity: 0 }}
              animate={{ left: ["4%", "96%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.8, delay: i * 0.7 + (flip ? 0.35 : 0), repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
            />
          )}
        </span>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="absolute h-[11px] w-[11px] -translate-x-1/2 rounded-full border-2 border-sky-300 bg-white"
          style={{ left: centre(i), [edge]: -5.5 }}
        />
      ))}
    </div>
  );
}

export default function AiSeoTeam() {
  const $t = useCmsText();
  const AGENTS = useCmsData("AiSeoTeam__AGENTS", AGENTS__cms);
  return (
    <Panel id="how-it-works" inner="!bg-white">
      <Inner className="py-8 sm:py-10 lg:py-12 2xl:py-14">
        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-6 2xl:grid-cols-[minmax(0,470px)_1fr] 2xl:gap-2">
            {/* robot */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease }}
              className="relative mx-auto w-full max-w-[360px] lg:-my-6 lg:-ml-6 lg:max-w-none 2xl:-ml-10"
            >
              <div className="relative aspect-square">
                <Image src={$t("AiSeoTeam__robot", "/ai-seo/robot-point.webp")} alt={$t("AiSeoTeam__t1", "AI SEO agent robot pointing at its team")} fill sizes="(min-width:1536px) 480px, 360px" className="ai-float object-contain mix-blend-multiply" />
              </div>
              <div className="absolute -top-2 right-0 hidden rotate-[-8deg] font-[cursive] text-[15px] leading-tight text-blue-600 sm:block lg:-right-6 lg:-top-6">
                {html($t("AiSeoTeam__t2", "Multiple AI specialists."))}<br /> {html($t("AiSeoTeam__t3", "One goal – Your Growth."))}<svg viewBox="0 0 40 30" className="ml-2 mt-1 h-7 w-9 text-blue-500" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                  <path d="M30 2C30 16 20 24 6 24M6 24l7-5M6 24l7 4" />
                </svg>
              </div>
            </motion.div>

            {/* copy + agents */}
            <div className="min-w-0">
              <Pill>{$t("AiSeoTeam__t4", "How It Works")}</Pill>
              <H2 className="mt-4">
                {$t("AiSeoTeam__t5", "How Your ")}<Hl>{$t("AiSeoTeam__t6", "AI SEO")}</Hl> {$t("AiSeoTeam__t7", "Team Works")}</H2>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1, ease }}
                className="text-body mt-4 max-w-xl text-slate-600"
              >
                {rich($t("AiSeoTeam__t8", "Our AI SEO Agent coordinates multiple AI specialists 24/7 to analyze, optimize and grow your visibility across every search experience."))}</motion.p>

              <div className="mt-6">
                <Pointers />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3">
                  {AGENTS.map(({ Icon, title, text, tone }, i) => {
                    const t = TONE[tone];
                    return (
                      <motion.div
                        key={title}
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ delay: i * 0.09, duration: 0.6, ease }}
                        className="group relative flex flex-col items-center rounded-2xl border border-slate-100 bg-white px-2.5 pb-5 pt-6 text-center shadow-[0_18px_36px_-22px_rgba(15,40,80,.35)] transition duration-300 hover:border-sky-200 hover:shadow-[0_22px_40px_-22px_rgba(15,118,110,.45)]"
                      >
                        <span className={`relative flex h-14 w-14 items-center justify-center rounded-full ${t.bg} ${t.fg}`}>
                          <span className={`ai-anim absolute inset-0 rounded-full ${t.bg}`} style={{ animation: `aiPing 2.6s ease-out ${i * 0.35}s infinite` }} />
                          <Icon className="relative h-7 w-7" strokeWidth={1.7} />
                        </span>
                        <h3 className="mx-auto mt-4 flex min-h-[2.5em] max-w-[11ch] items-center justify-center text-balance text-[15px] font-bold leading-tight text-[#0b1b33]">{title}</h3>
                        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-slate-600">{text}</p>
                        <span className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14.5px] font-semibold ${t.chip}`}>
                          <span className={`ai-anim h-2 w-2 rounded-full ${t.dot}`} style={{ animation: "aiBlink 1.6s ease-in-out infinite" }} />
                          {html($t("AiSeoTeam__t9", "Active"))}</span>
                      </motion.div>
                    );
                  })}
                </div>
                <Pointers flip />
              </div>
            </div>
          </div>
        </div>
      </Inner>
    </Panel>
  );
}
