"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Container from "../shared/Container";

const NAVY = "#0f2340";
const TEAL = "#0d9488";
const EASE = [0.22, 1, 0.36, 1] as const;

export type PortfolioCardItem = {
  id: string;
  slug?: string;
  name: string;
  client?: string;
  category: string;
  summary: string;
  impact?: string;
  image?: string;
  unoptimized?: boolean;
  technologies: string[];
};

const CURATED_PROJECTS: PortfolioCardItem[] = [
  {
    id: "gvs",
    name: "Genuine Verification Services",
    client: "GVS Global Screening",
    category: "Web & CRM",
    summary: "Enterprise verification portal with automated background checks, client workflows, and real-time reporting dashboards.",
    impact: "3x faster candidate screening turnaround",
    image: "/case-educlimb.webp",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    id: "diasporaheart",
    name: "DiasporaHeart Social Platform",
    client: "DiasporaHeart Inc.",
    category: "Mobile Apps",
    summary: "Cross-platform mobile networking app featuring smart matching, real-time messaging, and verified user profiles.",
    impact: "4.9★ rating & 50k+ active connections",
    image: "/sneaker-mobile-showcase.webp",
    technologies: ["React Native", "Firebase", "Node.js", "WebSockets"],
  },
  {
    id: "lifestrong",
    name: "LifeStrong Custom CRM",
    client: "LifeStrong Enterprise",
    category: "Web & CRM",
    summary: "Custom B2B sales and appointment CRM tailored around automated lead nurturing, team scheduling, and analytics.",
    impact: "42% boost in team pipeline efficiency",
    image: "/saas-dashboard-showcase.webp",
    technologies: ["React", "TypeScript", "Custom CRM", "Tailwind CSS"],
  },
  {
    id: "praxis",
    name: "Praxis Tracker SaaS",
    client: "Praxis Operations",
    category: "SaaS & HealthTech",
    summary: "Agile project timeline & sprint tracking platform with interactive Gantt views and instant team progress sync.",
    impact: "68% reduction in status-meeting overhead",
    image: "/case-urban.webp",
    technologies: ["Next.js", "GraphQL", "AWS", "Redis"],
  },
  {
    id: "medidocx",
    name: "MedidocX Patient Portal",
    client: "MedidocX Health",
    category: "SaaS & HealthTech",
    summary: "HIPAA-ready telehealth dashboard connecting clinicians and patients with diagnostics tracking and virtual visits.",
    impact: "120k+ digital consultations completed",
    image: "/case-pawsome.webp",
    technologies: ["CakePHP", "React", "AWS Cloud", "WebRTC"],
  },
  {
    id: "silverwater",
    name: "Silver Water eCommerce",
    client: "Silver Water Co.",
    category: "eCommerce",
    summary: "High-converting minimalist Shopify storefront with custom product configurator, fast checkout, and subscription flows.",
    impact: "+165% increase in online store revenue",
    image: "/case-luxera.webp",
    technologies: ["Shopify Plus", "Liquid", "Headless UI", "Klaviyo"],
  },
];

export default function PortfolioShowcase({ cmsProjects = [] }: { cmsProjects?: PortfolioCardItem[] }) {
  const items = cmsProjects.length ? cmsProjects : CURATED_PROJECTS;

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((p) => p.category).filter(Boolean)));
    return ["All Projects", ...unique];
  }, [items]);

  const [selectedCategory, setSelectedCategory] = useState("All Projects");

  const filtered = useMemo(() => {
    if (selectedCategory === "All Projects") return items;
    return items.filter((p) => p.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <section id="portfolio-grid" className="bg-white pt-6 pb-14 sm:pt-8 sm:pb-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-100 pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: TEAL }}>
              SELECTED CASE STUDIES
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: NAVY }}>
              Solutions Built for Real-World Growth
            </h2>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0d7d71] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-[#0d7d71]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards grid */}
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => {
            const href = p.slug ? `/portfolio/${p.slug}` : "/contact";
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: Math.min(0.25, idx * 0.06), ease: EASE }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_8px_30px_-14px_rgba(15,35,64,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-16px_rgba(13,148,136,0.2)]"
              >
                <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      unoptimized={p.unoptimized}
                      sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0d7d71] shadow-sm">
                    {p.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold transition-colors group-hover:text-[#0d7d71]" style={{ color: NAVY }}>
                        {p.name}
                      </h3>
                      {p.client && <p className="mt-0.5 text-xs font-medium text-slate-400">{p.client}</p>}
                    </div>
                    <Link
                      href={href}
                      aria-label={`View ${p.name}`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors group-hover:border-[#0d7d71] group-hover:bg-[#0d7d71] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.summary}</p>

                  {p.impact && (
                    <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-[#0b6b5e]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{p.impact}</span>
                    </div>
                  )}

                  {p.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.technologies.slice(0, 4).map((t) => (
                        <span key={t} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link
                    href={href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#0d7d71] transition-colors hover:text-[#0b5c53]"
                  >
                    {p.slug ? "View case study" : "Discuss similar project"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
