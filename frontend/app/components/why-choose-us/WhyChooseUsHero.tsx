"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import HeroGrowthScene from "./HeroGrowthScene";
import { ArtIcon, CmsIcon } from "@/components/cms/CmsIcon";
import { ArrowRight, ChartNoAxesCombined, CodeXml, Play, Rocket, Target } from "lucide-react";

const NAVY = "#132a43";
const TEAL = "#0d9488";
const DEEP_TEAL = "#0f5c56";
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type IconProps = { size?: number; color?: string };
const base = (size: number, color: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const TargetIcon = ({ size = 18, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill={color} stroke="none" />
  </svg>
);
const CodeIcon = ({ size = 18, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <path d="m9 7-5 5 5 5" />
    <path d="m15 7 5 5-5 5" />
  </svg>
);
const ChartUpIcon = ({ size = 18, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <path d="M4 20V13" />
    <path d="M10 20V9" />
    <path d="M16 20v-6" />
    <path d="m20 5-6.5 6.5-3-3L4 15" />
    <path d="M15 5h5v5" />
  </svg>
);
const RocketIcon = ({ size = 18, color = TEAL }: IconProps) => (
  <svg {...base(size, color)}>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
  </svg>
);
const PlayIcon = ({ size = 14, color = NAVY }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M8 5.5v13l11-6.5Z" />
  </svg>
);

const FEATURES__cms = [
  { Icon: Target, Art: TargetIcon, title: "Strategic by Design", desc: "We start with your goals and build with purpose." },
  { Icon: CodeXml, Art: CodeIcon, title: "Built for You", desc: "Custom solutions tailored to your brand and audience." },
  { Icon: ChartNoAxesCombined, Art: ChartUpIcon, title: "Results That Scale", desc: "Future-ready digital experiences that drive growth." },
  { Icon: Rocket, Art: RocketIcon, title: "Beyond Delivery", desc: "We partner with you to optimize, evolve, and grow." },
];

export default function WhyChooseUsHero() {
  const $t = useCmsText();
  const FEATURES = useCmsData("WhyChooseUsHero__FEATURES", FEATURES__cms);
  return (
    <section className="@container relative w-full overflow-hidden bg-[linear-gradient(180deg,#f5f8fb_0%,#eef3f8_100%)] py-9 sm:py-11 lg:pb-6 lg:pt-5">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.08),transparent_70%)]" />
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-0">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="block text-[16px] font-bold uppercase tracking-[0.18em]" style={{ color: TEAL }}>
              {html($t("WhyChooseUsHero__t1", "Why Choose Us?"))}
            </span>
            <i aria-hidden className="mt-3 block h-[2px] w-14 rounded-full" style={{ backgroundColor: TEAL }} />
            <h1 className="font-heading mt-8 text-[clamp(40px,4.6vw,86px)] font-bold leading-[1.08] tracking-[-0.025em]" style={{ color: NAVY }}>
              {rich($t("WhyChooseUsHero__h1m", "We Build<br>What <span class=\"text-[#0d9488]\">Grows</span><br>Your <span class=\"text-[#0d9488] hero-swoosh\">Business.</span>"))}
            </h1>
            <p className="text-body mt-8 max-w-[480px] leading-relaxed 2xl:max-w-[640px] 2xl:text-[21px] text-slate-600">{rich($t("WhyChooseUsHero__t5m", "Strategy. Design. Technology. <span class=\"font-medium text-[#0d9488]\">Growth.</span><br>Everything aligned to deliver real results that matter to you."))}</p>

            <div className="mt-8 grid max-w-[640px] 2xl:max-w-[760px] grid-cols-2 gap-y-7 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
              {FEATURES.map((f, i) => (
                <div key={i} className="pr-4 sm:px-4 sm:first:pl-0">
                  <ArtIcon icon={f.Icon} art={<f.Art size={30} />} size={30} color={TEAL} />
                  <h3 className="mt-4 sm:min-h-[2lh] 2xl:min-h-0 text-[17px] font-bold leading-snug" style={{ color: NAVY }}>{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-500">{f.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href={$t("WhyChooseUsHero__t8", "/contact")}
                className="group inline-flex items-center gap-4 rounded-full py-2 pl-7 pr-2 text-[18px] font-semibold text-white shadow-[0_16px_30px_-14px_rgba(15,92,86,0.7)] transition-transform hover:-translate-y-0.5"
                style={{ backgroundImage: `linear-gradient(90deg, ${NAVY}, ${DEEP_TEAL} 60%, ${TEAL})` }}
              >
                {$t("WhyChooseUsHero__t9", "Let's Build What's Next")}
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-0.5" style={{ color: DEEP_TEAL }}>
                  <CmsIcon k="WhyChooseUsHero__i2" icon={ArrowRight} size={16} strokeWidth={2.4}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg></CmsIcon>
                </span>
              </Link>
              <Link href={$t("WhyChooseUsHero__u1", "#how-we-work")} className="group flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors group-hover:bg-[#e6f4f1]" style={{ borderColor: DEEP_TEAL, color: NAVY }}>
                  <CmsIcon k="WhyChooseUsHero__i1" icon={Play} size={14} color={NAVY}><PlayIcon /></CmsIcon>
                </span>
                <span className="text-left">{rich($t("WhyChooseUsHero__t10m", "<span class=\"block text-[18px] font-semibold text-[#132a43]\">See How We Do It</span><span class=\"block text-[15px] text-slate-500\">Watch 60-sec overview</span>"))}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right: devices on the podium with live, editable overlays */}
          {/* from laptop width up the artwork runs out to the right edge of the screen */}
          <div className="min-w-0 lg:mr-[calc(min(0px,(1640px_-_100cqw)/2)_-_32px)]">
            <HeroGrowthScene />
          </div>
        </div>
      </Container>
    </section>
  );
}
