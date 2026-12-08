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
import { tintOf, wallProjects, type HeroProject } from "./heroProjects";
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
/*  Continuous 3D Concave Amphitheater Math (exact keystone curve & motion)   */
/* -------------------------------------------------------------------------- */

/** One project as a card: its image, with name and category underneath. */
function ProjectCard({ project }: { project: HeroProject }) {
  const src = project.image!;
  return (
    <div className="flex h-full w-full flex-col bg-white text-left">
      <div className="relative min-h-0 flex-1 bg-slate-100">
        <Image src={src} alt={project.name} fill sizes="(max-width: 639px) 100vw, 320px" unoptimized={/^https?:\/\//.test(src)} className="object-cover" />
      </div>
      <div className="flex items-center gap-2 px-3 py-2">
        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: project.accent || "#0d9488" }} />
        <span className="min-w-0">
          <span className="block truncate text-[12px] font-bold leading-tight text-[#0f2340]">{project.name}</span>
          {project.category && <span className="block truncate text-[10px] leading-tight text-slate-500">{project.category}</span>}
        </span>
      </div>
    </div>
  );
}

const MIN_CARDS = 9;

function heroScreens(projects: HeroProject[] | undefined): ScreenEntry[] {
  return wallProjects(projects, MIN_CARDS).map((p, i) => ({
    id: `${p.slug}-${i}`,
    title: p.name,
    href: `/portfolio/${p.slug}`,
    tint: tintOf(p.accent, 0.2),
    render: () => <ProjectCard project={p} />,
  }));
}

const STAGE = { w: 1440, h: 360 };
const CARD_BASE = { w: 224, h: 188 };
const INITIAL_PHASE = 3; // card at this index starts in the centre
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
    <section className={`relative overflow-hidden bg-white pt-10 sm:pt-12 lg:pt-12 ${screens.length ? "pb-0" : "pb-16"}`}>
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
      {screens.length > 0 && (<motion.div
        className="relative z-10 -mt-6 hidden w-full sm:block lg:-mt-12"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
      >
        <ConcaveShowcaseStage screens={screens} projects={projects} />
      </motion.div>)}
    </section>
  );
}
