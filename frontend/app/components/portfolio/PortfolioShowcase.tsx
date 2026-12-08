"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  Monitor,
  PenTool,
  Search,
  SlidersHorizontal,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react";
import Container from "../shared/Container";
import { CURATED_PORTFOLIO, type PortfolioCardItem } from "./portfolioData";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon, cmsIcon } from "@/components/cms/CmsIcon";

export type { PortfolioCardItem };

const NAVY = "#132a43";
const TEAL = "#0d7d71";
const ACCENT_GREEN = "#0be881";
const EASE = [0.22, 1, 0.36, 1] as const;

type SortOption = "featured" | "newest" | "name";

const PER_PAGE = 6;

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "All Projects": cmsIcon("PortfolioShowcase__i1", LayoutGrid),
  "Web Design": cmsIcon("PortfolioShowcase__i2", Monitor),
  "Mobile App": cmsIcon("PortfolioShowcase__i3", Smartphone),
  "UI/UX Design": cmsIcon("PortfolioShowcase__i4", PenTool),
  "SaaS Product": cmsIcon("PortfolioShowcase__i5", Layers),
};

const SORT_LABELS__cms: Record<SortOption, string> = {
  featured: "Featured",
  newest: "Newest",
  name: "Name (A–Z)",
};

export default function PortfolioShowcase({
  cmsProjects,
}: {
  cmsProjects?: PortfolioCardItem[];
}) {
  const $t = useCmsText();
  const SORT_LABELS = useCmsData("PortfolioShowcase__SORT_LABELS", SORT_LABELS__cms);
  // the list is exactly what Admin -> Portfolio has published (even when that is nothing);
  // the built-in projects are only a stand-in for when the CMS cannot be reached
  const items = useMemo(() => cmsProjects ?? CURATED_PORTFOLIO, [cmsProjects]);

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  const categoryEntries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      const cat = item.category || "Digital Solution";
      counts.set(cat, (counts.get(cat) ?? 0) + 1);
    }
    return [
      { name: $t("PortfolioShowcase__t1", "All Projects"), count: items.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [items]);

  const allTechs = useMemo(() => {
    const set = new Set<string>();
    for (const p of items) {
      for (const t of p.technologies) set.add(t);
    }
    return [$t("PortfolioShowcase__t2", "All"), ...Array.from(set).slice(0, 10)];
  }, [items]);

  const allYears = useMemo(() => {
    const set = new Set<string>();
    for (const p of items) {
      if (p.year) set.add(p.year);
    }
    return [$t("PortfolioShowcase__t3", "All"), ...Array.from(set).sort((a, b) => b.localeCompare(a))];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((p) => {
      if (selectedCategory !== "All Projects" && p.category !== selectedCategory) {
        return false;
      }
      if (selectedTech !== "All" && !p.technologies.includes(selectedTech)) {
        return false;
      }
      if (selectedYear !== "All" && p.year !== selectedYear) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.name,
        p.client,
        p.category,
        p.summary,
        p.year,
        ...p.technologies,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === "newest") {
      return [...list].sort((a, b) =>
        (b.year || "").localeCompare(a.year || "")
      );
    }
    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [items, query, selectedCategory, selectedTech, selectedYear, sortBy]);

  // 6 projects per page; any new search, filter or sort starts again at page 1
  const filterKey = [query, selectedCategory, selectedTech, selectedYear, sortBy].join("|");
  const [pager, setPager] = useState({ key: "", page: 1 });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = pager.key === filterKey ? Math.min(pager.page, totalPages) : 1;
  const pageItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const gridRef = useRef<HTMLDivElement>(null);
  const goTo = (next: number) => {
    setPager({ key: filterKey, page: next });
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategory !== "All Projects" ||
    selectedTech !== "All" ||
    selectedYear !== "All";

  const resetAll = () => {
    setQuery("");
    setSelectedCategory("All Projects");
    setSelectedTech("All");
    setSelectedYear("All");
    setSortBy("featured");
  };

  return (
    <section id="portfolio-grid" className="bg-white pt-8 pb-16 sm:pt-10 sm:pb-24">
      <Container>
        {/* Reference Eyebrow & Display Heading ("// Our Work") */}
        <div>
          <p
            className="flex items-center gap-2 text-sm font-extrabold tracking-tight"
            style={{ color: NAVY }}
          >
            <span aria-hidden style={{ color: ACCENT_GREEN }}>
              {"//"}
            </span>
            {html($t("PortfolioShowcase__t4", "Our Work"))}</p>
          <h2
            className="mt-2.5 text-3xl font-bold leading-[1.14] tracking-tight sm:text-4xl lg:text-[42px]"
            style={{ color: NAVY }}
          >{rich($t("PortfolioShowcase__t5m", "Projects That Reflect Our<br>Design Excellence"))}</h2>
        </div>

        {/* Search Input Bar */}
        <div className="mt-7">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-[0_2px_18px_-12px_rgba(15,35,64,0.16)] transition focus-within:border-[#0d9488] focus-within:ring-2 focus-within:ring-[#0d9488]/15">
            <CmsIcon k="PortfolioShowcase__i6" icon={Search} className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={$t("PortfolioShowcase__t7", "Search projects, technologies, or keywords...")}
              aria-label="Search portfolio projects"
              className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <CmsIcon k="PortfolioShowcase__i7" icon={X} className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills + More Filters + Sort Bar */}
        <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-2 shadow-[0_2px_16px_-12px_rgba(15,35,64,0.12)]">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {categoryEntries.map(({ name, count }) => {
                const active = selectedCategory === name;
                const Icon = CATEGORY_ICONS[name] ?? Layers;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedCategory(name)}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "text-white shadow-xs"
                        : "border border-slate-200/90 bg-white text-slate-700 hover:border-[#0d9488]/40 hover:text-[#0d7d71]"
                    }`}
                    style={active ? { backgroundColor: TEAL } : undefined}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {name} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5 lg:border-t-0 lg:border-l lg:pl-3 lg:pt-0">
              <button
                type="button"
                onClick={() => setShowMoreFilters((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  showMoreFilters || selectedTech !== "All" || selectedYear !== "All"
                    ? "border-[#0d9488]/40 bg-emerald-50/70 text-[#0d7d71]"
                    : "border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <CmsIcon k="PortfolioShowcase__i8" icon={SlidersHorizontal} className="h-3.5 w-3.5" />
                {html($t("PortfolioShowcase__t8", "More Filters"))}</button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
                >
                  <span>{html($t("PortfolioShowcase__t9", "Sort: "))}{SORT_LABELS[sortBy]}</span>
                  <CmsIcon k="PortfolioShowcase__i9" icon={ChevronDown} className="h-3.5 w-3.5 text-slate-400" />
                </button>

                {sortMenuOpen && (
                  <div className="absolute right-0 top-full z-30 mt-2 w-40 rounded-xl border border-slate-100 bg-white p-1.5 shadow-lg">
                    {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setSortBy(key);
                          setSortMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs font-medium transition cursor-pointer ${
                          sortBy === key
                            ? "bg-emerald-50 text-[#0d7d71]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {SORT_LABELS[key]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Expandable Technology & Year filters */}
          {showMoreFilters && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-1.5 pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {html($t("PortfolioShowcase__t10", "Tech:"))}</span>
                {allTechs.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(tech)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                      selectedTech === tech
                        ? "bg-[#132a43] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {html($t("PortfolioShowcase__t11", "Year:"))}</span>
                {allYears.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                      selectedYear === yr
                        ? "bg-[#132a43] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                    }`}
                  >
                    {yr}
                  </button>
                ))}
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="ml-2 text-[11px] font-semibold text-[#0d7d71] underline underline-offset-2 cursor-pointer"
                  >
                    {html($t("PortfolioShowcase__t12", "Reset all"))}</button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 2-Column Showcase Cards Grid matching reference image */}
        {filtered.length > 0 ? (
          <div ref={gridRef} className="mt-7 grid scroll-mt-32 grid-cols-1 gap-x-7 gap-y-9 md:grid-cols-2">
            {pageItems.map((p, idx) => {
              const href = p.slug ? `/portfolio/${p.slug}` : "/contact";
              return (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(0.2, idx * 0.05),
                    ease: EASE,
                  }}
                  className="group"
                >
                  <Link
                    href={href}
                    aria-label={`View ${p.name}`}
                    className="relative block w-full overflow-hidden rounded-[22px] bg-slate-100 shadow-[0_8px_28px_-16px_rgba(15,35,64,0.16)]"
                    style={{ aspectRatio: "595 / 440" }}
                  >
                    {p.image && (
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        unoptimized={p.unoptimized}
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        sizes="(min-width: 768px) 46vw, 94vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span
                        className="translate-y-2 rounded-full bg-white px-5 py-2 text-xs font-bold shadow-lg transition-transform duration-300 group-hover:translate-y-0"
                        style={{ color: NAVY }}
                      >
                        {html($t("PortfolioShowcase__t13", "View Project"))}</span>
                    </div>
                  </Link>

                  <div className="mt-3.5 flex items-start justify-between gap-4 px-0.5">
                    <div>
                      <h3
                        className="text-[15.5px] font-bold transition-colors group-hover:text-[#0d7d71]"
                        style={{ color: NAVY }}
                      >
                        <Link href={href}>{p.name}</Link>
                      </h3>
                      {query.trim() && p.technologies.length > 0 && (
                        <p className="mt-1 text-xs text-slate-400">
                          {p.technologies.join(" · ")}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0 text-right">
                      {p.year && (
                        <p
                          className="text-xs font-semibold"
                          style={{ color: NAVY }}
                        >
                          {p.year}
                        </p>
                      )}
                      <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                        {p.category}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-14 text-center">
            <p className="text-base font-semibold text-slate-700">
              {items.length ? <>{html($t("PortfolioShowcase__t14", "No projects matched “"))}{query}&rdquo;</> : html($t("PortfolioShowcase__t17", "New projects are coming soon."))}
            </p>
            {items.length > 0 && (<>
            <p className="mt-1.5 text-sm text-slate-500">
              {html($t("PortfolioShowcase__t15", "Try another keyword, technology, or reset your active filters."))}</p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-5 inline-flex items-center rounded-full px-5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 cursor-pointer"
              style={{ backgroundColor: TEAL }}
            >
              {html($t("PortfolioShowcase__t16", "Reset Search & Filters"))}</button>
            </>)}
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Projects pages" className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              disabled={page === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-[#0d7d71] hover:text-[#0d7d71] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goTo(n)}
                aria-current={n === page ? "page" : undefined}
                className={`flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-semibold transition cursor-pointer ${n === page ? "border-transparent text-white" : "border-slate-200 bg-white text-slate-600 hover:border-[#0d7d71] hover:text-[#0d7d71]"}`}
                style={n === page ? { backgroundColor: TEAL } : undefined}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              disabled={page === totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-[#0d7d71] hover:text-[#0d7d71] disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}
      </Container>
    </section>
  );
}
