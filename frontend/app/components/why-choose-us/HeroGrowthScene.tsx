"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ChartNoAxesCombined, Menu, PenTool, PencilRuler, Rocket, Search, SquareCode, type LucideIcon } from "lucide-react";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon, cmsIcon } from "@/components/cms/CmsIcon";

const NAVY = "#0f2547";
const TEAL = "#0e7c9b";
const EASE = [0.16, 1, 0.3, 1] as const;

// words and icons are laid over the 3D artwork at these measurements and scale with it
const W = 982;
const H = 925;
const TOP = 20; // rows trimmed off the top of the artwork the measurements were taken on
/** A length on the artwork, as a share of the scene's own width. */
const u = (n: number) => `${(n / W) * 100}cqw`;
/** A point or box on the artwork. */
const at = (x: number, y: number, w?: number, h?: number): CSSProperties => ({
  position: "absolute",
  left: `${(x / W) * 100}%`,
  top: `${((y - TOP) / H) * 100}%`,
  ...(w === undefined ? {} : { width: `${(w / W) * 100}%` }),
  ...(h === undefined ? {} : { height: `${(h / H) * 100}%` }),
});

const STEP_ICONS: LucideIcon[] = [cmsIcon("HeroGrowthScene__i1", Search), cmsIcon("HeroGrowthScene__i2", PencilRuler), cmsIcon("HeroGrowthScene__i3", PenTool), cmsIcon("HeroGrowthScene__i4", SquareCode), cmsIcon("HeroGrowthScene__i5", Rocket), cmsIcon("HeroGrowthScene__i6", ChartNoAxesCombined)];

/** Steps on the front of the podium (text editable in the CMS; icons follow the order). */
const steps__cms = [{ label: "Research" }, { label: "Strategy" }, { label: "Design" }, { label: "Development" }, { label: "Launch" }, { label: "Growth" }];
/** Menu words on the website in the picture. */
const NAV__cms = ["Home", "About", "Services", "Work", "Contact"];

// centre of each menu word, and of each podium step: [x, icon, label]
const NAV_AT = [[588, 279], [633, 276], [684, 274], [734, 271], [784, 267]];
const STEP_AT = [[133, 771, 810], [237, 779, 819], [344, 786, 827], [469, 794, 836], [601, 804, 847], [735, 814, 857]];

/** "+230%" -> counts up from 0 to 230 keeping the prefix/suffix; anything without a number is shown as is. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const m = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m) return;
    if (reduce) {
      el.textContent = value;
      return;
    }
    if (!inView) return;
    const target = parseFloat(m[2]);
    const c = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        el.textContent = `${m[1]}${Number.isInteger(target) ? Math.round(v) : v.toFixed(1)}${m[3]}`;
      },
    });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce]);
  return <span ref={ref}>{m ? `${m[1]}0${m[3]}` : value}</span>;
}

/**
 * Hero visual of the Why Choose Us page: the 3D artwork (website, phone, stat cards, podium and
 * rising arrow) with every word and icon laid over it, so all of them are editable in the CMS.
 */
export default function HeroGrowthScene() {
  const $t = useCmsText();
  const steps = useCmsData("HeroGrowthScene__steps", steps__cms);
  const nav = useCmsData("HeroGrowthScene__nav", NAV__cms);
  const reduce = !!useReducedMotion();
  const laptopPhoto = $t("HeroGrowthScene__img1", "/why-choose-us/screen-mountain.webp");
  const phonePhoto = $t("HeroGrowthScene__img2", "/why-choose-us/phone-mountain.webp");

  return (
    <motion.div className="@container relative mx-auto w-full max-w-[760px] select-none lg:mr-0 lg:max-w-[860px]" initial={{ opacity: 0, scale: 0.97, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, ease: EASE }}>
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        {/* the picture: only the objects, its backdrop is see-through */}
        {/* eslint-disable-next-line @next/next/no-img-element -- editable picture of any size */}
        <img
          src={$t("HeroGrowthScene__t1", "/why-choose-us/hero-scene-3d.webp")}
          alt={$t("HeroGrowthScene__t2", "A website and a phone on a 3D podium with growth charts and a rising arrow")}
          className="absolute inset-0 h-full w-full"
        />

        {/* the artwork already has the mountain photos; a picture chosen in the CMS covers the visible part */}
        {laptopPhoto !== "/why-choose-us/screen-mountain.webp" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={laptopPhoto} alt="" className="object-cover" style={{ ...at(541, 316, 260, 218), clipPath: "polygon(0 6%, 100% 0, 100% 60%, 49% 62%, 49% 100%, 0 100%)" }} />
        )}
        {phonePhoto !== "/why-choose-us/phone-mountain.webp" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={phonePhoto} alt="" className="object-cover" style={{ ...at(684, 609, 120, 136), clipPath: "polygon(6% 0, 100% 1%, 93% 100%, 0 96%)", borderRadius: u(6) }} />
        )}

        {/* soft pulse on the two points of the arrow */}
        {!reduce &&
          [[199, 455], [483, 276]].map(([x, y]) => (
            <span key={x} aria-hidden className="-translate-x-1/2 -translate-y-1/2" style={at(x, y)}>
              <span className="block animate-ping rounded-full bg-[#6fe4f2]/70" style={{ width: u(18), height: u(18) }} />
            </span>
          ))}

        <p className="whitespace-nowrap font-bold" style={{ ...at(185, 120), color: NAVY, fontSize: u(21), lineHeight: u(29) }}>
          {rich($t("HeroGrowthScene__t3m", "Your Vision<br>Our Execution"))}
        </p>

        {/* website in the picture: menu, headline and button */}
        <ul aria-hidden>
          {nav.slice(0, NAV_AT.length).map((word, i) => (
            <li key={i} className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-medium" style={{ ...at(NAV_AT[i][0], NAV_AT[i][1]), color: i === 0 ? "#6fa8bd" : NAVY, fontSize: u(12.2) }}>
              {word}
            </li>
          ))}
        </ul>
        <p className="font-bold" style={{ ...at(318, 369, 220), color: NAVY, fontSize: u(23), lineHeight: u(34) }}>
          {rich($t("HeroGrowthScene__t5m", "Designed to<br>Engage.<br><span class=\"text-[#0e7c9b]\">Built to Grow.</span>"))}
        </p>
        <span className="flex items-center" style={{ ...at(316, 489), gap: u(8) }}>
          <Link href={$t("HeroGrowthScene__u1", "#how-we-work")} className="inline-flex items-center rounded-full font-medium text-white" style={{ backgroundColor: "#103a66", height: u(27), gap: u(9), paddingInline: u(14), fontSize: u(14) }}>
            {html($t("HeroGrowthScene__t7", "Explore"))}
            <CmsIcon k="HeroGrowthScene__i8" icon={ArrowRight} style={{ width: u(14), height: u(14) }} />
          </Link>
          <span aria-hidden className="inline-flex items-center justify-center rounded-full border border-[#dbe5ee] bg-white/70 text-[#7d93ad]" style={{ width: u(32), height: u(24), fontSize: u(12) }}>→</span>
        </span>

        {/* stat cards */}
        <p className="whitespace-nowrap font-medium" style={{ ...at(83, 549), color: NAVY, fontSize: u(14), lineHeight: u(19) }}>{html($t("HeroGrowthScene__t10", "Performance"))}</p>
        <p className="whitespace-nowrap font-bold" style={{ ...at(83, 572), color: NAVY, fontSize: u(21), lineHeight: u(26) }}>
          <CountUp value={$t("HeroGrowthScene__t11", "+230%")} />
        </p>
        <p className="whitespace-nowrap font-medium" style={{ ...at(470, 558), color: NAVY, fontSize: u(14), lineHeight: u(19) }}>{html($t("HeroGrowthScene__t12", "Leads Generated"))}</p>
        <p className="whitespace-nowrap font-bold" style={{ ...at(470, 583), color: NAVY, fontSize: u(22), lineHeight: u(27) }}>
          <CountUp value={$t("HeroGrowthScene__t13", "+180%")} />
        </p>

        {/* phone: slightly tilted like the picture */}
        <span aria-hidden className="-translate-x-1/2 -translate-y-1/2" style={{ ...at(801, 482), color: NAVY }}>
          <CmsIcon k="HeroGrowthScene__i7" icon={Menu} style={{ width: u(17), height: u(17), display: "block" }} />
        </span>
        <div className="origin-top-left rotate-3" style={at(697, 510, 105)}>
          <p className="font-bold" style={{ color: NAVY, fontSize: u(15), lineHeight: u(18) }}>{html($t("HeroGrowthScene__t8", "Mobile Experience"))}</p>
          <p className="whitespace-nowrap font-medium" style={{ color: TEAL, fontSize: u(13), lineHeight: u(17), marginTop: u(12) }}>{rich($t("HeroGrowthScene__t9m", "Seamless.<br>Fast. Effective."))}</p>
        </div>

        {/* steps on the podium */}
        <ul>
          {steps.slice(0, STEP_AT.length).map((s, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            const [x, iconY, labelY] = STEP_AT[i];
            return (
              <li key={i}>
                <span aria-hidden className="-translate-x-1/2 -translate-y-1/2" style={{ ...at(x, iconY), color: TEAL }}>
                  <Icon strokeWidth={1.5} style={{ width: u(36), height: u(36), display: "block" }} />
                </span>
                <span className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-medium" style={{ ...at(x, labelY), color: NAVY, fontSize: u(16) }}>
                  {s.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}
