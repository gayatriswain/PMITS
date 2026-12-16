"use client";

import { motion, type Variants } from "framer-motion";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { ArtIcon, CmsIcon } from "@/components/cms/CmsIcon";
import { ChartColumnIncreasing, ExternalLink, Heart, MessageSquareText, Star, Users } from "lucide-react";

const caveat = { className: "font-caveat" }; // global font from app/layout.tsx

const INK = "#0d1b33";
const TEAL = "#0e7490";
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

type IconProps = { size?: number; color?: string };
const base = (size: number, color: string, strokeWidth = 1.7) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const StarIcon = ({ size = 16, color = "#f59e0b" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
    <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z" />
  </svg>
);
const ChatIcon = ({ size = 18, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <path d="M4 5h16v11H9l-5 4Z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </svg>
);
const ExternalIcon = ({ size = 14, color = TEAL }: IconProps) => (
  <svg {...base(size, color, 2)}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);
const UsersIcon = ({ size = 22, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20a6 6 0 0 1 12 0" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M16 14.2a4.5 4.5 0 0 1 5.5 4.3" />
  </svg>
);
const StarLineIcon = ({ size = 22, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
  </svg>
);
const TrendIcon = ({ size = 22, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />
  </svg>
);

type Platform = {
  name: string;
  /** Round logo on top of the card; replaceable from the CMS. */
  image: string;
  score: string;
  sub: string;
  accent: string;
  href: string;
  stars: "five" | "one";
};

// placeholder figures from the design: swap in the real profile links and ratings before launch
const PLATFORMS__cms: Platform[] = [
  { name: "Clutch", image: "/testimonial-platforms/clutch.png", score: "5.0", sub: "50+ reviews", accent: "#17313b", href: "https://clutch.co", stars: "five" },
  { name: "GoodFirms", image: "/testimonial-platforms/goodfirms.png", score: "4.9", sub: "35+ reviews", accent: "#1d6af2", href: "https://www.goodfirms.co", stars: "five" },
  { name: "Upwork", image: "/testimonial-platforms/upwork.png", score: "100%", sub: "Job Success Score", accent: "#14a800", href: "https://www.upwork.com", stars: "one" },
  { name: "Trustpilot", image: "/testimonial-platforms/trustpilot.png", score: "4.8", sub: "80+ reviews", accent: "#00b67a", href: "https://www.trustpilot.com", stars: "five" },
];

const STATS__cms = [
  { Icon: Users, Art: UsersIcon, value: "10K+", label: "Happy Clients" },
  { Icon: Star, Art: StarLineIcon, value: "4.8", suffix: "/5", label: "Average Rating" },
  { Icon: ChartColumnIncreasing, Art: TrendIcon, value: "98%", label: "Client Satisfaction" },
  { Icon: MessageSquareText, Art: ChatIcon, value: "1K+", label: "Positive Reviews" },
];

function PlatformCard({ p, i }: { p: Platform; i: number }) {
  const $t = useCmsText();
  return (
    <motion.li
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.12 }}
      className="relative pt-12"
    >
      {/* the platform's mark in a white disc, sitting on the card's top edge */}
      <span className="absolute left-1/2 top-0 z-10 h-[88px] w-[88px] -translate-x-1/2 rounded-full bg-white p-2 shadow-[0_14px_30px_-14px_rgba(13,27,51,0.45)] ring-1 ring-slate-100">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.name} className="h-full w-full rounded-full object-contain" />
        ) : (
          <span className="flex h-full w-full items-center justify-center rounded-full text-[24px] font-bold text-white" style={{ background: p.accent }}>
            {p.name.charAt(0)}
          </span>
        )}
      </span>
      <div className="h-full rounded-2xl border-t-[3px] bg-white px-5 pb-5 pt-14 shadow-[0_22px_44px_-26px_rgba(13,27,51,0.45)] ring-1 ring-slate-100" style={{ borderTopColor: p.accent }}>
        <h3 className="text-h6 font-semibold" style={{ color: INK }}>
          {p.name}
        </h3>
        <p className="mt-3 flex items-center gap-2">
          <span className="text-[26px] font-bold leading-none" style={{ color: INK }}>
            {p.score}
          </span>
          <span className="flex gap-0.5" aria-label={p.stars === "five" ? `${p.score} out of 5 stars` : undefined}>
            {p.stars === "five" ? Array.from({ length: 5 }).map((_, k) => <CmsIcon k="TestimonialsPlatforms__i1" icon={Star} className="h-[15px] w-[15px]" key={k} color="#f59e0b" fill="#f59e0b"><StarIcon size={15} /></CmsIcon>) : <CmsIcon k="TestimonialsPlatforms__i2" icon={Star} className="h-5 w-5" color="#14a800" fill="#14a800"><StarIcon size={20} color="#14a800" /></CmsIcon>}
          </span>
        </p>
        <p className="text-small mt-2 text-slate-500">{p.sub}</p>
        <a
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-[15.5px] font-medium transition-colors hover:bg-slate-50"
          style={{ color: p.accent === "#17313b" ? INK : p.accent }}
        >
          {html($t("TestimonialsPlatforms__t4", "View on "))}{p.name}
          <CmsIcon k="TestimonialsPlatforms__i3" icon={ExternalLink} className="h-3.5 w-3.5"><ExternalIcon size={14} color={p.accent === "#17313b" ? INK : p.accent} /></CmsIcon>
        </a>
      </div>
    </motion.li>
  );
}

/* Glossy speech bubble, tilted a little like it's floating in space */
function Bubble({ children, className, tilt, delay }: { children: React.ReactNode; className: string; tilt: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={`pointer-events-none absolute ${className}`}
      aria-hidden
    >
      <div style={{ transform: tilt }}>{children}</div>
    </motion.div>
  );
}

export default function TestimonialsPlatforms() {
  const $t = useCmsText();
  const PLATFORMS = useCmsData("TestimonialsPlatforms__PLATFORMS", PLATFORMS__cms);
  const STATS = useCmsData("TestimonialsPlatforms__STATS", STATS__cms);
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#f6f9fc] via-white to-[#f6f9fc] py-16 lg:py-20">
      {/* faint dotted arc sweeping over the cards */}
      <svg className="pointer-events-none absolute left-1/2 top-16 hidden h-[160px] w-[900px] -translate-x-[20%] lg:block" viewBox="0 0 900 160" fill="none" aria-hidden>
        <path d="M0 150C200 20 600 0 900 40" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" />
      </svg>

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,330px)_1fr] lg:gap-8">
          {/* left copy, with the stars bubble under it */}
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="relative lg:pb-28">
            <motion.p variants={fadeUp} className="text-caption flex items-center gap-2 font-semibold uppercase tracking-[0.12em]" style={{ color: TEAL }}>
              <CmsIcon k="TestimonialsPlatforms__i4" icon={MessageSquareText} className="h-[17px] w-[17px]"><ChatIcon size={17} /></CmsIcon>
              {rich($t("TestimonialsPlatforms__t5", "Loved Across Platforms"))}</motion.p>
            <motion.h2 variants={fadeUp} className="text-h2 mt-4 font-bold tracking-tight">
              <span className="block" style={{ color: INK }}>
                {html($t("TestimonialsPlatforms__t6", "Reviews That"))}</span>
              <span style={{ color: TEAL }}>{html($t("TestimonialsPlatforms__t7", "Speak for Us"))}</span>
            </motion.h2>
            <motion.svg variants={fadeUp} className="mt-2" width="180" height="12" viewBox="0 0 180 12" fill="none" aria-hidden>
              <path d="M3 9C60 3 120 2 177 5" stroke={TEAL} strokeWidth="2.5" strokeLinecap="round" />
            </motion.svg>
            <motion.p variants={fadeUp} className="text-body mt-5 text-slate-600">{rich($t("TestimonialsPlatforms__t8m", "Real feedback from real platforms.<br>See why businesses trust and recommend <span class=\"font-semibold text-[#0e7490]\">ProManage IT Solutions.</span>"))}</motion.p>

            <Bubble className="left-[10%] top-[calc(100%-80px)] hidden lg:block" tilt="perspective(700px) rotateY(18deg) rotateZ(-8deg)" delay={0.6}>
              <span
                className="relative flex items-center gap-1 rounded-2xl bg-gradient-to-br from-white to-[#eef2f7] px-4 py-3"
                style={{ boxShadow: "inset 0 1px 0 #fff, 4px 6px 0 -1px #dbe3ee, 0 24px 40px -20px rgba(13,27,51,0.45)" }}
              >
                {Array.from({ length: 5 }).map((_, k) => (
                  <span key={k} className="drop-shadow-[0_2px_2px_rgba(180,83,9,0.45)]">
                    <CmsIcon k="TestimonialsPlatforms__i5" icon={Star} className="h-[30px] w-[30px]" color="#f59e0b" fill="#f59e0b"><StarIcon size={30} /></CmsIcon>
                  </span>
                ))}
                <span className="absolute -bottom-3 left-8 h-5 w-5 rotate-45 rounded-sm bg-[#eef2f7] shadow-[3px_3px_0_-1px_#dbe3ee]" />
              </span>
            </Bubble>
          </motion.div>

          {/* platform cards, the heart bubble above them, and the stats strip under */}
          <div className="relative">
            <Bubble className="-top-14 left-[46%] hidden lg:block" tilt="perspective(600px) rotateY(-18deg) rotateZ(10deg)" delay={0.9}>
              <span
                className="relative flex h-16 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7dd3fc] to-[#0ea5e9]"
                style={{ boxShadow: "inset 0 2px 0 rgba(255,255,255,0.6), 4px 6px 0 -1px #0284c7, 0 22px 36px -18px rgba(2,132,199,0.6)" }}
              >
                <CmsIcon k="TestimonialsPlatforms__i6" icon={Heart} className="h-8 w-8" color="#fff" fill="#fff">
                  <svg width="32" height="30" viewBox="0 0 24 22" fill="#fff" aria-hidden>
                    <path d="M12 21S2 14.6 2 7.5A5 5 0 0 1 12 4.6 5 5 0 0 1 22 7.5C22 14.6 12 21 12 21Z" />
                  </svg>
                </CmsIcon>
                <span className="absolute -bottom-2.5 left-4 h-5 w-5 rotate-45 rounded-sm bg-[#0ea5e9]" />
              </span>
            </Bubble>

            <ul className="relative grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
              {PLATFORMS.map((p, i) => (
                <PlatformCard key={p.name} p={p} i={i} />
              ))}
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          className="relative mt-10 grid grid-cols-2 gap-y-6 rounded-2xl bg-white/90 px-4 py-5 shadow-[0_24px_50px_-26px_rgba(13,27,51,0.4)] ring-1 ring-slate-100 md:grid-cols-4 lg:ml-[14%]"
        >
          {STATS.map((s, i) => (
            <div key={s.label} className={`flex items-center justify-center gap-3 px-3 ${i > 0 ? "md:border-l md:border-dashed md:border-slate-200" : ""}`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-50">
                <ArtIcon icon={s.Icon} art={<s.Art size={22} color={TEAL} />} className="h-[22px] w-[22px]" color={TEAL} />
              </span>
              <span className="leading-tight">
                <span className="block text-[22px] font-bold" style={{ color: INK }}>
                  {s.value}
                  {s.suffix && <span className="text-[16px] font-semibold text-slate-500">{s.suffix}</span>}
                </span>
                <span className="block text-[15.5px] text-slate-500">{s.label}</span>
              </span>
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`${caveat.className} relative mx-auto mt-8 w-fit text-[26px]`}
          style={{ color: INK }}
        >
          {rich($t("TestimonialsPlatforms__t11", "Trusted by businesses. Loved by clients."))}<svg className="absolute -bottom-1 right-0 h-2 w-1/2" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden>
            <path d="M2 6C30 2 70 1 98 4" stroke={TEAL} strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </svg>
        </motion.p>
      </Container>
    </section>
  );
}
