"use client";

import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { useFitScale } from "../shared/useFitScale";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html } from "@/components/cms/rich";

/**
 * A live CRM dashboard built in HTML (not a picture). It is drawn on a fixed 760×440 canvas and
 * scaled to fit the blank screen of the hero's frame image, so it stays sharp at every size.
 */
const W = 760;
const H = 440;

const NAVY = "#0b1f3f";
const TEAL = "#0f8a83";

/** Seconds: numbers and charts start once the frame has risen into place. */
const START = 0.8;

const menu__cms = ["Dashboard", "Leads", "Contacts", "Deals", "Activities", "Tasks", "Automation", "Reports", "Settings"];

const kpis__cms = [
  { label: "New Leads", value: "248", change: "↑ 18% vs last month" },
  { label: "Deals in Pipeline", value: "₹24.85 Cr", change: "↑ 22% vs last month" },
  { label: "Won This Month", value: "36", change: "↑ 15% vs last month" },
  { label: "Tasks Due Today", value: "18", change: "● 2 due today" },
];

const pipeline__cms = [
  { stage: "New", count: "48", worth: "₹6.4 Cr", deals: "18 Deals" },
  { stage: "Contacted", count: "62", worth: "₹7.2 Cr", deals: "22 Deals" },
  { stage: "Qualified", count: "36", worth: "₹5.6 Cr", deals: "12 Deals" },
  { stage: "Proposal", count: "28", worth: "₹3.8 Cr", deals: "8 Deals" },
  { stage: "Negotiation", count: "16", worth: "₹1.6 Cr", deals: "6 Deals" },
  { stage: "Won", count: "18", worth: "₹0.85 Cr", deals: "5 Deals" },
];

const leadSources__cms = [
  { label: "Website", percent: 45 },
  { label: "Referral", percent: 25 },
  { label: "Social", percent: 18 },
  { label: "Other", percent: 12 },
];

const activities__cms = [
  { title: "Call with Rohan", time: "Today, 10:30 AM" },
  { title: "Demo scheduled with ABC Corp", time: "Today, 02:00 PM" },
  { title: "Proposal sent to TechNova", time: "Yesterday, 04:15 PM" },
];

const revenue__cms = [
  { month: "Jan", value: 28 },
  { month: "Feb", value: 40 },
  { month: "Mar", value: 36 },
  { month: "Apr", value: 52 },
  { month: "May", value: 47 },
  { month: "Jun", value: 66 },
  { month: "Jul", value: 74 },
  { month: "Aug", value: 92 },
];

const SOURCE_COLOURS = ["#0f8a83", "#2f6fdb", "#38bdf8", "#cbd5e1"];

/* one path per menu entry / pipeline stage, in order */
const MENU_ICONS = [
  "M3 11 12 4l9 7M5 10v10h14V10",
  "M16 19c0-2.8-2.2-5-5-5s-5 2.2-5 5M11 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 8h4M19 6v4",
  "M4 4h16v16H4zM12 12a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8M8 17c.6-2 2.2-3 4-3s3.4 1 4 3",
  "M12 3v18M17 7.5C17 6 15 5 12 5S7.5 6 7.5 8s2 2.8 4.500 3.500 4.500 1.500 4.500 3.500-1.500 3-4.500 3-5-1-5-2.500",
  "M3 12h4l2-6 4 12 2-6h6",
  "M9 11l3 3 8-8M20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10",
  "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100",
  "M5 20V10M12 20V4M19 20v-7",
  "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 4v4M10 10v4M18 16v4",
];
const STAGE_ICONS = [MENU_ICONS[1], "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1", MENU_ICONS[5], "M7 3h8l4 4v14H7zM10 12h6M10 16h6", "M8 12l3 3 5-6M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18", "M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"];

function Icon({ d, size = 12, color = "currentColor", width = 1.8 }: { d: string; size?: number; color?: string; width?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden>
      <path d={d} />
    </svg>
  );
}

/** Counts the first number inside a text up from zero ("₹24.85 Cr" keeps its ₹ and Cr). */
function CountText({ value }: { value: string }) {
  const [progress, setProgress] = useState<number | null>(null);
  const match = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const target = match ? Number(match[2]) : 0;

  useEffect(() => {
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, target, { duration: 1.4, delay: START, ease: "easeOut", onUpdate: setProgress });
    return () => controls.stop();
  }, [target]);

  if (!match || progress === null) return <>{value}</>;
  const decimals = match[2].split(".")[1]?.length ?? 0;
  return (
    <>
      {match[1]}
      {progress.toFixed(decimals)}
      {match[3]}
    </>
  );
}

const card = "rounded-lg bg-white ring-1 ring-slate-200/80 shadow-[0_2px_6px_-3px_rgba(15,35,51,0.15)]";
const cardTitle = "text-[11px] font-bold leading-none";

export default function CustomCrmDashboard() {
  const $t = useCmsText();
  const menu = useCmsData("CustomCrmDashboard__menu", menu__cms);
  const kpis = useCmsData("CustomCrmDashboard__kpis", kpis__cms);
  const pipeline = useCmsData("CustomCrmDashboard__pipeline", pipeline__cms);
  const leadSources = useCmsData("CustomCrmDashboard__leadSources", leadSources__cms);
  const activities = useCmsData("CustomCrmDashboard__activities", activities__cms);
  const revenue = useCmsData("CustomCrmDashboard__revenue", revenue__cms);
  const { ref, scale } = useFitScale(W);

  const totalShare = leadSources.reduce((sum, s) => sum + (s.percent || 0), 0) || 1;
  const topRevenue = Math.max(1, ...revenue.map((r) => r.value || 0));

  return (
    <div ref={ref} className="h-full w-full overflow-hidden">
      <div
        className="flex origin-top-left select-none overflow-hidden rounded-[10px] bg-[#f4f7fb] text-left"
        style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden", color: NAVY }}
      >
        {/* sidebar */}
        <aside className="flex w-[126px] shrink-0 flex-col px-2 py-3" style={{ background: `linear-gradient(180deg, ${NAVY}, #071530)` }}>
          <div className="mb-3 flex items-center gap-1.5 px-1.5 text-[12.5px] font-extrabold tracking-wide text-white">
            {html($t("CustomCrmDashboard__t1", "PROMANAGE"))}
          </div>
          <ul className="flex flex-col gap-[3px]">
            {menu.map((item, i) => (
              <li
                key={`${item}-${i}`}
                className={`flex h-[29px] items-center gap-2 rounded-md px-2 text-[10.5px] font-medium transition-colors ${i === 0 ? "text-white" : "text-slate-300 hover:bg-white/10"}`}
                style={i === 0 ? { backgroundColor: TEAL } : undefined}
              >
                <Icon d={MENU_ICONS[i % MENU_ICONS.length]} />
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5">
          {/* top bar */}
          <div className="flex h-[28px] shrink-0 items-center gap-2.5">
            <p className="text-[15px] font-extrabold">{html($t("CustomCrmDashboard__t2", "Dashboard"))}</p>
            <div className="ml-auto flex h-[25px] w-[190px] items-center gap-1.5 rounded-md bg-white px-2 text-[10px] text-slate-400 ring-1 ring-slate-200">
              <Icon d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M20 20l-4-4" size={11} />
              <span className="truncate">{html($t("CustomCrmDashboard__t3", "Search anything..."))}</span>
            </div>
            <span className="relative text-slate-500">
              <Icon d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4" size={15} />
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
            </span>
            <span className="text-slate-500">
              <Icon d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" size={14} />
            </span>
            <span className="flex h-[25px] w-[25px] items-center justify-center rounded-full text-[9px] font-bold text-white ring-2 ring-white" style={{ background: "linear-gradient(135deg, #14b8a6, #2f6fdb)" }}>
              {html($t("CustomCrmDashboard__t4", "AK"))}
            </span>
          </div>

          {/* headline numbers */}
          <div className="grid h-[70px] shrink-0 grid-cols-4 gap-2">
            {kpis.slice(0, 4).map((k, i) => (
              <div key={`${k.label}-${i}`} className={`${card} flex flex-col justify-center px-2.5`}>
                <p className="truncate text-[10px] font-medium text-slate-500">{k.label}</p>
                <p className="mt-0.5 text-[19px] font-extrabold leading-tight tabular-nums">
                  <CountText value={k.value} />
                </p>
                <p className={`truncate text-[9px] font-semibold ${i === 3 ? "text-rose-500" : "text-emerald-600"}`}>{k.change}</p>
              </div>
            ))}
          </div>

          {/* sales pipeline */}
          <div className={`${card} h-[146px] shrink-0 px-2.5 py-2`}>
            <p className={cardTitle}>{html($t("CustomCrmDashboard__t5", "Sales Pipeline"))}</p>
            <div className="relative mt-2 grid grid-flow-col auto-cols-fr gap-1.5">
              <span className="absolute left-[8%] right-[8%] top-[41px] h-[2px] bg-slate-200" />
              <motion.span
                className="absolute left-[8%] right-[8%] top-[41px] h-[2px] origin-left"
                style={{ backgroundColor: TEAL }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.6, delay: START, ease: "easeInOut" }}
              />
              {pipeline.slice(0, 6).map((p, i) => (
                <div key={`${p.stage}-${i}`} className="relative flex min-w-0 flex-col items-center">
                  <p className="max-w-full truncate text-[9.5px] font-medium text-slate-500">{p.stage}</p>
                  <p className="text-[12px] font-extrabold leading-tight tabular-nums">
                    <CountText value={p.count} />
                  </p>
                  <motion.span
                    className="mt-1 flex h-[22px] w-[22px] items-center justify-center rounded-full text-white ring-[3px] ring-white"
                    style={{ backgroundColor: TEAL }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: START + i * 0.25, type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <Icon d={STAGE_ICONS[i % STAGE_ICONS.length]} size={11} width={2.2} />
                  </motion.span>
                  <div className="mt-2 w-full rounded-md bg-slate-50 py-1.5 text-center ring-1 ring-slate-200/80 transition-colors hover:bg-teal-50">
                    <p className="truncate text-[11px] font-extrabold leading-tight">{p.worth}</p>
                    <p className="truncate text-[9px] text-slate-500">{p.deals}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* bottom row */}
          <div className="grid min-h-0 flex-1 grid-cols-[1.25fr_1.25fr_1.3fr] gap-2">
            <div className={`${card} flex min-w-0 flex-col px-2.5 py-2`}>
              <p className={cardTitle}>{html($t("CustomCrmDashboard__t6", "Lead Source"))}</p>
              <div className="flex flex-1 items-center gap-1.5">
                <svg viewBox="0 0 42 42" className="h-[62px] w-[62px] shrink-0 -rotate-90" aria-hidden>
                  <circle cx="21" cy="21" r="15.915" fill="none" stroke="#eef2f7" strokeWidth="8" />
                  {leadSources.map((s, i) => {
                    const share = (s.percent / totalShare) * 100;
                    const before = (leadSources.slice(0, i).reduce((sum, x) => sum + x.percent, 0) / totalShare) * 100;
                    return (
                      <motion.circle
                        key={`${s.label}-${i}`}
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="none"
                        stroke={SOURCE_COLOURS[i % SOURCE_COLOURS.length]}
                        strokeWidth="8"
                        strokeDashoffset={-before}
                        initial={{ strokeDasharray: "0 100" }}
                        animate={{ strokeDasharray: `${share} ${100 - share}` }}
                        transition={{ duration: 0.7, delay: START + i * 0.2, ease: "easeOut" }}
                      />
                    );
                  })}
                </svg>
                <ul className="flex min-w-0 flex-1 flex-col gap-1.5">
                  {leadSources.map((s, i) => (
                    <li key={`${s.label}-${i}`} className="flex items-center gap-1 text-[9px] text-slate-600">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: SOURCE_COLOURS[i % SOURCE_COLOURS.length] }} />
                      <span className="truncate">{s.label}</span>
                      <span className="ml-auto font-bold">{s.percent}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={`${card} flex min-w-0 flex-col px-2.5 py-2`}>
              <div className="flex items-center justify-between">
                <p className={cardTitle}>{html($t("CustomCrmDashboard__t7", "Recent Activities"))}</p>
                <span className="text-[9px] font-bold" style={{ color: TEAL }}>
                  {html($t("CustomCrmDashboard__t8", "View All"))}
                </span>
              </div>
              <ul className="mt-1 flex flex-1 flex-col justify-around">
                {activities.slice(0, 3).map((a, i) => (
                  <motion.li
                    key={`${a.title}-${i}`}
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: START + 0.4 + i * 0.3, duration: 0.4 }}
                  >
                    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-teal-50" style={{ color: TEAL }}>
                      <Icon d={STAGE_ICONS[[1, 2, 3][i % 3]]} size={11} width={2} />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate text-[9.5px] font-bold">{a.title}</span>
                      <span className="block truncate text-[8.5px] text-slate-500">{a.time}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className={`${card} flex min-w-0 flex-col px-2.5 py-2`}>
              <div className="flex items-start justify-between gap-1">
                <p className={cardTitle}>{html($t("CustomCrmDashboard__t9", "Revenue Overview"))}</p>
                <div className="text-right leading-tight">
                  <p className="text-[12px] font-extrabold tabular-nums">
                    <CountText value={$t("CustomCrmDashboard__t10", "₹14.85 Cr")} />
                  </p>
                  <p className="text-[8px] text-slate-500">{html($t("CustomCrmDashboard__t11", "Total Revenue"))}</p>
                  <p className="text-[8px] font-bold text-emerald-600">{html($t("CustomCrmDashboard__t12", "↑ 22% vs last month"))}</p>
                </div>
              </div>
              <div className="mt-1 flex min-h-0 flex-1 items-end gap-[5px]">
                {revenue.map((r, i) => (
                  <div key={`${r.month}-${i}`} className="group flex h-full min-w-0 flex-1 flex-col justify-end">
                    <div className="flex min-h-0 flex-1 items-end">
                      <motion.span
                        className="block w-full rounded-t-[3px] transition-[filter] group-hover:brightness-110"
                        style={{ background: "linear-gradient(180deg, #22b8b0, #0f6f8a)" }}
                        initial={{ height: "0%" }}
                        animate={{ height: `${(r.value / topRevenue) * 100}%` }}
                        transition={{ duration: 0.8, delay: START + i * 0.09, ease: "easeOut" }}
                      />
                    </div>
                    <span className="mt-0.5 truncate text-center text-[8px] text-slate-500">{r.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
