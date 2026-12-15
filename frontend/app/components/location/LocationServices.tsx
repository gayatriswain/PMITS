"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../shared/Container";
import { ArrowIcon, BuildingIcon, CartIcon, CheckIcon, GearIcon, PencilIcon, PinIcon, PlusIcon, SearchIcon, TrophyIcon, UsersIcon } from "../shared/icons";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { ArtIcon, CmsIcon } from "@/components/cms/CmsIcon";
import { ArrowRight, Building2, Check, MapPin, PencilLine, Plus, Search, Settings, ShoppingCart, Trophy, Users } from "lucide-react";

const NAVY = "#132a43";

const TEAL = "#0d9488";

const DARK = "#0b3b35";

const digitalServiceHighlights__cms = [
  { Icon: MapPin, Art: PinIcon, title: "Local Focus", desc: "Deep understanding of Noida market & customer behavior." },
  { Icon: Users, Art: UsersIcon, title: "Business Growth", desc: "Solutions designed to generate leads, sales & growth." },
  { Icon: Trophy, Art: TrophyIcon, title: "Proven Results", desc: "Transparent work. Measurable results. Long-term impact." },
];

const wpChecklist__cms = [
  "Custom WordPress Website Design",
  "Theme Customization & Development",
  "Plugin Development & Integration",
  "WooCommerce Development",
  "Website Migration to WordPress",
  "Speed Optimization & Performance",
  "Security, Maintenance & Support",
];

const wpServiceCards__cms = [
  {
    Icon: Search,
    Art: SearchIcon,
    number: "01",
    title: "SEO Services",
    desc: "Rank higher on Google and attract the right customers in Noida.",
    cta: "Explore SEO",
    href: "/seo",
  },
  {
    Icon: ShoppingCart,
    Art: CartIcon,
    number: "02",
    title: "E-commerce Development",
    desc: "Build online stores that convert visitors into paying customers.",
    cta: "Explore E-commerce",
    href: "/web-software/shopify-web-design",
  },
  {
    Icon: PencilLine,
    Art: PencilIcon,
    number: "03",
    title: "Website Design",
    desc: "Beautiful, responsive and conversion-focused websites for businesses.",
    cta: "Explore Design",
    href: "/web-software/website-development",
  },
  {
    Icon: Settings,
    Art: GearIcon,
    number: "04",
    title: "Website Maintenance",
    desc: "Keep your website secure, updated and performing at its best.",
    cta: "Explore Maintenance",
    href: "/web-software/web-hosting",
  },
];

const noidaLocations__cms = [
  { Icon: Building2, Art: BuildingIcon, name: "Sector 62", sub: "Noida" },
  { Icon: Building2, Art: BuildingIcon, name: "Sector 18", sub: "Noida" },
  { Icon: Building2, Art: BuildingIcon, name: "Sector 126", sub: "Noida" },
  { Icon: Building2, Art: BuildingIcon, name: "Greater Noida", sub: "West" },
  { Icon: Building2, Art: BuildingIcon, name: "Noida Extension", sub: "NCR" },
];

/** Moved out of app/location/page.tsx so its content can be edited in the CMS (markup unchanged). */
export default function LocationServices({ slot1 }: { slot1: ReactNode }) {
  const $t = useCmsText();
  const digitalServiceHighlights = useCmsData("LocationServices__digitalServiceHighlights", digitalServiceHighlights__cms);
  const wpChecklist = useCmsData("LocationServices__wpChecklist", wpChecklist__cms);
  const wpServiceCards = useCmsData("LocationServices__wpServiceCards", wpServiceCards__cms);
  const noidaLocations = useCmsData("LocationServices__noidaLocations", noidaLocations__cms);
  return (
    <section className="pt-4 pb-6 sm:pb-12 md:pb-16">
      <Container>
      <div className="mx-auto lg:w-[90%]">
        {slot1}

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 sm:gap-10 xl:grid-cols-[1fr_1.15fr] xl:items-center">
          <div>
            <span
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
              style={{ color: TEAL }}
            >
              <span className="h-px w-5" style={{ backgroundColor: TEAL }} />
              {html($t("LocationServices__t1", "Our Digital Services in Noida"))}</span>
            <h2 className="text-h2 mt-3 font-serif font-bold" style={{ color: NAVY }}>{rich($t("LocationServices__t2m", "Digital Solutions<br>That Drive Growth <span class=\"text-[#0d9488]\">in Noida</span>"))}</h2>
            <p className="text-small mt-4 max-w-md text-slate-600">
              {rich($t("LocationServices__t5", "From WordPress development to powerful SEO strategies, we provide end-to-end digital solutions tailored for businesses in Noida."))}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {digitalServiceHighlights.map((h) => (
              <div
                key={h.title}
                className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-0.5 rounded-2xl border border-slate-100 p-4 text-left sm:flex sm:flex-col sm:gap-2 sm:text-center"
              >
                <span
                  className="row-span-2 flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ backgroundColor: "#e6f6f4", color: TEAL }}
                >
                  <ArtIcon icon={h.Icon} art={<h.Art />} className="h-5 w-5" />
                </span>
                <p className="text-small font-bold" style={{ color: NAVY }}>
                  {h.title}
                </p>
                <p className="text-caption text-slate-500">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WordPress development focus */}
        <div className="relative mt-8 w-full rounded-[2rem] border sm:mt-10 border-slate-200/80 bg-slate-50/60 p-6 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.2)] sm:p-10">
          {/* Badge straddling the top border, masking the line right behind the text */}
          <span
            className="absolute left-1/2 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap bg-white px-3 text-xs font-bold uppercase tracking-widest sm:gap-3 sm:px-4"
            style={{ color: TEAL }}
          >
            <span
              className="h-1 w-3 sm:w-10"
              style={{
                backgroundImage: `radial-gradient(${TEAL} 1px, transparent 1.5px)`,
                backgroundSize: "7px 100%",
                backgroundRepeat: "repeat-x",
              }}
            />
            {html($t("LocationServices__t6", "What We Do Best"))}<span
              className="h-1 w-3 sm:w-10"
              style={{
                backgroundImage: `radial-gradient(${TEAL} 1px, transparent 1.5px)`,
                backgroundSize: "7px 100%",
                backgroundRepeat: "repeat-x",
              }}
            />
          </span>

          <div className="mx-auto max-w-2xl pt-2 text-center">
            <h2 className="text-h2 mt-3 font-serif font-bold" style={{ color: NAVY }}>{rich($t("LocationServices__t7m", "WordPress Development Services <span class=\"text-[#0d9488]\">in Noida</span>"))}</h2>
            <p className="text-small mt-3 text-slate-500">
              {rich($t("LocationServices__t9", "We build fast, secure, scalable and SEO-friendly WordPress websites that help businesses in Noida establish a strong online presence."))}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
            {/* Left: WordPress focus card */}
            <div className="flex gap-4">
              <div className="hidden shrink-0 flex-col items-center gap-3 lg:flex">
                <span
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {html($t("LocationServices__t10", "Our Core Focus"))}</span>
                <span className="h-16 w-px bg-slate-200" />
              </div>
              <div className="min-w-0 flex-1 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:content-center md:max-lg:gap-x-8">
                <div className="relative h-28 w-28">
                  {/* Orbit ring with revolving dots */}
                  <div className="animate-orbit-spin absolute inset-0">
                    <span
                      className="absolute inset-0 rounded-full border border-dashed"
                      style={{ borderColor: "rgba(13,148,136,0.3)" }}
                    />
                    {[0, 120, 240].map((deg) => (
                      <span
                        key={deg}
                        className="absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: TEAL, transform: `rotate(${deg}deg) translateX(3.5rem)` }}
                      />
                    ))}
                  </div>

                  {/* Static WordPress badge */}
                  <Image
                    src={$t("LocationServices__t11", "/wordpress-logo-svgrepo-com.webp")}
                    alt={$t("LocationServices__t12", "WordPress")}
                    width={64}
                    height={64}
                    className="absolute inset-0 m-auto h-16 w-16 rounded-full"
                  />
                </div>
                <h3 className="text-h5 mt-4 font-bold" style={{ color: NAVY }}>{rich($t("LocationServices__t13m", "WordPress Development<br><span class=\"text-[#0d9488]\">Services in Noida</span>"))}</h3>
                <ul className="mt-4 flex flex-col gap-2.5 md:max-lg:col-start-2 md:max-lg:row-span-3 md:max-lg:row-start-1 md:max-lg:mt-0 md:max-lg:self-center">
                  {wpChecklist.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <CmsIcon k="LocationServices__i1" icon={Check} className="h-2.5 w-2.5" strokeWidth={3}><CheckIcon className="h-2.5 w-2.5" /></CmsIcon>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href={$t("LocationServices__t15", "/contact")}
                    className="flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: DARK }}
                  >
                    {$t("LocationServices__t16", "Discuss Your Project ")}<CmsIcon k="LocationServices__i2" icon={ArrowRight} className="h-3.5 w-3.5"><ArrowIcon /></CmsIcon>
                  </Link>
                  <Link
                    href={$t("LocationServices__t17", "/portfolio")}
                    className="flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                    style={{ color: TEAL }}
                  >
                    {$t("LocationServices__t18", "View Our Work")}<span
                      className="flex h-5 w-5 items-center justify-center rounded-full border"
                      style={{ borderColor: TEAL }}
                    >
                      <CmsIcon k="LocationServices__i3" icon={Plus} className="h-2.5 w-2.5"><PlusIcon className="h-2.5 w-2.5" /></CmsIcon>
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: 2x2 service cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {wpServiceCards.map((c) => (
                <div
                  key={c.title}
                  className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5"
                >
                  <span
                    className="pointer-events-none absolute right-4 top-2 text-3xl font-extrabold text-slate-100"
                    aria-hidden
                  >
                    {c.number}
                  </span>
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{ backgroundImage: `linear-gradient(135deg, ${DARK}, ${TEAL})`, color: "#ffffff" }}
                  >
                    <ArtIcon icon={c.Icon} art={<c.Art />} className="h-5 w-5" />
                  </span>
                  <p className="text-body mt-3 font-bold" style={{ color: NAVY }}>
                    {c.title}
                  </p>
                  <p className="text-caption mt-1.5 text-slate-500">{c.desc}</p>
                  <Link
                    href={c.href}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-80"
                    style={{ color: TEAL }}
                  >
                    {c.cta} <CmsIcon k="LocationServices__i4" icon={ArrowRight} className="h-3.5 w-3.5"><ArrowIcon /></CmsIcon>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Local presence across Noida & NCR */}
        <div className="mt-6 flex flex-col items-center gap-5 rounded-3xl border border-slate-100 bg-[#F4F8F9] p-[10px] shadow-[0_20px_60px_-30px_rgba(15,23,42,0.2)] sm:mt-8 sm:gap-8 xl:flex-row xl:gap-10">
          <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl sm:w-48 xl:w-44">
            <Image src={$t("LocationServices__t19", "/local area.webp")} alt={$t("LocationServices__t20", "Noida skyline")} fill className="object-contain sm:object-cover" />
          </div>

          <div className="text-center xl:max-w-xs xl:shrink-0 xl:text-left">
            <p className="text-caption font-bold uppercase tracking-widest" style={{ color: TEAL }}>
              {rich($t("LocationServices__t21", "Local Roots. Better Results."))}</p>
            <h3 className="text-h6 mt-2 font-bold" style={{ color: NAVY }}>{rich($t("LocationServices__t22m", "Proudly Serving Businesses Across <span class=\"text-[#0d9488]\">Noida</span>"))}</h3>
            <p className="text-small mt-2 text-slate-500">
              {rich($t("LocationServices__t24", "We work with companies and startups in all major sectors and locations of Noida & NCR."))}</p>
          </div>

          <span className="hidden h-20 w-px bg-slate-200 xl:block" />

          <div className="flex w-full flex-1 flex-wrap justify-center gap-x-3 gap-y-5 pb-4 xl:grid xl:grid-cols-5 xl:pb-0">
            {noidaLocations.map((l) => (
              <div key={l.name} className="flex w-[calc(33.333%-0.5rem)] flex-col items-center gap-2 text-center sm:w-28 xl:w-auto">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white"
                  style={{ color: TEAL }}
                >
                  <ArtIcon icon={l.Icon} art={<l.Art />} className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <p className="text-caption font-bold" style={{ color: NAVY }}>
                  {l.name}
                </p>
                <p className="text-[10px] text-slate-400">{l.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </Container>
    </section>
  );
}
