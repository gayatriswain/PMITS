"use client";
import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Grid, Search, Sparkles, ShoppingCart, MapPin, Monitor, 
  TrendingUp, Check, Calendar, Clock, ChevronDown, ChevronLeft, ChevronRight, FileText, ArrowRight, Tag
} from 'lucide-react';
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { categoryHref, categorySlug } from "@/lib/blog-slug";
import { CmsIcon, cmsIcon } from "@/components/cms/CmsIcon";
import { iconFromValue } from "@/components/cms/iconValue";

/** A category as sent by the server (Admin -> Blog categories). */
export type BlogChip = { name: string; icon?: unknown };

// used for a category until an icon is picked for it in the admin
const FALLBACK_ICONS: Record<string, typeof Tag> = {
  seo: Search,
  'ai-geo': Sparkles,
  ecommerce: ShoppingCart,
  'local-seo': MapPin,
  'web-ux': Monitor,
  'digital-growth': TrendingUp,
};

/** A card as the grid renders it. Published CMS posts are mapped to this shape on the server. */
export type BlogCard = {
  id: string | number;
  category: string;
  image: string;
  date: string;
  readTime: string;
  title: string;
  author: { name: string; role: string; avatar: string };
  href?: string;
  tags?: string[];
};

/** activeCategory: set on /blog/category/<slug>; the category chips are real links, so every topic has its own crawlable URL. */
export default function BlogGrid({ posts, categories, activeCategory = 'All', activeTag }: { posts?: BlogCard[]; categories?: BlogChip[]; activeCategory?: string; activeTag?: string }) {
  const $t = useCmsText();
  const CATEGORIES = [
    { id: 'All', label: $t("BlogGrid__t14", "All"), icon: cmsIcon("BlogGrid__i10", Grid) },
    ...(categories ?? []).map((c) => ({
      id: c.name,
      label: c.name,
      icon: iconFromValue(c.icon) ?? FALLBACK_ICONS[categorySlug(c.name)] ?? Tag,
    })),
  ];
  // Only the posts published under Admin -> Blogs.
  const articles: BlogCard[] = posts ?? [];
  const [sortBy, setSortBy] = useState('Latest First');
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const away = (e: MouseEvent) => { if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [menuOpen]);
  const activeChip = CATEGORIES.find((c) => categorySlug(c.id) === categorySlug(activeCategory)) ?? CATEGORIES[0];
  const ActiveIcon = activeChip.icon;
  const ITEMS_PER_PAGE = 8;

  // Formatting Date helper
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Filter and Sort Logic
  const filteredArticles = useMemo(() => {
    let result = [...articles];
    
    if (activeCategory !== 'All') {
      const slug = categorySlug(activeCategory);
      result = result.filter(a => categorySlug(a.category) === slug);
    }

    if (activeTag) result = result.filter(a => a.tags?.includes(activeTag));

    const q = query.trim().toLowerCase();
    if (q) result = result.filter(a => `${a.title} ${a.category}`.toLowerCase().includes(q));

    if (sortBy === 'Latest First') {
      result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }
    return result;
  }, [activeCategory, activeTag, sortBy, articles, query]);

  // Pagination Logic
  // 1 2 3 … 13: the first and last page, the current one with its neighbours, and "…" for the rest
  const pageItems = (current: number, total: number): (number | "gap")[] => {
    if (total <= 4) return Array.from({ length: total }, (_, i) => i + 1);
    const shown = new Set([1, 2, total, current]);
    const sorted = [...shown].sort((a, b) => a - b);
    return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1] > 1 ? ["gap" as const, n] : [n]));
  };
  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);
  const currentArticles = filteredArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <section id="all-articles" className="py-8 lg:py-12 bg-white relative z-20">
      <div className="max-w-[1640px] mx-auto px-5">
        
        {/* Top Header Label */}
        <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
          <div className="h-px bg-gradient-to-r from-transparent to-[#14b8a6]/40 w-16"></div>
          <span className="text-[#0f766e] text-[14px] font-extrabold uppercase tracking-widest">
            {html($t("BlogGrid__t1", "EXPLORE INSIGHTS BY TOPIC"))}</span>
          <div className="h-px bg-gradient-to-l from-transparent to-[#14b8a6]/40 w-16"></div>
        </div>

        {/* Category dropdown + search */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8 sm:mb-10">
          <div ref={menuRef} className="relative w-full sm:w-[260px] shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              className="w-full flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold bg-white text-[#0f2923] border border-slate-200 hover:border-[#14b8a6] transition-all"
            >
              <ActiveIcon size={16} className="text-[#14b8a6] shrink-0" />
              <span className="truncate">{activeChip.label}</span>
              <CmsIcon k="BlogGrid__i2" icon={ChevronDown} size={14} className={`ml-auto shrink-0 text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
            </button>
            {/* kept in the page (just hidden) so every category stays a crawlable link */}
            <div className={`${menuOpen ? '' : 'hidden'} absolute left-0 top-full z-40 mt-2 w-full max-h-80 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-1.5 shadow-[0_16px_40px_rgba(15,40,60,0.14)]`}>
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = categorySlug(activeCategory) === categorySlug(cat.id);
                return (
                  <Link
                    key={cat.id}
                    href={`${categoryHref(cat.id)}#all-articles`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                      isActive ? 'bg-[#e6f4f1] text-[#0f766e]' : 'text-slate-600 hover:bg-slate-50 hover:text-[#0f766e]'
                    }`}
                  >
                    <Icon size={15} className={isActive ? 'text-[#0f766e]' : 'text-slate-400'} />
                    <span className="truncate">{cat.label}</span>
                    {isActive && <Check size={15} className="ml-auto shrink-0" />}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="relative w-full sm:max-w-[420px] sm:flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <CmsIcon k="BlogGrid__i11" icon={Search} size={16} className="text-slate-400" />
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setCurrentPage(1); }}
              placeholder={$t("BlogGrid__t15", "Search articles, topics or keywords...")}
              aria-label="Search articles"
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-800 transition-all focus:border-[#0f766e] focus:outline-none focus:ring-1 focus:ring-[#0f766e]"
            />
          </div>
        </div>

        {/* Title & Sort Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <h2 className="text-h2 font-extrabold text-[#0f2923] mb-4">
              {activeTag ? `${$t("BlogGrid__t21", "Articles tagged")} #${activeTag}` : activeCategory === 'All' ? $t("BlogGrid__t3", 'All Insights') : `${activeCategory} Insights`}
            </h2>
            {activeTag && (
              <Link href="/blog#all-articles" className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[16px] font-semibold text-[#0f766e] hover:border-[#0f766e]">
                {$t("BlogGrid__t22", "Clear tag filter")} <span aria-hidden>×</span>
              </Link>
            )}
            <p className="text-body text-slate-500">
              {rich($t("BlogGrid__t4", "In-depth articles, expert opinions, and practical guides to help your business grow with SEO, AI, and digital strategies."))}</p>
          </div>

          {filteredArticles.length > 0 && (
          <div className="flex items-center gap-3 whitespace-nowrap">
            <span className="text-sm text-slate-500 font-medium">{html($t("BlogGrid__t5", "Sort by:"))}</span>
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-slate-200 text-slate-700 text-sm font-bold py-2.5 pl-4 pr-10 rounded-lg outline-none focus:border-[#14b8a6] cursor-pointer"
              >
                <option value="Latest First">{$t("BlogGrid__t6", "Latest First")}</option>
                <option value="Oldest First">{$t("BlogGrid__t7", "Oldest First")}</option>
              </select>
              <CmsIcon k="BlogGrid__i3" icon={ChevronDown} size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          )}
        </div>

        {/* Grid Container */}
        {filteredArticles.length > 0 && (
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="wait">
            {currentArticles.map((article) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                key={article.id}
                className="relative bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden group hover:shadow-[0_8px_30px_rgba(15,118,110,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Image Area */}
                {article.href && <Link href={article.href} className="absolute inset-0 z-20" aria-label={article.title} />}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-50">
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-[14px] font-extrabold text-[#0f766e] uppercase tracking-wider shadow-sm">
                    {article.category}
                  </div>
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>

                {/* Content Area */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-[16px] text-slate-500 font-medium mb-3">
                    <div className="flex items-center gap-1.5">
                      <CmsIcon k="BlogGrid__i4" icon={Calendar} size={14} />
                      {formatDate(article.date)}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CmsIcon k="BlogGrid__i5" icon={Clock} size={14} />
                      {article.readTime}
                    </div>
                  </div>

                  <h4 className="text-[17px] font-bold text-[#0f2923] leading-[1.4] mb-6 line-clamp-2 group-hover:text-[#0f766e] transition-colors">
                    {article.title}
                  </h4>

                  {/* Author */}
                  <div className="mt-auto flex items-center gap-3 pt-4 border-t border-slate-50">
                    {article.author.avatar ? (
                      <img src={article.author.avatar} alt={article.author.name} className="w-9 h-9 rounded-full bg-slate-200" />
                    ) : (
                      <span className="w-9 h-9 rounded-full bg-[#e6f4f1] text-[#0f766e] text-[17px] font-extrabold flex items-center justify-center">
                        {article.author.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div>
                      <p className="text-[17px] font-extrabold text-slate-700">{article.author.name}</p>
                      <p className="text-[15px] text-slate-500">{article.author.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col items-center mt-10">
            <div className="flex items-center gap-1.5 mb-3">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[16px] font-bold border border-slate-200 text-slate-500 hover:border-[#14b8a6] hover:text-[#0f766e] disabled:opacity-50 disabled:pointer-events-none transition-all"
              >
                <CmsIcon k="BlogGrid__i6" icon={ChevronLeft} size={14} /> {html($t("BlogGrid__t8", "Previous"))}</button>
              
              <div className="flex items-center gap-1">
                {pageItems(currentPage, totalPages).map((page, i) => {
                  if (page === "gap") return <span key={`gap-${i}`} aria-hidden className="w-6 text-center text-[16px] font-bold text-slate-400">…</span>;
                  const isActive = page === currentPage;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      aria-label={`Page ${page}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`w-8 h-8 rounded-lg text-[16px] font-bold flex items-center justify-center transition-all ${
                        isActive 
                        ? 'bg-[#0f766e] text-white shadow-md' 
                        : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[16px] font-bold border border-slate-200 text-slate-500 hover:border-[#14b8a6] hover:text-[#0f766e] disabled:opacity-50 disabled:pointer-events-none transition-all"
              >
                {html($t("BlogGrid__t9", "Next "))}<CmsIcon k="BlogGrid__i7" icon={ChevronRight} size={14} />
              </button>
            </div>
            
            <p className="text-[15px] text-slate-500 font-medium">
              {rich(
                $t("BlogGrid__t10m", "Showing {from} to {to} of {total} articles")
                  .replace("{from}", String((currentPage - 1) * ITEMS_PER_PAGE + 1))
                  .replace("{to}", String(Math.min(currentPage * ITEMS_PER_PAGE, filteredArticles.length)))
                  .replace("{total}", String(filteredArticles.length)),
              )}
            </p>
          </div>
        )}

        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden rounded-3xl border border-dashed border-[#14b8a6]/35 bg-gradient-to-b from-[#f2faf9] to-white px-6 py-10 text-center"
          >
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#99f6e4]/35 blur-3xl" />
            <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#14b8a6]/20 bg-white text-[#0f766e] shadow-[0_14px_30px_-14px_rgba(15,118,110,0.45)]">
              <CmsIcon k="BlogGrid__i8" icon={FileText} size={28} strokeWidth={1.6} />
            </span>
            <h3 className="relative mt-5 text-lg sm:text-xl font-extrabold text-[#0f2923]">
              {query.trim() ? $t("BlogGrid__t16", "No articles match your search.") : html($t("BlogGrid__t11", "No articles found for this category."))}</h3>
            <p className="relative mx-auto mt-2 max-w-md text-sm text-slate-500">
              {query.trim() ? $t("BlogGrid__t17", "Try a different keyword, or browse all our insights.") : rich($t("BlogGrid__t12", "New articles on this topic are on the way. Until then, explore the rest of our insights."))}</p>
            <Link
              href={`${categoryHref('All')}#all-articles`}
              className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-[#0f766e] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:gap-3 hover:bg-[#0c5f58]"
            >
              {$t("BlogGrid__t13", "View all insights")}<CmsIcon k="BlogGrid__i9" icon={ArrowRight} size={16} />
            </Link>
          </motion.div>
        )}

      </div>
    </section>
  );
}
