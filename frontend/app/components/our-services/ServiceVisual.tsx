"use client";

import { motion } from "framer-motion";
import { useFitScale } from "../shared/useFitScale";
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";

/**
 * Laptop + phone mockup for each main service on the Our Services page, drawn in code so it stays
 * sharp. Everything is laid out on a 520 x 360 canvas and scaled to the card.
 */
const W = 520;
const H = 360;
const NAVY = "#0f2340";
const TEAL = "#0d9488";

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

/* ---------------------------------------------------------------- */
/* Screens                                                          */
/* ---------------------------------------------------------------- */

function SiteNav({ dark = false }: { dark?: boolean }) {
  const $t = useCmsText();
  return (
    <div className={`flex h-[26px] items-center gap-3 px-3 text-[14px] font-semibold ${dark ? "text-slate-300" : "text-slate-500"}`}>
      <span className="flex items-center gap-1 text-[14px] font-extrabold" style={{ color: dark ? "#fff" : NAVY }}>
        <span className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: TEAL }} />
        {html($t("ServiceVisual__t1", "PROMANAGE"))}</span>
      <span className="ml-auto">{html($t("ServiceVisual__t2", "Home"))}</span>
      <span>{html($t("ServiceVisual__t3", "About"))}</span>
      <span>{html($t("ServiceVisual__t4", "Services"))}</span>
      <span>{html($t("ServiceVisual__t5", "Work"))}</span>
      <span className="rounded-full px-2 py-1 text-white" style={{ backgroundColor: dark ? TEAL : NAVY }}>
        {html($t("ServiceVisual__t6", "Contact"))}</span>
    </div>
  );
}

function WebScreen() {
  const $t = useCmsText();
  return (
    <div className="flex h-full flex-col bg-white">
      <SiteNav />
      <div className="relative flex flex-1 items-center gap-3 px-4">
        <div className="w-[48%]">
          <p className="text-[14px] font-bold tracking-[0.18em] text-slate-400">{html($t("ServiceVisual__t7", "DIGITAL SOLUTIONS"))}</p>
          <p className="mt-1 text-[19px] font-extrabold leading-[1.05]" style={{ color: NAVY }}>{rich($t("ServiceVisual__t8m", "Build, Scale &amp;<br><span class=\"text-[#0d9488]\">Grow Online</span>"))}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{html($t("ServiceVisual__t10", "Custom websites and apps built for speed, security and results."))}</p>
          <span className="mt-2.5 inline-flex rounded-full px-2.5 py-1 text-[14px] font-bold text-white" style={{ backgroundColor: TEAL }}>
            {html($t("ServiceVisual__t11", "Get Started →"))}</span>
        </div>
        {/* glass building */}
        <svg viewBox="0 0 170 170" className="h-[92%] flex-1" aria-hidden>
          <defs>
            <linearGradient id="sv-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e0f2fe" />
              <stop offset="1" stopColor="#7dd3fc" />
            </linearGradient>
            <linearGradient id="sv-glass2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bae6fd" />
              <stop offset="1" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="170" height="170" rx="10" fill="#f0f9ff" />
          <path d="M30 170V40l55-22v152Z" fill="url(#sv-glass)" />
          <path d="M85 170V18l55 30v122Z" fill="url(#sv-glass2)" />
          {Array.from({ length: 12 }).map((_, r) => (
            <g key={r} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1">
              <path d={`M30 ${52 + r * 10}l55 -${4 + r * 0.2}`} />
              <path d={`M85 ${30 + r * 11.5}l55 ${3 - r * 0.1}`} />
            </g>
          ))}
          <path d="M57 170V30M112 170V33" stroke="#ffffff" strokeOpacity="0.6" />
        </svg>
      </div>
    </div>
  );
}

function DesignScreen() {
  const $t = useCmsText();
  const swatches = ["#0f2340", "#0d9488", "#5eead4", "#f59e0b", "#f1f5f9"];
  return (
    <div className="flex h-full flex-col bg-[#f8fafc]">
      <SiteNav />
      <div className="flex flex-1 gap-3 px-4 pb-3 pt-1">
        <div className="flex w-[44%] flex-col justify-center">
          <p className="text-[14px] font-bold tracking-[0.18em] text-slate-400">{html($t("ServiceVisual__t12", "UI/UX & BRANDING"))}</p>
          <p className="mt-1 text-[17px] font-extrabold leading-[1.08]" style={{ color: NAVY }}>{rich($t("ServiceVisual__t13m", "Design<br>Experiences<br><span class=\"text-[#0d9488]\">People Love</span>"))}</p>
          <div className="mt-2.5 flex gap-1">
            {swatches.map((c) => (
              <span key={c} className="h-3.5 w-3.5 rounded-full ring-1 ring-slate-200" style={{ backgroundColor: c }} />
            ))}
          </div>
        </div>
        {/* artboard with wireframes */}
        <div className="relative flex-1 rounded-lg bg-white p-2 shadow-sm ring-1 ring-slate-200">
          <div className="h-[38%] rounded-md bg-gradient-to-br from-teal-100 to-cyan-50" />
          <div className="mt-1.5 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((k) => (
              <div key={k} className="rounded-md bg-slate-50 p-1 ring-1 ring-slate-200">
                <div className="h-5 rounded bg-slate-200" />
                <div className="mt-1 h-1 w-3/4 rounded bg-slate-300" />
                <div className="mt-0.5 h-1 w-1/2 rounded bg-slate-200" />
              </div>
            ))}
          </div>
          <div className="mt-1.5 h-1.5 w-2/3 rounded bg-slate-200" />
          <div className="mt-1 h-1.5 w-1/2 rounded bg-slate-200" />
          {/* design cursor */}
          <motion.svg viewBox="0 0 24 24" className="absolute h-4 w-4" style={{ left: "62%", top: "46%" }} animate={{ x: [0, 22, 8, 0], y: [0, -14, 10, 0] }} transition={loop(5)} aria-hidden>
            <path d="M4 3l14 7-6 1.5L9.5 18Z" fill={NAVY} stroke="#fff" strokeWidth="1.2" />
          </motion.svg>
          <span className="absolute right-2 top-2 rounded bg-white px-1 text-[14px] font-bold text-slate-500 shadow-sm ring-1 ring-slate-200">{html($t("ServiceVisual__t16", "Frame 01"))}</span>
        </div>
      </div>
    </div>
  );
}

function MarketingScreen() {
  const $t = useCmsText();
  const kpis = [
    { label: $t("ServiceVisual__t17", "Organic Traffic"), value: $t("ServiceVisual__t18", "+247%") },
    { label: $t("ServiceVisual__t19", "Leads"), value: $t("ServiceVisual__t20", "+180%") },
    { label: $t("ServiceVisual__t21", "ROAS"), value: $t("ServiceVisual__t22", "4.1x") },
  ];
  return (
    <div className="flex h-full flex-col bg-white">
      <SiteNav />
      <div className="flex flex-1 flex-col px-4 pb-3">
        <p className="text-[14px] font-extrabold" style={{ color: NAVY }}>
          {html($t("ServiceVisual__t23", "Growth Overview "))}<span className="ml-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[14px] font-bold text-emerald-600">{html($t("ServiceVisual__t24", "Live"))}</span>
        </p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-md bg-slate-50 px-2 py-1.5 ring-1 ring-slate-200">
              <p className="text-[14px] text-slate-500">{k.label}</p>
              <p className="text-[14px] font-extrabold" style={{ color: TEAL }}>{k.value}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-2 flex-1 rounded-md bg-slate-50 ring-1 ring-slate-200">
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="sv-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#14b8a6" stopOpacity="0.35" />
                <stop offset="1" stopColor="#14b8a6" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[25, 50, 75].map((y) => (
              <path key={y} d={`M0 ${y}H300`} stroke="#e2e8f0" strokeDasharray="3 3" />
            ))}
            <path d="M0 85 C30 80 50 70 80 72 S130 55 160 50 S220 30 250 26 S285 12 300 8 V100 H0Z" fill="url(#sv-area)" />
            <motion.path
              d="M0 85 C30 80 50 70 80 72 S130 55 160 50 S220 30 250 26 S285 12 300 8"
              fill="none"
              stroke={TEAL}
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeOut" }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function CodeScreen() {
  const $t = useCmsText();
  const lines: [number, string, string][] = [
    [0, "#c084fc", $t("ServiceVisual__t25", "const team = await hire({")],
    [1, "#5eead4", $t("ServiceVisual__t26", "skills: [\"React\", \"PHP\", \".NET\"],")],
    [1, "#7dd3fc", $t("ServiceVisual__t27", "model: \"dedicated\",")],
    [1, "#fbbf24", $t("ServiceVisual__t28", "startIn: \"48 hours\",")],
    [0, "#c084fc", "});"],
    [0, "#94a3b8", $t("ServiceVisual__t29", "// ship faster, together")],
    [0, "#5eead4", $t("ServiceVisual__t30", "team.build(yourIdea);")],
  ];
  return (
    <div className="flex h-full bg-[#0b1220]">
      {/* file tree */}
      <div className="w-[24%] border-r border-white/10 px-2 py-2 text-[14px] text-slate-400">
        <p className="font-bold text-slate-200">{html($t("ServiceVisual__t31", "PROJECT"))}</p>
        {["app", "components", "api", "styles", "tests"].map((f, k) => (
          <p key={f} className={`mt-1.5 ${k === 1 ? "text-teal-300" : ""}`}>▸ {f}</p>
        ))}
      </div>
      <div className="flex-1 px-3 py-2 font-mono text-[14px] leading-[1.9]">
        <div className="mb-1.5 flex gap-1">
          <span className="rounded-t bg-white/10 px-2 py-0.5 text-[14px] text-slate-200">{html($t("ServiceVisual__t32", "team.ts"))}</span>
          <span className="px-2 py-0.5 text-[14px] text-slate-500">{html($t("ServiceVisual__t33", "deploy.ts"))}</span>
        </div>
        {lines.map(([indent, color, text], k) => (
          <p key={k} style={{ paddingLeft: indent * 12, color }}>
            <span className="mr-2 inline-block w-3 text-right text-slate-600">{k + 1}</span>
            {text}
          </p>
        ))}
        <motion.span className="ml-5 inline-block h-2.5 w-1 bg-teal-300 align-middle" animate={{ opacity: [1, 0, 1] }} transition={loop(1)} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Phones                                                           */
/* ---------------------------------------------------------------- */

function PhoneScreen({ variant }: { variant: number }) {
  const $t = useCmsText();
  if (variant === 1)
    return (
      <div className="flex h-full flex-col bg-white px-2.5 py-3">
        <p className="text-[14px] font-extrabold" style={{ color: NAVY }}>{html($t("ServiceVisual__t34", "Palette"))}</p>
        {["#0f2340", "#0d9488", "#5eead4", "#f59e0b"].map((c) => (
          <div key={c} className="mt-1.5 flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-md" style={{ backgroundColor: c }} />
            <span className="text-[14px] font-semibold text-slate-500">{c.toUpperCase()}</span>
          </div>
        ))}
        <div className="mt-auto rounded-md bg-teal-50 py-1.5 text-center text-[14px] font-bold" style={{ color: TEAL }}>{html($t("ServiceVisual__t35", "Aa Typography"))}</div>
      </div>
    );
  if (variant === 2)
    return (
      <div className="flex h-full flex-col bg-white px-2.5 py-3">
        <p className="text-[14px] text-slate-500">{html($t("ServiceVisual__t36", "Organic Traffic"))}</p>
        <p className="text-[15px] font-extrabold" style={{ color: TEAL }}>{html($t("ServiceVisual__t37", "+247%"))}</p>
        <div className="mt-2 flex flex-1 items-end gap-1">
          {[30, 42, 38, 55, 64, 72, 90].map((h, k) => (
            <motion.span
              key={k}
              className="flex-1 rounded-t-[2px]"
              style={{ background: "linear-gradient(180deg,#2dd4bf,#0d9488)" }}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + k * 0.08 }}
            />
          ))}
        </div>
      </div>
    );
  if (variant === 3)
    return (
      <div className="flex h-full flex-col items-center bg-white px-2.5 py-3 text-center">
        <span className="h-9 w-9 rounded-full bg-gradient-to-br from-teal-300 to-sky-500 ring-2 ring-teal-100" />
        <p className="mt-1.5 text-[14px] font-extrabold" style={{ color: NAVY }}>{html($t("ServiceVisual__t38", "Senior Developer"))}</p>
        <p className="text-[14px] text-slate-500">{html($t("ServiceVisual__t39", "React · PHP · .NET"))}</p>
        <p className="mt-1 text-[14px] text-amber-400">★★★★★</p>
        <div className="mt-1.5 flex flex-wrap justify-center gap-0.5">
          {[$t("ServiceVisual__t40", "8+ yrs"), $t("ServiceVisual__t41", "Full-time")].map((t) => (
            <span key={t} className="rounded bg-slate-100 px-1 py-0.5 text-[14px] font-semibold text-slate-600">{t}</span>
          ))}
        </div>
        <span className="mt-auto w-full rounded-full py-1 text-[14px] font-bold text-white" style={{ backgroundColor: TEAL }}>{html($t("ServiceVisual__t42", "Hire Now"))}</span>
      </div>
    );
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-white">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-[0_6px_14px_-6px_rgba(15,35,64,0.4)] ring-1 ring-slate-200">
        <svg viewBox="0 0 48 32" className="w-6" fill="none" stroke={TEAL} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M17 5 6 16l11 11M31 5l11 11-11 11" />
        </svg>
      </span>
      <svg viewBox="0 0 100 60" className="absolute bottom-0 left-0 w-full" aria-hidden>
        <path d="M0 30 C30 10 60 50 100 22 V60 H0Z" fill="#99f6e4" />
        <path d="M0 42 C35 26 65 58 100 36 V60 H0Z" fill="#5eead4" opacity="0.7" />
      </svg>
    </div>
  );
}

const SCREENS = [WebScreen, DesignScreen, MarketingScreen, CodeScreen];

export default function ServiceVisual({ variant }: { variant: number }) {
  const { ref, scale } = useFitScale(W);
  const Screen = SCREENS[variant % SCREENS.length];
  return (
    <div ref={ref} className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }} aria-hidden>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}>
        {/* laptop */}
        <motion.div className="absolute left-0 top-[34px] w-[430px]" animate={{ y: [0, -4, 0] }} transition={loop(5)}>
          <div className="rounded-[16px] bg-gradient-to-b from-[#334155] to-[#0f172a] p-[8px] shadow-[0_30px_50px_-30px_rgba(15,35,64,0.7)]">
            <div className="relative h-[250px] overflow-hidden rounded-[9px]">
              <Screen />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
            </div>
          </div>
          {/* keyboard base */}
          <div className="relative -mt-[2px] ml-[-22px] h-[14px] w-[474px] rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#e2e8f0] to-[#94a3b8] shadow-[0_18px_24px_-14px_rgba(15,35,64,0.55)]">
            <span className="absolute left-1/2 top-0 h-[5px] w-[70px] -translate-x-1/2 rounded-b-md bg-[#cbd5e1]" />
          </div>
        </motion.div>

        {/* phone */}
        <motion.div
          className="absolute bottom-[18px] right-[6px] h-[226px] w-[114px] rounded-[22px] bg-gradient-to-b from-[#334155] to-[#0f172a] p-[5px] shadow-[0_26px_40px_-22px_rgba(15,35,64,0.75)]"
          animate={{ y: [0, -7, 0] }}
          transition={loop(4.2, 0.6)}
        >
          <div className="relative h-full overflow-hidden rounded-[18px]">
            <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-8 -translate-x-1/2 rounded-full bg-[#0f172a]" />
            <PhoneScreen variant={variant % SCREENS.length} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/** Soft teal waves on the right side of a service card. */
export function WavePattern() {
  return (
    <svg
      viewBox="0 0 600 420"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-[62%] [mask-image:linear-gradient(to_right,transparent,#000_35%)]"
      aria-hidden
    >
      <defs>
        <linearGradient id="sv-wave-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ccfbf1" />
          <stop offset="1" stopColor="#99f6e4" />
        </linearGradient>
        <linearGradient id="sv-wave-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6fffb" />
          <stop offset="1" stopColor="#b6f3ea" />
        </linearGradient>
      </defs>
      <rect width="600" height="420" fill="#f5fdfc" />
      <path d="M600 0 V420 H330 C420 360 400 250 470 190 C530 140 560 60 600 0Z" fill="url(#sv-wave-a)" opacity="0.75" />
      <path d="M600 120 V420 H420 C470 380 480 300 530 260 C565 232 590 180 600 120Z" fill="url(#sv-wave-b)" />
      <path d="M260 420 C360 330 380 240 460 170 C520 118 560 70 600 20" fill="none" stroke="#5eead4" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M300 420 C390 340 410 260 490 196 C545 152 575 110 600 70" fill="none" stroke="#5eead4" strokeOpacity="0.25" strokeWidth="1.2" />
      <path d="M340 420 C420 350 440 280 515 225 C560 192 585 160 600 125" fill="none" stroke="#5eead4" strokeOpacity="0.2" strokeWidth="1" />
    </svg>
  );
}
