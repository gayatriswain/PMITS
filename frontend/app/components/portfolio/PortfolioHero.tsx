"use client";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import Container from "../shared/Container";
import { useFitScale } from "../shared/useFitScale";
import { DRAWN_SCREENS, tintOf, wallProjects, type HeroProject } from "./heroProjects";
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

export type { HeroProject };

const NAVY = "#0f2340";
const TEAL = "#0d7d71";
const TEAL_TEXT = "#0d9488";
const EASE = [0.22, 1, 0.36, 1] as const;

const PortfolioStage3D = dynamic(() => import("./PortfolioStage3D"), {
  ssr: false,
});

type ScreenEntry = {
  id: string;
  title: string;
  href: string;
  tint: string;
  render: () => React.ReactNode;
};

/* -------------------------------------------------------------------------- */
/*  9 Flagship Showcase Screens (starts centered on Praxis Tracker)           */
/* -------------------------------------------------------------------------- */

function GvsScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col bg-white p-3 text-left">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="grid h-4 w-4 place-items-center rounded-full bg-[#0d7d71] text-[8px] font-black text-white">{html($t("PortfolioHero__t1", "G"))}</span>
          <span className="text-[10px] font-extrabold tracking-tight text-[#0f2340]">{html($t("PortfolioHero__t2", "GVS"))}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[6px] font-medium text-slate-400">
          <span>{html($t("PortfolioHero__t3", "Home"))}</span>
          <span>{html($t("PortfolioHero__t4", "About"))}</span>
          <span>{html($t("PortfolioHero__t5", "Services"))}</span>
          <span className="rounded-full bg-[#0d7d71] px-2 py-0.5 font-semibold text-white">{html($t("PortfolioHero__t6", "Get Started"))}</span>
        </div>
      </div>

      <div className="mt-2 grid flex-1 grid-cols-[1.08fr_0.92fr] items-center gap-2">
        <div>
          <p className="text-[11.5px] font-extrabold leading-[1.12] text-[#0f2340]">{rich($t("PortfolioHero__t7m", "Genuine<br>Verification<br>Services"))}</p>
          <p className="mt-1.5 text-[6.5px] leading-[1.35] text-slate-500">
            {html($t("PortfolioHero__t10", "Verification and background screening solutions for individuals and businesses."))}</p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#0d7d71] px-2.5 py-1 text-[6px] font-semibold text-white">
            {html($t("PortfolioHero__t11", "Get Started →"))}</span>
        </div>

        <div className="relative h-full overflow-hidden rounded-lg bg-gradient-to-br from-[#fef3c7] via-[#e0f2fe] to-[#bae6fd]">
          <svg viewBox="0 0 120 130" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="gvs-glass-3d" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e3a5f" />
                <stop offset="55%" stopColor="#2b5876" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <polygon points="32,125 32,28 84,12 84,125" fill="url(#gvs-glass-3d)" />
            <polygon points="84,125 84,12 115,32 115,125" fill="#0f2340" opacity="0.88" />
            {[30, 46, 62, 78, 94, 110].map((yy) => (
              <line key={yy} x1="34" y1={yy} x2="82" y2={yy - 6} stroke="#93c5fd" strokeWidth="1" strokeOpacity="0.45" />
            ))}
            {[46, 60, 72].map((xx) => (
              <line key={xx} x1={xx} y1="16" x2={xx} y2="125" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.25" />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

function DiasporaHeartScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col items-center bg-gradient-to-b from-[#fff5f7] via-[#ffecef] to-[#ffe1e8] p-3">
      <div className="flex items-center gap-1.5">
        <span className="grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[8px] text-white">♥</span>
        <span className="text-[10px] font-bold tracking-tight text-[#0f2340]">{html($t("PortfolioHero__t12", "DiasporaHeart"))}</span>
      </div>

      <div className="relative mt-2 flex flex-1 w-full items-center justify-center">
        <div className="absolute right-3 top-2 flex h-[112px] w-[66px] rotate-[6deg] flex-col items-center justify-between rounded-xl border-[3px] border-slate-800 bg-gradient-to-b from-rose-200 to-rose-400 p-2 shadow-md">
          <div className="h-1 w-5 rounded-full bg-slate-800/30" />
          <div className="grid h-8 w-8 place-items-center rounded-full bg-white text-rose-500 shadow-sm text-xs">♥</div>
          <div className="h-1.5 w-8 rounded-full bg-white/60" />
        </div>
        <div className="relative z-10 -ml-6 flex h-[120px] w-[72px] -rotate-[4deg] flex-col overflow-hidden rounded-xl border-[3px] border-slate-900 bg-white shadow-xl">
          <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-amber-100 to-rose-100 p-1.5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-rose-400 to-amber-300 text-base text-white shadow">
              ☺
            </span>
            <span className="mt-1 text-[6.5px] font-bold text-[#0f2340]">{html($t("PortfolioHero__t13", "Amara, 27"))}</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-white py-1">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-slate-100 text-[8px] text-slate-400">×</span>
            <span className="grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[8px] text-white shadow">♥</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LifeStrongCrmScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col bg-[#f7fcfa] p-2.5 text-left">
      <div className="flex items-center gap-1.5 border-b border-emerald-100 pb-1.5">
        <span className="grid h-4 w-4 place-items-center rounded bg-[#0d9488] text-[9px] font-black text-white">+</span>
        <span className="text-[9.5px] font-bold text-[#0f2340]">{html($t("PortfolioHero__t14", "LifeStrong CRM"))}</span>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-[0.34fr_1fr] gap-2">
        <div className="space-y-1.5 rounded-lg bg-[#0d6e62] p-1.5">
          {[1, 2, 3, 4, 5].map((r) => (
            <div key={r} className={`h-2 rounded ${r === 1 ? "bg-white/40" : "bg-white/15"}`} />
          ))}
        </div>
        <div className="flex flex-col gap-1.5 rounded-lg border border-emerald-100 bg-white p-2">
          <div className="flex gap-1.5">
            <span className="h-4 flex-1 rounded bg-emerald-50" />
            <span className="h-4 flex-1 rounded bg-teal-50" />
            <span className="h-4 flex-1 rounded bg-slate-50" />
          </div>
          <div className="grid flex-1 grid-cols-4 gap-1 pt-1">
            {Array.from({ length: 12 }).map((_, idx) => (
              <span
                key={idx}
                className={`rounded-sm ${
                  idx % 5 === 0 ? "bg-[#0d9488]/25" : idx % 3 === 0 ? "bg-emerald-50" : "bg-slate-100/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PraxisTrackerScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col bg-white p-2.5 text-left">
      <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
        <span className="grid h-4 w-4 place-items-center rounded bg-[#0d7d71] text-[9px] font-black text-white">{html($t("PortfolioHero__t15", "P"))}</span>
        <span className="text-[9.5px] font-bold text-[#0f2340]">{html($t("PortfolioHero__t16", "Praxis Tracker"))}</span>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-[0.32fr_1fr] gap-2">
        <div className="space-y-1.5 rounded-lg bg-[#162b40] p-1.5">
          {[1, 2, 3, 4, 5].map((r) => (
            <div key={r} className={`h-1.5 rounded ${r === 2 ? "bg-[#14b8a6]" : "bg-white/20"}`} />
          ))}
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-slate-100 bg-slate-50/60 p-2">
          {[
            { w: "68%", ml: "0%", c: "bg-[#0d9488]" },
            { w: "54%", ml: "22%", c: "bg-sky-500" },
            { w: "75%", ml: "12%", c: "bg-[#0f2340]" },
            { w: "45%", ml: "38%", c: "bg-teal-400" },
            { w: "60%", ml: "28%", c: "bg-emerald-500" },
          ].map((bar, i) => (
            <div key={i} className="h-2.5 w-full rounded-full bg-white p-0.5 shadow-2xs">
              <div className={`h-full rounded-full ${bar.c}`} style={{ width: bar.w, marginLeft: bar.ml }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MedidocXScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col bg-[#f8faff] p-2.5 text-left">
      <div className="flex items-center gap-1.5 border-b border-indigo-100 pb-1.5">
        <span className="grid h-4 w-4 place-items-center rounded-full bg-indigo-600 text-[9px] font-black text-white">+</span>
        <span className="text-[9.5px] font-bold text-[#0f2340]">{html($t("PortfolioHero__t17", "MedidocX"))}</span>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-[0.28fr_0.8fr_0.55fr] gap-1.5">
        <div className="space-y-1.5 rounded-lg bg-indigo-600 p-1.5">
          {[1, 2, 3, 4].map((r) => (
            <div key={r} className="h-1.5 rounded bg-white/30" />
          ))}
        </div>
        <div className="space-y-1.5 rounded-lg border border-indigo-100 bg-white p-1.5">
          {[1, 2, 3, 4].map((r) => (
            <div key={r} className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-100" />
              <span className="h-2 flex-1 rounded bg-slate-100" />
            </div>
          ))}
        </div>
        <div className="grid place-items-center rounded-lg border border-sky-100 bg-sky-50/70 p-1">
          <svg viewBox="0 0 40 70" className="h-16 w-9 text-indigo-400/80" fill="currentColor">
            <circle cx="20" cy="11" r="6" />
            <path d="M12 20c0-2 3-3 8-3s8 1 8 3l2 22h-4l-1-12v28h-4V40h-2v18h-4V30l-1 12h-4l2-22z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function SilverWaterScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col bg-white p-2.5 text-left">
      <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
        <span className="text-[7px] text-slate-400">☰</span>
        <div className="flex items-center gap-1">
          <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#0f2340] text-[7px] text-white">💧</span>
          <span className="text-[9.5px] font-bold tracking-tight text-[#0f2340]">{html($t("PortfolioHero__t18", "Silver Water"))}</span>
        </div>
        <span className="text-[7px] text-slate-400">🛒</span>
      </div>

      <div className="relative mt-2 flex flex-1 flex-col items-center justify-end overflow-hidden rounded-xl bg-gradient-to-b from-[#ebe4da] via-[#dfd5c7] to-[#cfc2b1] pb-3">
        <div className="h-14 w-5 rounded-t-md rounded-b-sm bg-gradient-to-r from-slate-300 via-white to-slate-400 shadow-lg">
          <div className="mx-auto -mt-2 h-2 w-3 rounded-t bg-slate-700" />
        </div>
        <div className="mt-0.5 h-4 w-24 rounded bg-gradient-to-b from-[#cbbda9] to-[#b5a48c] shadow" />
      </div>
    </div>
  );
}

function AnalyticsDashboardScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full overflow-hidden rounded-[14px] bg-[#f8fafc] text-left">
      <div className="flex w-[22%] flex-col gap-2 bg-[#162b40] p-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#14b8a6]" />
        {[1, 2, 3, 4, 5].map((r) => (
          <div key={r} className={`h-2 rounded ${r === 1 ? "bg-white/35" : "bg-white/12"}`} />
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10.5px] font-extrabold text-[#0f2340]">{html($t("PortfolioHero__t19", "Dashboard"))}</span>
          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[6.5px] font-bold text-[#0d9488]">{html($t("PortfolioHero__t20", "+28.4%"))}</span>
        </div>

        <div className="grid flex-1 grid-cols-[1.45fr_0.85fr] gap-2">
          <div className="flex items-end rounded-lg border border-slate-100 bg-white p-1.5">
            <svg viewBox="0 0 140 60" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="dash-area-3d" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0d9488" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 44 C20 30, 35 48, 55 32 C72 18, 92 38, 110 20 C122 10, 132 18, 140 12 L140 60 L0 60 Z"
                fill="url(#dash-area-3d)"
              />
              <path
                d="M0 44 C20 30, 35 48, 55 32 C72 18, 92 38, 110 20 C122 10, 132 18, 140 12"
                fill="none"
                stroke="#0d9488"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          <div className="grid place-items-center rounded-lg border border-slate-100 bg-white p-1.5">
            <svg viewBox="0 0 40 40" className="h-11 w-11">
              <circle cx="20" cy="20" r="14" fill="none" stroke="#e2e8f0" strokeWidth="5" />
              <circle
                cx="20"
                cy="20"
                r="14"
                fill="none"
                stroke="#0d9488"
                strokeWidth="5"
                strokeDasharray="62 88"
                strokeLinecap="round"
                transform="rotate(-90 20 20)"
              />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <div className="flex h-5 items-center gap-1.5 rounded-lg border border-slate-100 bg-white px-2">
            <span className="h-2 w-2 rounded-full bg-[#0d9488]" />
            <span className="h-1.5 flex-1 rounded bg-slate-200" />
          </div>
          <div className="flex h-5 items-center gap-1.5 rounded-lg border border-slate-100 bg-white px-2">
            <span className="h-2 w-2 rounded-full bg-[#0f2340]" />
            <span className="h-1.5 flex-1 rounded bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}

function EduClimbScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col bg-[#f5fbf9] p-2.5 text-left">
      <div className="flex items-center justify-between border-b border-emerald-100 pb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="grid h-4 w-4 place-items-center rounded bg-emerald-600 text-[8px] font-black text-white">{html($t("PortfolioHero__t21", "E"))}</span>
          <span className="text-[9.5px] font-bold text-[#0f2340]">{html($t("PortfolioHero__t22", "EduClimb LMS"))}</span>
        </div>
        <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[6px] font-bold text-emerald-800">{html($t("PortfolioHero__t23", "Active"))}</span>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-2 gap-2">
        <div className="flex flex-col justify-between rounded-lg bg-white p-2 shadow-2xs ring-1 ring-emerald-100">
          <span className="text-[7px] font-bold text-[#0f2340]">{html($t("PortfolioHero__t24", "Course Progress"))}</span>
          <div className="space-y-1.5">
            <div className="h-2 rounded-full bg-emerald-100">
              <div className="h-full w-4/5 rounded-full bg-[#0d9488]" />
            </div>
            <div className="h-2 rounded-full bg-emerald-100">
              <div className="h-full w-3/5 rounded-full bg-sky-500" />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg bg-gradient-to-br from-[#0d7d71] to-[#0f2340] p-2 text-white">
          <span className="text-[14px] font-extrabold leading-none">98%</span>
          <span className="mt-1 text-[6px] uppercase tracking-wider text-emerald-200">{html($t("PortfolioHero__t25", "Completion"))}</span>
        </div>
      </div>
    </div>
  );
}

function VeloreCommerceScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full w-full flex-col bg-[#fdfbf7] p-2.5 text-left">
      <div className="flex items-center justify-between border-b border-amber-100 pb-1.5">
        <span className="text-[9.5px] font-extrabold tracking-wide text-[#0f2340]">{html($t("PortfolioHero__t26", "VELORE"))}</span>
        <span className="rounded-full bg-[#0f2340] px-2 py-0.5 text-[6px] font-semibold text-white">{html($t("PortfolioHero__t27", "Shop New"))}</span>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-[1fr_0.9fr] gap-2">
        <div className="flex flex-col justify-center">
          <p className="text-[10px] font-extrabold leading-tight text-[#0f2340]">{html($t("PortfolioHero__t28", "Crafted Home Collection"))}</p>
          <p className="mt-1 text-[6px] text-slate-500">{html($t("PortfolioHero__t29", "Bespoke storefront built for global luxury conversion."))}</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200" />
      </div>
    </div>
  );
}

const SCREEN_LIST: ScreenEntry[] = [
  { id: "gvs", title: "Genuine Verification Services", href: "#portfolio-grid", tint: "rgba(13,125,113,0.18)", render: () => <GvsScreen /> },
  { id: "diasporaheart", title: "DiasporaHeart Mobile App", href: "#portfolio-grid", tint: "rgba(244,63,94,0.18)", render: () => <DiasporaHeartScreen /> },
  { id: "lifestrong", title: "LifeStrong CRM", href: "#portfolio-grid", tint: "rgba(13,148,136,0.18)", render: () => <LifeStrongCrmScreen /> },
  { id: "praxis", title: "Praxis Tracker", href: "#portfolio-grid", tint: "rgba(15,35,64,0.16)", render: () => <PraxisTrackerScreen /> },
  { id: "medidocx", title: "MedidocX", href: "#portfolio-grid", tint: "rgba(79,70,229,0.18)", render: () => <MedidocXScreen /> },
  { id: "silverwater", title: "Silver Water", href: "#portfolio-grid", tint: "rgba(181,164,140,0.22)", render: () => <SilverWaterScreen /> },
  { id: "analytics", title: "Enterprise Analytics Dashboard", href: "#portfolio-grid", tint: "rgba(13,148,136,0.2)", render: () => <AnalyticsDashboardScreen /> },
  { id: "educlimb", title: "EduClimb LMS", href: "#portfolio-grid", tint: "rgba(16,185,129,0.18)", render: () => <EduClimbScreen /> },
  { id: "velore", title: "Velore Luxury eCommerce", href: "#portfolio-grid", tint: "rgba(217,119,6,0.16)", render: () => <VeloreCommerceScreen /> },
];

/* -------------------------------------------------------------------------- */
/*  Continuous 3D Concave Amphitheater Math (exact keystone curve & motion)   */
/* -------------------------------------------------------------------------- */

/** A featured project without a drawn screen: its image, with its name on a chip. */
function ImageScreen({ src, title, accent }: { src: string; title: string; accent?: string }) {
  return (
    <div className="relative h-full w-full bg-slate-100">
      <Image src={src} alt={title} fill sizes="320px" unoptimized={/^https?:\/\//.test(src)} className="object-cover" />
      <span className="absolute left-2 top-2 inline-flex max-w-[85%] items-center gap-1.5 truncate rounded-full bg-white/95 px-2 py-1 text-[9px] font-bold text-[#0f2340] shadow-sm">
        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: accent || "#0d9488" }} />
        {title}
      </span>
    </div>
  );
}

/** Screens of the hero: the featured projects (drawn screen when the design has one), else the designed set. */
function heroScreens(projects: HeroProject[] | undefined): ScreenEntry[] {
  const wall = wallProjects(projects, SCREEN_LIST.length);
  if (!wall.length) return SCREEN_LIST;
  return wall.map((p, i) => {
    const drawn = DRAWN_SCREENS[p.slug] && SCREEN_LIST.find((s) => s.id === DRAWN_SCREENS[p.slug].screen);
    const base = { id: `${p.slug}-${i}`, title: p.name, href: `/portfolio/${p.slug}` };
    if (drawn) return { ...drawn, ...base, tint: p.accent ? tintOf(p.accent) : drawn.tint };
    return { ...base, tint: tintOf(p.accent, 0.2), render: () => <ImageScreen src={p.image!} title={p.name} accent={p.accent} /> };
  });
}

const STAGE = { w: 1440, h: 360 };
const CARD_BASE = { w: 224, h: 188 };
const INITIAL_PHASE = 3; // Starts at index 3 (Praxis Tracker dead center -> GVS..Dashboard exact layout)
const GLIDE_SPEED = 0.34; // slots/sec smooth showroom sweep

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function concaveAt(index: number, phase: number, total: number) {
  let d = ((index - phase) % total + total) % total;
  if (d > total / 2) d -= total;

  const a = Math.abs(d);
  const dir = d < 0 ? -1 : 1;

  let absX = 0;
  let cy = 200;
  let scale = 0.64;
  let absRot = 0;
  let opacity = 1;

  if (a <= 1) {
    const t = a;
    absX = lerp(0, 162, t);
    cy = lerp(200, 195, t);
    scale = lerp(0.64, 0.72, t);
    absRot = lerp(0, 14, t);
  } else if (a <= 2) {
    const t = a - 1;
    absX = lerp(162, 352, t);
    cy = lerp(195, 187, t);
    scale = lerp(0.72, 0.81, t);
    absRot = lerp(14, 26, t);
  } else if (a <= 3) {
    const t = a - 2;
    absX = lerp(352, 584, t);
    cy = lerp(187, 174, t);
    scale = lerp(0.81, 0.9, t);
    absRot = lerp(26, 37, t);
  } else {
    // Beyond ±3: glides cleanly past outer stage border and fades out smoothly so wrapping is invisible
    const maxD = Math.max(4, total / 2);
    const t = Math.min(1, (a - 3) / (maxD - 3));
    absX = lerp(584, 910, t);
    cy = lerp(174, 152, t);
    scale = lerp(0.9, 1.02, t);
    absRot = lerp(37, 46, t);
    opacity = Math.max(0, 1 - t * 2.4);
  }

  const x = STAGE.w / 2 + dir * absX - CARD_BASE.w / 2;
  const y = cy - CARD_BASE.h / 2;
  const rotateY = -dir * absRot; // left cards (+) angle inward, right cards (-) angle inward
  const zIndex = Math.round(10 + Math.min(4.2, a) * 14);
  const pointerEvents = opacity > 0.35 ? "auto" : "none";

  return { x, y, scale, rotateY, opacity, zIndex, pointerEvents };
}

function ConcaveScreenCard({
  item,
  index,
  total,
  phase,
}: {
  item: ScreenEntry;
  index: number;
  total: number;
  phase: MotionValue<number>;
}) {
  const x = useTransform(phase, (p) => concaveAt(index, p, total).x);
  const y = useTransform(phase, (p) => concaveAt(index, p, total).y);
  const scale = useTransform(phase, (p) => concaveAt(index, p, total).scale);
  const rotateY = useTransform(phase, (p) => concaveAt(index, p, total).rotateY);
  const opacity = useTransform(phase, (p) => concaveAt(index, p, total).opacity);
  const zIndex = useTransform(phase, (p) => concaveAt(index, p, total).zIndex);
  const pointerEvents = useTransform(phase, (p) => concaveAt(index, p, total).pointerEvents);

  return (
    <motion.div
      className="group absolute left-0 top-0"
      style={{
        width: CARD_BASE.w,
        height: CARD_BASE.h,
        x,
        y,
        scale,
        rotateY,
        opacity,
        zIndex,
        pointerEvents,
      }}
      whileHover={{ marginTop: -8 }}
      transition={{ duration: 0.25 }}
    >
      <Link
        href={item.href}
        aria-label={item.title}
        className="relative block h-full w-full overflow-hidden rounded-[16px] border-[2.5px] border-white bg-white shadow-[0_24px_45px_-20px_rgba(15,35,64,0.32),0_0_0_1px_rgba(13,148,136,0.14),inset_0_1px_1px_#ffffff] transition-shadow duration-300 group-hover:shadow-[0_32px_58px_-16px_rgba(13,148,136,0.38),0_0_0_1px_rgba(13,148,136,0.28)]"
      >
        {item.render()}
      </Link>

      {/* Glossy mirror reflection silhouette on the curved aqua studio floor */}
      <div
        aria-hidden
        className="pointer-events-none mx-auto mt-1 h-9 w-[92%] rounded-[14px] blur-[2px]"
        style={{
          background: `linear-gradient(180deg, ${item.tint} 0%, rgba(216,246,238,0.18) 45%, transparent 100%)`,
        }}
      />
    </motion.div>
  );
}

function ConcaveShowcaseStage({ screens, projects }: { screens: ScreenEntry[]; projects?: HeroProject[] }) {
  const { ref, scale } = useFitScale(STAGE.w);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [stage3DReady, setStage3DReady] = useState(false);

  const phase = useMotionValue(INITIAL_PHASE);
  const phaseRef = useRef(INITIAL_PHASE);

  useAnimationFrame((_, delta) => {
    if (stage3DReady || paused || reduce) return;
    const next = phaseRef.current + (delta / 1000) * GLIDE_SPEED;
    phaseRef.current = next;
    phase.set(next);
  });

  return (
    <div
      ref={ref}
      className="relative h-[380px] w-full sm:h-[420px] lg:h-[455px] xl:h-[485px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Real Three.js 3D curved showcase wall with per-card bottom mirror shadows */}
      <div
        className="absolute inset-0 z-10 transition-opacity duration-500"
        style={{ opacity: stage3DReady ? 1 : 0 }}
      >
        <PortfolioStage3D still={!!reduce} onReady={() => setStage3DReady(true)} projects={projects} />
      </div>

      {/* Instant SSR fallback before WebGL mounts */}
      <div
        className="pointer-events-none absolute left-0 top-0 origin-top-left transition-opacity duration-500"
        style={{
          width: STAGE.w,
          height: STAGE.h,
          transform: `scale(${scale})`,
          visibility: scale ? "visible" : "hidden",
          opacity: stage3DReady ? 0 : 1,
          perspective: 760,
          perspectiveOrigin: "50% 50%",
        }}
      >
        {screens.map((item, idx) => (
          <ConcaveScreenCard key={item.id} item={item} index={idx} total={screens.length} phase={phase} />
        ))}
      </div>
    </div>
  );
}

export default function PortfolioHero({ projects }: { projects?: HeroProject[] }) {
  const $t = useCmsText();
  const screens = useMemo(() => heroScreens(projects), [projects]);
  // phones show 4 different projects
  const phoneScreens = useMemo(() => screens.filter((s, i) => screens.findIndex((x) => x.href === s.href && x.title === s.title) === i).slice(0, 4), [screens]);
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-0 sm:pt-12 lg:pt-12">
      {/* Official Portfolio Hero Studio Background (public/PORTFOLIO/Portfolio-hero.webp) */}
      <Image
        src={$t("PortfolioHero__t30", "/PORTFOLIO/Portfolio-hero.webp")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none select-none object-cover object-bottom"
      />
      {/* Gentle bottom fade so hero transitions smoothly into PortfolioShowcase */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-8 bg-gradient-to-t from-white to-transparent"
      />

      <Container className="relative z-20 text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mx-auto max-w-4xl"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[#0d9488]/30 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] shadow-xs"
            style={{ color: NAVY }}
          >
            <CmsIcon k="PortfolioHero__i1" icon={Layers} className="h-3.5 w-3.5" style={{ color: TEAL_TEXT }} />
            {html($t("PortfolioHero__t31", "OUR PORTFOLIO"))}</span>

          <h1
            className="mt-5 text-[34px] font-extrabold leading-[1.08] tracking-tight sm:text-[48px] lg:text-[56px]"
            style={{ color: NAVY }}
          >{rich($t("PortfolioHero__t32m", "Digital Experiences That<br>Create <em class=\"italic font-extrabold text-[#0d9488]\">Real Impact</em>"))}</h1>

          <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed text-slate-600 sm:text-base">
            {html($t("PortfolioHero__t35", "A showcase of web, app, UI/UX and digital solutions built to solve real business challenges."))}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={$t("PortfolioHero__t36", "#portfolio-grid")}
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_26px_-14px_rgba(13,125,113,0.9)] transition hover:-translate-y-0.5 hover:brightness-110"
              style={{ backgroundColor: TEAL }}
            >
              {$t("PortfolioHero__t37", "Explore Projects")}<CmsIcon k="PortfolioHero__i2" icon={ArrowUpRight} className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href={$t("PortfolioHero__t38", "#portfolio-grid")}
              className="inline-flex items-center justify-center rounded-full border border-[#0f2340]/75 bg-white px-6 py-3 text-sm font-semibold transition hover:bg-slate-50"
              style={{ color: NAVY }}
            >
              {$t("PortfolioHero__t39", "View Our Work")}</Link>
          </div>
        </motion.div>

        {/* Mobile phones: Clean responsive showcase cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:hidden">
          {phoneScreens.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="block h-[190px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              {item.render()}
            </Link>
          ))}
        </div>
      </Container>

      {/* Desktop & Tablet: Full-width 3D Concave Keystone Curve sitting cleanly on /Portfolio-hero.webp studio floor */}
      <motion.div
        className="relative z-10 -mt-6 hidden w-full sm:block lg:-mt-12"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
      >
        <ConcaveShowcaseStage screens={screens} projects={projects} />
      </motion.div>
    </section>
  );
}
