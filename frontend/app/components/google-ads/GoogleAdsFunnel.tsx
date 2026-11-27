"use client";
import React, { useRef, useState, useSyncExternalStore } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import Container from '../shared/Container';
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { rich } from "@/components/cms/rich";

const EASE = [0.22, 1, 0.36, 1] as const;
const NAVY = "#0e1b30";
const TEAL = "#0b8a92";

/**
 * "Reduce motion" preference, applied only after hydration. The server cannot know it, so reading it
 * during the first render would make the client markup differ from the server markup.
 */
const subscribeNever = () => () => {};
function useSafeReducedMotion() {
  const prefers = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  return hydrated && !!prefers;
}

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" {...line} strokeWidth="2.4"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20 20l-4.6-4.6" strokeWidth="3" /><path d="M7.8 9.2a3.2 3.2 0 0 1 2.4-1.7" strokeWidth="1.4" /></svg>
);
const ShoppingIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" {...line} strokeWidth="2.2"><path d="M5 8h14l-1 12.5a1 1 0 0 1-1 .9H7a1 1 0 0 1-1-.9z" /><path d="M9 10V6.8a3 3 0 0 1 6 0V10" /></svg>
);
const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor"><rect x="1.5" y="4.8" width="21" height="14.4" rx="4.2" /><path d="M9.8 8.7l6 3.3-6 3.3z" fill="#EA4335" /></svg>
);
const UsersIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor"><circle cx="9" cy="7.5" r="4" /><path d="M1.8 20.2c0-4 3.2-6.6 7.2-6.6s7.2 2.6 7.2 6.6z" /><path d="M15.4 3.9a3.7 3.7 0 0 1 0 7.2 5.8 5.8 0 0 0 0-7.2zM17.4 13.9c2.9.6 4.8 2.9 4.8 6.3h-4.1c0-2.5-.2-4.6-.7-6.3z" /></svg>
);
const MonitorIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" {...line} strokeWidth="2"><path d="M13 19H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" /><path d="M3 8.5h18" /><path d="M15.5 14.5l6 2.3-2.6 1-1 2.7z" fill="currentColor" /></svg>
);
const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor"><path d="M10 3.5c1 5.3 3.2 7.5 8.5 8.5-5.3 1-7.500 3.200-8.500 8.500-1-5.300-3.200-7.500-8.500-8.500 5.300-1 7.500-3.200 8.500-8.500z" /><path d="M19 2c.35 1.900 1.100 2.650 3 3-1.900.35-2.650 1.100-3 3-.35-1.900-1.100-2.650-3-3 1.900-.35 2.650-1.100 3-3zM19.500 16c.3 1.500.900 2.100 2.400 2.400-1.500.3-2.100.900-2.400 2.400-.3-1.500-.900-2.100-2.400-2.400 1.500-.3 2.100-.9 2.400-2.400z" /></svg>
);

const TargetIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" {...line} strokeWidth="1.8"><circle cx="11" cy="13" r="8.500" /><circle cx="11" cy="13" r="4.500" /><circle cx="11" cy="13" r="1" fill="currentColor" /><path d="M11 13l7-7M18 6V2.800M18 6h3.200" /></svg>
);
const LeadsIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" {...line} strokeWidth="1.8"><circle cx="9" cy="8" r="3.200" /><path d="M3 19.500c.3-3.600 2.800-5.500 6-5.500s5.700 1.900 6 5.500" /><circle cx="17" cy="9" r="2.500" /><path d="M16.500 14.200c2.600 0 4.300 1.600 4.500 4.300" /></svg>
);
const BarsIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor"><rect x="3.500" y="13" width="3.800" height="7.500" rx="1" /><rect x="10" y="9" width="3.800" height="11.500" rx="1" /><rect x="16.500" y="4" width="3.800" height="16.500" rx="1" /></svg>
);
const RupeeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" {...line} strokeWidth="2"><path d="M7 5h10M7 9h10M7 5h3.500a4 4 0 0 1 0 8H7l7 7" /></svg>
);
const RocketIcon = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" {...line} strokeWidth="1.8"><path d="M12 15.500L8.500 12c1.500-4.500 5-8 11.500-8.500-.5 6.500-4 10-8 12z" /><circle cx="15" cy="9" r="1.600" /><path d="M8.500 12H5l2.500-3.500h3M12 15.500V19l3.500-2.500v-3M6 16c-1.500.6-2 2.600-2 4 1.400 0 3.400-.5 4-2" /></svg>
);

/* ------------------------------------------------------------------ */
/*  Content (editable from the CMS)                                    */
/* ------------------------------------------------------------------ */
const LEFT_ITEMS__cms = [
  { num: "01", title: "Search Ads", desc: "Capture high-intent customers actively searching for your products or services.", Icon: SearchIcon, color: "#0b9097" },
  { num: "02", title: "Shopping Ads", desc: "Showcase your products to customers who are ready to buy.", Icon: ShoppingIcon, color: "#34A853" },
  { num: "03", title: "YouTube Ads", desc: "Build brand awareness and drive demand with engaging video advertising.", Icon: YouTubeIcon, color: "#EA4335" },
];

const RIGHT_ITEMS__cms = [
  { num: "05", title: "Performance Max", desc: "Leverage AI to maximize conversions across all Google channels with one campaign.", Icon: StarIcon, color: "#FBB105" },
  { num: "06", title: "Display Ads", desc: "Reach your audience across millions of websites and apps they visit.", Icon: MonitorIcon, color: "#2579f2" },
  { num: "04", title: "Remarketing", desc: "Reconnect with visitors who showed interest and bring them back to convert.", Icon: UsersIcon, color: "#6246ea" },
];

const BENEFITS__cms = [
  { text: "More Qualified Leads", Icon: LeadsIcon },
  { text: "Higher Conversion Rates", Icon: BarsIcon },
  { text: "Better ROAS & Lower CPA", Icon: RupeeIcon },
  { text: "Scalable, Predictable Growth", Icon: RocketIcon },
];

/* ------------------------------------------------------------------ */
/*  Stage geometry (traced from the design, units of the viewBox)      */
/* ------------------------------------------------------------------ */
const VB = { x: 100, y: -16, w: 1310, h: 736 };
const px = (x: number) => `${((x - VB.x) / VB.w) * 100}%`;
const py = (y: number) => `${((y - VB.y) / VB.h) * 100}%`;
/** size that scales with the stage width */
const u = (n: number) => `${(n / VB.w) * 100}cqw`;

type Slot = {
  shape: string;
  icon: [number, number];
  text: [number, number, number]; // left, top, width
  from: [number, number]; // entrance direction
};

// Vertical offset of each card from the traced design, to leave more breathing room between them:
// top side cards move up a little, middle side cards down, and the two bottom cards further down.
const SHIFT = [-10, 20, 56, -10, 20, 56];

// order: 01, 02, 03, 05, 06, 04  (LEFT_ITEMS 0-2, then RIGHT_ITEMS 0-2)
const SLOTS: Slot[] = [
  { shape: "M150,35 Q155,6 190,13 L486,92 Q516,101 511,129 L498,232 Q494,262 462,261 L140,252 Q110,250 113,220 Z", icon: [209, 87], text: [277, 78, 218], from: [-60, -20] },
  { shape: "M116,308 Q112,281 140,280 L466,264 Q494,263 501,290 L527,358 Q535,382 511,395 L246,541 Q215,557 199,531 L128,355 Q118,330 116,308 Z", icon: [209, 345], text: [277, 301, 215], from: [-70, 20] },
  { shape: "M382,498 L525,409 Q545,398 570,404 L742,438 Q769,444 769,470 L771,624 Q771,656 740,651 Q558,631 404,546 Q362,521 382,498 Z", icon: [494, 495], text: [558, 442, 196], from: [-30, 60] },
  { shape: "M1050,114 Q1051,90 1076,82 L1340,13 Q1372,5 1378,36 L1404,228 Q1408,259 1378,259 L1062,257 Q1033,256 1035,228 Z", icon: [1105, 135], text: [1168, 82, 218], from: [60, -20] },
  { shape: "M1022,293 Q1028,270 1054,272 L1372,290 Q1402,292 1398,322 L1347,521 Q1337,557 1304,546 L1008,397 Q982,382 992,362 Z", icon: [1086, 345], text: [1149, 312, 205], from: [70, 20] },
  { shape: "M789,472 Q789,446 815,440 L958,410 Q980,404 1000,416 L1156,514 Q1190,538 1153,558 Q990,633 822,651 Q789,655 788,624 Z", icon: [846, 505], text: [910, 444, 205], from: [30, 60] },
];

const NODES: { x: number; y: number; end: [number, number]; color: string }[] = [
  { x: 600, y: 178, end: [510, 168], color: "#1aa3a8" }, // 01
  { x: 601, y: 306, end: [514, 336], color: "#34A853" }, // 02
  { x: 688, y: 385, end: [664, 436], color: "#EA4335" }, // 03
  { x: 908, y: 173, end: [1040, 147], color: "#FBB105" }, // 05
  { x: 909, y: 306, end: [1000, 340], color: "#2579f2" }, // 06
  { x: 830, y: 385, end: [858, 436], color: "#6246ea" }, // 04
];

// coloured ring, drawn clockwise from the top
const RING: { d: string; from: string; to: string; fadeFrom?: number; fadeTo?: number; x1: number; y1: number; x2: number; y2: number }[] = [
  { d: "M768,76 A166,166 0 0 1 908,173", from: "#FBB105", to: "#FBB105", fadeFrom: 0.05, x1: 768, y1: 76, x2: 908, y2: 173 },
  { d: "M908,173 A166,166 0 0 1 909,306", from: "#FBB105", to: "#FBB105", x1: 908, y1: 173, x2: 909, y2: 306 },
  { d: "M909,306 A166,166 0 0 1 830,385", from: "#6246ea", to: "#6246ea", x1: 909, y1: 306, x2: 830, y2: 385 },
  { d: "M830,385 A166,166 0 0 1 688,385", from: "#7b57e8", to: "#EA4335", x1: 830, y1: 385, x2: 688, y2: 385 },
  { d: "M688,385 A166,166 0 0 1 601,306", from: "#1a8f9c", to: "#0b9fb5", x1: 688, y1: 385, x2: 601, y2: 306 },
  { d: "M601,306 A166,166 0 0 1 600,178", from: "#0b9fb5", to: "#1a9aa0", x1: 601, y1: 306, x2: 600, y2: 178 },
  { d: "M600,178 A166,166 0 0 1 746,76", from: "#1aa3a8", to: "#1aa3a8", fadeTo: 0.05, x1: 600, y1: 178, x2: 746, y2: 76 },
];

function Stage({ items }: { items: typeof LEFT_ITEMS__cms }) {
  const $t = useCmsText();
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const show = reduce || inView;
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div ref={ref} className="relative mx-auto hidden w-full max-w-[1240px] lg:block [container-type:inline-size]" style={{ aspectRatio: `${VB.w} / ${VB.h}` }}>
      <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden>
        <defs>
          <linearGradient id="gadsCard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f5f9fc" />
          </linearGradient>
          {RING.map((r, i) => (
            <linearGradient key={i} id={`gadsRing${i}`} gradientUnits="userSpaceOnUse" x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2}>
              <stop offset="0" stopColor={r.from} stopOpacity={r.fadeFrom ?? 1} />
              <stop offset="1" stopColor={r.to} stopOpacity={r.fadeTo ?? 1} />
            </linearGradient>
          ))}
        </defs>

        {/* curved cards */}
        {SLOTS.map((s, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, x: s.from[0], y: s.from[1] }}
            animate={show ? { opacity: 1, x: 0, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.25 + i * 0.1, ease: EASE }}
          >
            <g transform={`translate(0 ${SHIFT[i]})`}>
            <path
              d={s.shape}
              fill="url(#gadsCard)"
              stroke="#ffffff"
              strokeWidth="3"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{
                filter: hover === i ? `drop-shadow(0 20px 26px ${items[i].color}38)` : "drop-shadow(0 14px 22px rgba(70,110,150,0.17))",
                transform: hover === i && !reduce ? "translateY(-5px)" : "none",
                transition: "filter .3s ease, transform .3s ease",
              }}
            />
            </g>
          </motion.g>
        ))}

        {/* halo rings behind the centre */}
        <circle cx="757" cy="240" r="198" stroke="#e3eef6" strokeWidth="12" opacity="0.7" />
        <motion.circle
          cx="757"
          cy="240"
          r="186"
          stroke="#cfe3ee"
          strokeWidth="1.2"
          strokeDasharray="2 9"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "757px 240px", transformBox: "view-box" }}
        />

        {/* coloured ring */}
        {RING.map((r, i) => (
          <motion.path
            key={i}
            d={r.d}
            stroke={`url(#gadsRing${i})`}
            strokeWidth="13"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={show ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
          />
        ))}

        {/* centre disc (two layers give the raised look) */}
        <motion.g
          initial={{ opacity: 0, scale: 0.7 }}
          animate={show ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          style={{ transformOrigin: "757px 232px", transformBox: "view-box" }}
        >
          <circle cx="757" cy="248" r="122" fill="#dce8f1" style={{ filter: "drop-shadow(0 18px 24px rgba(70,110,150,0.25))" }} />
          <circle cx="757" cy="232" r="122" fill="#ffffff" />
        </motion.g>

        {/* connectors and nodes */}
        {NODES.map((n, i) => (
          <motion.g key={i} initial={{ opacity: 0 }} animate={show ? { opacity: 1 } : undefined} transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}>
            <path d={`M${n.x},${n.y} L${n.end[0]},${n.end[1] + SHIFT[i]}`} stroke={n.color} strokeWidth={hover === i ? 2.6 : 1.6} strokeDasharray="5 5">
              {!reduce && <animate attributeName="stroke-dashoffset" values="20;0" dur="1.2s" repeatCount="indefinite" />}
            </path>
            <circle cx={n.end[0]} cy={n.end[1] + SHIFT[i]} r="5" fill={n.color} />
            {!reduce && (
              <circle cx={n.x} cy={n.y} r="20" fill="none" stroke={n.color} strokeWidth="1.5" opacity="0">
                <animate attributeName="r" values="18;32" dur="2.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.55;0" dur="2.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={n.x} cy={n.y} r="22" fill="#ffffff" style={{ filter: "drop-shadow(0 5px 8px rgba(40,80,120,0.2))" }} />
            <circle cx={n.x} cy={n.y} r={hover === i ? 15 : 12} fill={n.color} style={{ transition: "r .2s ease" }} />
          </motion.g>
        ))}
      </svg>

      {/* centre logo + label */}
      <motion.div
        className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
        style={{ left: px(757), top: py(234) }}
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : undefined}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <motion.img
          src={$t("GoogleAdsFunnel__t1", "/google-ads-icon.webp")}
          alt={$t("GoogleAdsFunnel__t2", "Google Ads")}
          style={{ width: u(88), height: u(80), objectFit: "contain" }}
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="whitespace-nowrap font-extrabold" style={{ color: NAVY, fontSize: u(26), lineHeight: 1.22, marginTop: u(8) }}>
          {$t("GoogleAdsFunnel__t3", "Google Ads")}
          <br />
          {$t("GoogleAdsFunnel__t4", "Ecosystem")}
        </span>
      </motion.div>

      {/* card content */}
      {SLOTS.map((s, i) => {
        const item = items[i];
        return (
          <motion.div
            key={i}
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0, x: s.from[0] / 2, y: s.from[1] / 2 }}
            animate={show ? { opacity: 1, x: 0, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.35 + i * 0.1, ease: EASE }}
          >
            <div className="absolute inset-0" style={{ transform: hover === i && !reduce ? "translateY(-5px)" : "none", transition: "transform .3s ease" }}>
              {/* icon */}
              <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: px(s.icon[0]), top: py(s.icon[1] + SHIFT[i]), width: u(96), height: u(96) }}>
                <motion.div
                  className="flex h-full w-full items-center justify-center rounded-full bg-white"
                  style={{ padding: u(6), boxShadow: `0 ${u(16)} ${u(26)} ${u(-10)} ${item.color}80` }}
                  animate={reduce ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 3.6 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
                >
                  <span
                    className="flex h-full w-full items-center justify-center rounded-full text-white transition-transform duration-300"
                    style={{ background: item.color, transform: hover === i ? "scale(1.08) rotate(-6deg)" : "none" }}
                  >
                    <span style={{ width: u(44), height: u(44) }}>
                      <item.Icon />
                    </span>
                  </span>
                </motion.div>
              </div>

              {/* text */}
              <div
                className="pointer-events-auto absolute"
                style={{ left: px(s.text[0]), top: py(s.text[1] + SHIFT[i]), width: u(s.text[2]) }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <span className="block font-bold" style={{ color: item.color, fontSize: u(22), lineHeight: 1.2 }}>{item.num}</span>
                <h3 className="whitespace-nowrap font-bold" style={{ color: NAVY, fontSize: u(21.5), lineHeight: 1.3, marginTop: u(8) }}>{item.title}</h3>
                <p className="text-slate-600" style={{ fontSize: u(14.5), lineHeight: 1.55, marginTop: u(6) }}>{item.desc}</p>
                <span className="block rounded-full" style={{ background: item.color, height: u(3), width: u(hover === i ? 70 : 36), marginTop: u(12), transition: "width .3s ease" }} />
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* sparkle bubble on Performance Max */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: px(1312), top: py(66 + SHIFT[3]), width: u(70), height: u(70) }}
        initial={{ opacity: 0, scale: 0 }}
        animate={show ? { opacity: 1, scale: 1 } : undefined}
        transition={{ type: "spring", stiffness: 220, damping: 14, delay: 1.5 }}
      >
        <motion.div
          className="flex h-full w-full items-center justify-center rounded-full bg-white text-[#FBB105] shadow-[0_12px_22px_-8px_rgba(70,110,150,0.4)]"
          animate={reduce ? undefined : { y: [0, -7, 0], rotate: [0, 12, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span style={{ width: u(38), height: u(38) }}><StarIcon /></span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function GoogleAdsFunnel() {
  const $t = useCmsText();
  const reduce = useSafeReducedMotion();
  const LEFT_ITEMS = useCmsData("GoogleAdsFunnel__LEFT_ITEMS", LEFT_ITEMS__cms);
  const RIGHT_ITEMS = useCmsData("GoogleAdsFunnel__RIGHT_ITEMS", RIGHT_ITEMS__cms);
  const BENEFITS = useCmsData("GoogleAdsFunnel__BENEFITS", BENEFITS__cms);
  const slotItems = [...LEFT_ITEMS.slice(0, 3), ...RIGHT_ITEMS.slice(0, 3)];
  const inOrder = [...slotItems].sort((a, b) => a.num.localeCompare(b.num));

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-[linear-gradient(180deg,#f8fbfd_0%,#f1f6fa_55%,#f8fbfd_100%)] py-14 lg:py-16">
      {/* soft background decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_42%_at_50%_56%,rgba(255,255,255,0.95),transparent_72%)]" />
      <span aria-hidden className="pointer-events-none absolute left-0 top-6 h-56 w-56 opacity-50 [background-image:radial-gradient(#c3d8e6_1.2px,transparent_1.4px)] [background-size:14px_14px] [mask-image:radial-gradient(circle_at_0_0,#000,transparent_70%)]" />
      <span aria-hidden className="pointer-events-none absolute bottom-24 right-0 h-56 w-56 opacity-50 [background-image:radial-gradient(#c3d8e6_1.2px,transparent_1.4px)] [background-size:14px_14px] [mask-image:radial-gradient(circle_at_100%_100%,#000,transparent_70%)]" />

      <Container className="relative">
        {/* ------------------------------ header ------------------------------ */}
        <motion.div className="mb-8 text-center lg:mb-6" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-px w-10 sm:w-14" style={{ background: TEAL }} />
            <span className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: TEAL }}>{$t("GoogleAdsFunnel__t5", "How We Do It")}</span>
            <span className="h-px w-10 sm:w-14" style={{ background: TEAL }} />
          </div>
          <h2 className="text-h2 mb-4 font-serif font-bold" style={{ color: NAVY }}>
            {$t("GoogleAdsFunnel__t6", "A Full-Funnel Approach")}<br />{$t("GoogleAdsFunnel__t7", "Across ")}<span style={{ color: TEAL }}>{$t("GoogleAdsFunnel__t8", "Google.")}</span>
          </h2>
          <p className="text-small mx-auto max-w-xl text-slate-600">
            {rich($t("GoogleAdsFunnel__t9", "We combine the power of all Google Ads networks"))}{" "}<br className="hidden md:block" />
            {rich($t("GoogleAdsFunnel__t10", "to attract, engage and convert your ideal customers at every stage."))}</p>
        </motion.div>

        {/* ------------------------------ desktop: radial layout ------------------------------ */}
        <Stage items={slotItems} />

        {/* ------------------------------ tablet / mobile ------------------------------ */}
        <div className="lg:hidden">
          <div className="mx-auto mb-7 flex h-40 w-40 flex-col items-center justify-center rounded-full border-[7px] border-transparent text-center shadow-[0_20px_40px_-20px_rgba(40,80,120,0.45)] [background:linear-gradient(#fff,#fff)_padding-box,conic-gradient(#FBB105,#6246ea,#EA4335,#34A853,#0b9fb5,#FBB105)_border-box]">
            <img src={$t("GoogleAdsFunnel__t1", "/google-ads-icon.webp")} alt={$t("GoogleAdsFunnel__t2", "Google Ads")} className="h-12 w-12 object-contain" />
            <span className="mt-1 text-sm font-extrabold leading-tight" style={{ color: NAVY }}>{$t("GoogleAdsFunnel__t3", "Google Ads")}<br />{$t("GoogleAdsFunnel__t4", "Ecosystem")}</span>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {inOrder.map((item, i) => (
              <motion.li
                key={item.num}
                className="flex items-start gap-4 rounded-3xl border border-white bg-white p-5 shadow-[0_18px_34px_-22px_rgba(40,80,120,0.5)]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: EASE }}
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white" style={{ background: item.color }}>
                  <span className="h-7 w-7"><item.Icon /></span>
                </span>
                <div>
                  <span className="text-sm font-bold" style={{ color: item.color }}>{item.num}</span>
                  <h3 className="text-base font-bold" style={{ color: NAVY }}>{item.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{item.desc}</p>
                  <span className="mt-3 block h-[3px] w-8 rounded-full" style={{ background: item.color }} />
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* ------------------------------ goal bar ------------------------------ */}
        <motion.div
          className="mx-auto mt-8 flex max-w-[1180px] flex-col gap-5 rounded-[2rem] border border-white bg-white/90 p-4 shadow-[0_24px_50px_-28px_rgba(40,80,120,0.45)] backdrop-blur-sm xl:flex-row xl:items-center xl:rounded-full xl:py-3 xl:pl-3 xl:pr-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="flex shrink-0 items-center gap-4">
            <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#0f9199,#075a66)] text-white shadow-[0_14px_24px_-10px_rgba(7,90,102,0.8)]">
              {!reduce && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#0b8a92]/25" />}
              <span className="relative h-9 w-9"><TargetIcon /></span>
            </span>
            <p className="leading-snug">
              <span className="block text-[17px] font-extrabold" style={{ color: NAVY }}>{$t("GoogleAdsFunnel__t11", "One Goal.")}</span>
              <span className="block text-[13.5px] font-medium" style={{ color: NAVY }}>{$t("GoogleAdsFunnel__t12", "Sustainable Business")}</span>
              <span className="block text-[13.5px] font-bold" style={{ color: TEAL }}>{$t("GoogleAdsFunnel__t13", "Growth For You.")}</span>
            </p>
          </div>

          <ul className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {BENEFITS.map((b, i) => (
              <motion.li
                key={b.text}
                className="group flex items-center gap-3 border-slate-200 lg:border-l lg:px-4"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf5f6] shadow-[0_10px_18px_-12px_rgba(40,80,120,0.55)] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#0b8a92] group-hover:text-white">
                  <span className="h-6 w-6 text-[#0b7a83] transition-colors group-hover:text-white"><b.Icon /></span>
                </span>
                <span className="max-w-[130px] text-[13px] font-medium leading-snug text-slate-700">{b.text}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
