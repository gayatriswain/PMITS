"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, BarChart3, Gauge, Lock, MessageSquareText, Scaling, ShieldCheck, Users } from "lucide-react";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

const EASE = [0.22, 1, 0.36, 1] as const;
const TEAL = "#0d8a91";
const NAVY = "#0d1b3e";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.08 * i, ease: EASE } }),
};


const features__cms = [{ label: "Secure", icon: ShieldCheck }, { label: "Scalable", icon: Scaling }, { label: "High Performance", icon: Gauge }];

const stats__cms = [
  { value: "2.5x", label: "Faster Development", icon: Gauge },
  { value: "99.9%", label: "Application Uptime", icon: ShieldCheck },
  { value: "60%", label: "Better Performance", icon: BarChart3 },
  { value: "100%", label: "Security Focused", icon: Lock },
  { value: "200+", label: "Projects Delivered", icon: Users },
];

/* ------------------------------------------------------------------ */
/*  "ASP.NET at the core" diagram, drawn in code                       */
/* ------------------------------------------------------------------ */
const tech__cms = [
  { label: "C#", logo: "/aspnet/tech/core-csharp.png" },
  { label: "Entity\nFramework", logo: "/aspnet/tech/core-entity.png" },
  { label: "SQL\nServer", logo: "/aspnet/tech/core-sqlserver.png" },
  { label: "Microsoft\nAzure", logo: "/aspnet/tech/core-azure.png" },
  { label: "Visual\nStudio", logo: "/aspnet/tech/core-visualstudio.png" },
  { label: "Git &\nGitHub", logo: "/aspnet/tech/core-github.png" },
];
// the six places around the centre, on a 1067 x 713 drawing: three on the left, three on the right
const SLOTS = [
  [187, 100], [88, 303], [112, 517],
  [793, 100], [892, 303], [868, 517],
];
const HEX = "M43 4Q50 0 57 4L93 25Q100 29 100 37V78Q100 86 93 90L57 111Q50 115 43 111L7 90Q0 86 0 78V37Q0 29 7 25Z";

function CoreOrbit({ reduce }: { reduce: boolean }) {
  const $t = useCmsText();
  const tech = useCmsData("HireAspNetInnovation__tech", tech__cms);

  return (
    <div className="@container relative mx-auto w-full max-w-[760px] select-none">
      {/* on phones the drawing is centred on the circle and a little wider, with smaller tiles on the same orbit */}
      <div className="@container relative ml-[1.8%] aspect-[1067/713] w-[105%] @[480px]:ml-0 @[480px]:w-full">
      {/* rings, dots and the podium */}
      <svg viewBox="0 0 1067 713" className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden>
        <defs>
          <linearGradient id="coreSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dbe7f3" />
          </linearGradient>
          <radialGradient id="corePool">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#bff3fa" />
            <stop offset="1" stopColor="#5fd3e6" />
          </radialGradient>
        </defs>
        <circle cx="490" cy="343" r="228" stroke="#6cc3d2" strokeOpacity="0.5" strokeWidth="1.4" />
        <circle cx="490" cy="343" r="276" stroke="#4fb6c8" strokeOpacity="0.7" strokeWidth="1.6" />
        <circle cx="490" cy="343" r="372" stroke="#6cc3d2" strokeOpacity="0.45" strokeWidth="1.4" />
        {[[681, 24], [145, 203], [865, 397], [181, 576]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4.5" fill="#17a2b0" opacity="0.8" />
        ))}
        {[[492, 67], [287, 157], [694, 157], [215, 343], [764, 343], [293, 536], [687, 536]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={x === 490 || y === 343 || i === 0 ? 7 : 5} fill="#17a2b0" />
        ))}
        {/* podium */}
        <ellipse cx="490" cy="690" rx="262" ry="30" fill="#1d4f7a" opacity="0.07" />
        <path d="M255 640v22c0 22 105 40 235 40s235-18 235-40v-22z" fill="url(#coreSide)" />
        <ellipse cx="490" cy="640" rx="235" ry="40" fill="#fff" stroke="#d6e4f1" strokeWidth="1.5" />
        <path d="M335 604v22c0 14 69 26 155 26s155-12 155-26v-22z" fill="url(#coreSide)" />
        <ellipse cx="490" cy="604" rx="155" ry="27" fill="#fff" stroke="#d6e4f1" strokeWidth="1.5" />
        <ellipse cx="490" cy="603" rx="138" ry="21" fill="url(#corePool)" />
        <ellipse cx="490" cy="603" rx="100" ry="13" stroke="#fff" strokeWidth="3" opacity="0.9" />
        {!reduce && (
          <motion.ellipse cx="490" cy="603" rx="138" ry="21" stroke="#35c6dc" strokeWidth="3" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.8, repeat: Infinity }} />
        )}
      </svg>

      {/* centre */}
      <motion.div
        className="absolute left-[26.9%] top-[19.7%] flex aspect-square w-[38%] @[480px]:left-[29.9%] @[480px]:top-[24.4%] @[480px]:w-[32%] flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#ffffff_55%,#eaf2f9_100%)] text-center shadow-[0_0_0_1.1cqw_rgba(255,255,255,0.75),0_0_0_1.25cqw_rgba(160,215,232,0.35),0_3.4cqw_6cqw_-1.6cqw_rgba(30,90,140,0.34),inset_0_-1.4cqw_3cqw_rgba(170,200,225,0.25)]"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <img src={$t("HireAspNetInnovation__coreLogo", "/aspnet/tech/core-ribbon.png")} alt="" className="h-[36%] w-[72%] object-contain" />
        <span className="font-heading mt-[0.6cqw] text-[length:max(15px,4.1cqw)] font-extrabold leading-none" style={{ color: NAVY }}>{$t("HireAspNetInnovation__coreTitle", "ASP.NET")}</span>
        <span className="mt-[1.4cqw] max-w-[86%] text-balance text-[length:max(9px,calc(1.75cqw+2.5px))] font-bold uppercase leading-[1.35] tracking-[0.03em]" style={{ color: TEAL }}>
          {$t("HireAspNetInnovation__coreText", "At the core of every solution")}
        </span>
      </motion.div>

      {/* technologies floating on the orbit */}
      <ul className="absolute inset-0">
        {tech.map((t, k) => {
          // the six coded places; with more tiles than that they are spread evenly around the centre
          const angle = (-90 + (k * 360) / tech.length) * (Math.PI / 180);
          const [x, y] = tech.length <= SLOTS.length ? SLOTS[k] : [490 + 390 * Math.cos(angle), 356 + 270 * Math.sin(angle)];
          return (
            <motion.li
              key={k}
              className="absolute left-(--x) top-(--y) w-[17.5%] -translate-x-1/2 -translate-y-1/2 @[480px]:w-[16.5%]"
              style={{ "--x": `clamp(9%, ${(x / 1067) * 100}%, 91%)`, "--y": `${(y / 713) * 100}%` } as React.CSSProperties}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 + k * 0.1, ease: EASE }}
            >
              <motion.div className="relative aspect-[100/115]" animate={reduce ? undefined : { y: [0, -5, 0] }} transition={{ duration: 4 + k * 0.4, repeat: Infinity, ease: "easeInOut" }}>
                <svg viewBox="0 0 100 115" className="absolute inset-0 h-full w-full overflow-visible [filter:drop-shadow(0_1cqw_1.4cqw_rgba(30,80,130,0.18))]" aria-hidden>
                  <path d={HEX} fill="#fff" />
                </svg>
                <div className="relative flex h-full flex-col items-center justify-center gap-[0.9cqw] px-[3%] text-center @[480px]:px-[9%]">
                  {t.logo ? <img src={t.logo} alt="" className="h-[33%] w-[52%] object-contain" /> : null}
                  <span className="max-w-full whitespace-pre-line text-[length:max(9px,calc(1.7cqw+2.6px))] font-bold leading-[1.15]" style={{ color: NAVY }}>{t.label}</span>
                </div>
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
      </div>
    </div>
  );
}

/** "Code that performs." - ASP.NET at the core of the tech stack, with headline numbers. */
export default function HireAspNetInnovation() {
  const $t = useCmsText();
  const features = useCmsData("HireAspNetInnovation__features", features__cms);
  const stats = useCmsData("HireAspNetInnovation__stats", stats__cms);
  const reduce = !!useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f8fc_100%)] pb-10 pt-16 sm:pb-14 sm:pt-20">
      <Container className="relative max-w-[1300px]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
            <motion.p variants={fadeUp} className="flex items-center gap-3 text-[15px] font-bold uppercase tracking-[0.24em]" style={{ color: TEAL }}>
              <i aria-hidden className="h-[2px] w-10 bg-[#0d8a91]/70" />
              {html($t("HireAspNetInnovation__t1", "Built on innovation"))}
            </motion.p>
            <h2 className="text-h1 font-heading mt-6 font-extrabold uppercase leading-[1] tracking-[-0.01em]" style={{ color: NAVY }}>
              <motion.span variants={fadeUp} custom={1} className="block">{html($t("HireAspNetInnovation__t2", "Code that"))}</motion.span>
              <motion.span variants={fadeUp} custom={2} className="block bg-[linear-gradient(95deg,#0b6f78,#1596a5_55%,#0d8a91)] bg-clip-text pb-1 text-transparent">
                {html($t("HireAspNetInnovation__t3", "Performs."))}
              </motion.span>
            </h2>
            <motion.p variants={fadeUp} custom={3} className="text-body mt-6 max-w-[440px] text-slate-600">
              {rich($t("HireAspNetInnovation__t4", "ASP.NET at the core. Modern technologies around it. Extraordinary solutions for your business."))}
            </motion.p>
            <motion.div variants={fadeUp} custom={4} className="mt-8 flex flex-wrap gap-4">
              <Link
                href={$t("HireAspNetInnovation__t5", "#aspnet-contact")}
                className="group inline-flex items-center gap-3 rounded-xl px-5 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.04em] sm:px-6 sm:py-4 sm:text-[16px] sm:tracking-[0.06em] text-white shadow-[0_16px_30px_-16px_rgba(13,138,145,0.9)] transition-transform hover:-translate-y-0.5"
                style={{ backgroundImage: "linear-gradient(135deg,#0b6f78,#13a0a9)" }}
              >
                {$t("HireAspNetInnovation__t6", "Start a project")}
                <CmsIcon k="HireAspNetInnovation__i9" icon={ArrowRight} className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={$t("HireAspNetInnovation__t7", "/contact")}
                className="group inline-flex items-center gap-3 rounded-xl border border-[#0d8a91]/45 bg-white px-5 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.04em] sm:px-6 sm:py-4 sm:text-[16px] sm:tracking-[0.06em] transition-colors hover:border-[#0d8a91] hover:bg-[#f0fbfb]"
                style={{ color: NAVY }}
              >
                {$t("HireAspNetInnovation__t8", "Talk to an expert")}
                <CmsIcon k="HireAspNetInnovation__i10" icon={MessageSquareText} className="h-5 w-5" style={{ color: TEAL }} />
              </Link>
            </motion.div>
            <motion.ul variants={fadeUp} custom={5} className="mt-9 grid grid-cols-3 divide-x divide-slate-200 sm:flex sm:flex-wrap sm:items-center sm:gap-y-4">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <li key={i} className="flex flex-col items-center gap-2 px-1.5 text-center sm:flex-row sm:gap-3 sm:px-5 sm:text-left sm:first:pl-0">
                    <Icon className="h-8 w-8 shrink-0" strokeWidth={1.5} style={{ color: TEAL }} />
                    <span className="max-w-[110px] text-[11px] font-bold uppercase leading-tight tracking-[0.03em] sm:text-[15px] sm:tracking-[0.06em]" style={{ color: NAVY }}>{f.label}</span>
                  </li>
                );
              })}
            </motion.ul>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <span aria-hidden className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(90,200,235,0.35),transparent_70%)] blur-2xl" />
            <CoreOrbit reduce={reduce} />
          </motion.div>
        </div>

        {/* numbers */}
        <motion.ul
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-12 grid grid-cols-1 divide-y divide-slate-100 rounded-[24px] border border-slate-100 bg-white px-5 py-1.5 shadow-[0_24px_54px_-36px_rgba(13,27,62,0.45)] sm:grid-cols-3 sm:gap-x-3 sm:gap-y-8 sm:divide-y-0 sm:px-8 sm:py-8 lg:grid-cols-5 lg:divide-x lg:divide-slate-200/80"
        >
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={i} className="flex items-center gap-3.5 py-3 sm:gap-4 sm:py-0 lg:justify-center lg:gap-3 lg:px-2 xl:gap-4 xl:px-4">
                <span className="grid h-11 w-11 shrink-0 sm:h-12 sm:w-12 place-items-center rounded-full bg-[#f3f8fa] ring-1 ring-[#e2eef2] xl:h-[68px] xl:w-[68px]" style={{ color: TEAL }}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 xl:h-8 xl:w-8" strokeWidth={1.5} />
                </span>
                <span className="flex min-w-0 flex-1 items-baseline gap-3 sm:block">
                  <span className="font-heading block w-[64px] shrink-0 text-[19px] font-bold leading-none sm:w-auto sm:text-h4" style={{ color: TEAL }}>{s.value}</span>
                  <span className="block text-[13px] leading-snug text-slate-600 sm:mt-1.5 sm:max-w-[110px] sm:text-[length:calc(var(--fs-caption)+3px)]">{s.label}</span>
                </span>
              </li>
            );
          })}
        </motion.ul>

        <div className="mt-10 text-center">
          <p className="text-[length:calc(var(--fs-small)+3px)] leading-[1.5] text-slate-600">{rich($t("HireAspNetInnovation__t11", "Ready to build powerful, scalable and future-ready solutions with ASP.NET?"))}</p>
          <div className="mt-3 flex items-center justify-center gap-5">
            <i aria-hidden className="hidden h-px w-24 bg-slate-300 sm:block lg:w-40" />
            <Link
              href={$t("HireAspNetInnovation__t12", "#aspnet-contact")}
              className="group inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.08em] sm:text-[15px] sm:tracking-[0.14em]"
              style={{ color: TEAL }}
            >
              {$t("HireAspNetInnovation__t13", "Let's build something amazing together")}
              <CmsIcon k="HireAspNetInnovation__i11" icon={ArrowRight} className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <i aria-hidden className="hidden h-px w-24 bg-slate-300 sm:block lg:w-40" />
          </div>
        </div>
      </Container>
    </section>
  );
}
