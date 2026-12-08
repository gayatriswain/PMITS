"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Users, Calendar, Sparkles, Target, BarChart3, Lightbulb, ShieldCheck, ArrowRight, ShoppingCart, TrendingUp } from 'lucide-react';
import { useCmsText } from "@/components/cms/SectionContent";
import Link from "next/link";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

/* Desktop/tablet artwork is drawn on a fixed canvas and scaled to the column, so nothing drifts or gets cut off. */
const STAGE_W = 660;
const STAGE_H = 390;

function HeroVisual() {
  const $t = useCmsText();
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const ro = new ResizeObserver(() => setScale(box.clientWidth / STAGE_W));
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const badge = <span className="inline-block rounded-full bg-[#0f766e] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">{html($t("BlogHero__t14", "Featured Insight"))}</span>;
  const title = rich($t("BlogHero__t15m", "How AI Search<br>Is Changing<br>SEO in 2026"));
  const text = rich($t("BlogHero__t18", "AI search, evolving SERPs, and changing user behavior are reshaping how businesses get discovered online."));
  const link = (
    <Link href={$t("BlogHero__u1", "#all-articles")} className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0f766e] transition-all hover:gap-2.5">
      {$t("BlogHero__t19", "Read Insight ")}<CmsIcon k="BlogHero__i7" icon={ArrowRight} size={14} />
    </Link>
  );

  const tag = "absolute z-20 whitespace-nowrap rounded-full border border-teal-100/70 bg-white font-bold text-[#0f766e] shadow-sm";
  const orb = (
    <>
      <img
        src={$t("BlogHero__t23", "/Blog.webp")}
        alt={$t("BlogHero__t24", "AI Hologram Illustration")}
        className="h-full w-full object-contain mix-blend-multiply"
        onError={(e) => { e.currentTarget.src = "/blog-vector.webp"; }}
      />
      <motion.span animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity }} className={`${tag} right-0 top-0 px-1.5 py-0.5 text-[8px] sm:px-2 sm:py-1 sm:text-[9px]`}>{html($t("BlogHero__t20", "AI Overviews"))}</motion.span>
      <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className={`${tag} left-0 top-[32%] px-1.5 py-0.5 text-[8px] sm:px-2 sm:py-1 sm:text-[9px]`}>{html($t("BlogHero__t22", "Search"))}</motion.span>
      <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 4, repeat: Infinity }} className={`${tag} bottom-[8%] left-[2%] px-1.5 py-0.5 text-[8px] sm:px-2 sm:py-1 sm:text-[9px]`}>{html($t("BlogHero__t21", "Intent"))}</motion.span>
    </>
  );

  const stack = (
    <>
      <div className="absolute inset-0 origin-center -translate-x-4 -rotate-[6deg] rounded-3xl bg-gradient-to-br from-[#14a89b] to-[#0b7a70] shadow-xl sm:-translate-x-7" />
      <div className="absolute inset-0 origin-center -translate-x-2 -rotate-[3deg] rounded-3xl border border-slate-200 bg-[#f6fafb] shadow-lg sm:-translate-x-3.5" />
    </>
  );

  const widgets = [
    { pos: "left-[34px] top-0 w-[84px]", delay: 0.5, icon: <CmsIcon k="BlogHero__i8" icon={Search} size={20} className="text-[#0f766e]" />, label: html($t("BlogHero__t25", "SEO")) },
    { pos: "right-[70px] top-[6px] w-[84px]", delay: 0.2, icon: <CmsIcon k="BlogHero__i10" icon={Sparkles} size={20} className="text-[#14b8a6]" />, label: html($t("BlogHero__t27", "AI & GEO")) },
    { pos: "left-0 top-[222px] w-[96px]", delay: 1, icon: <CmsIcon k="BlogHero__i9" icon={ShoppingCart} size={20} className="text-[#0f766e]" />, label: html($t("BlogHero__t26", "Ecommerce")) },
    { pos: "right-[40px] top-[262px] w-[108px]", delay: 1.4, icon: <CmsIcon k="BlogHero__i11" icon={TrendingUp} size={20} className="text-[#0f766e]" />, label: html($t("BlogHero__t28", "Digital Growth")) },
  ];

  return (
    <>
      {/* tablet and desktop */}
      <div ref={boxRef} className="relative mx-auto hidden w-full max-w-[760px] sm:block" style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
        <div className="absolute left-0 top-0" style={{ width: STAGE_W, height: STAGE_H, zoom: scale || 1, visibility: scale ? "visible" : "hidden" }}>
          {/* dashed orbit with dots */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 660 390" fill="none">
            <ellipse cx="330" cy="195" rx="296" ry="170" stroke="#5eead4" strokeOpacity="0.55" strokeDasharray="4 7" />
            {[[70, 108], [118, 336], [560, 108], [614, 150], [470, 360]].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#14b8a6" fillOpacity="0.7" />
            ))}
          </svg>

          <div className="absolute left-[124px] top-[24px] h-[344px] w-[420px]">
              {stack}
              <div className="relative h-full w-full rounded-3xl border border-slate-100 bg-white shadow-[0_24px_60px_rgba(15,40,60,0.14)]">
                <div className="relative z-10 flex h-full w-[208px] flex-col items-start justify-center pl-8">
                  {badge}
                  <h3 className="mt-5 text-[25px] font-bold leading-[1.18] tracking-[-0.01em] text-[#0f2923]">{title}</h3>
                  <p className="mt-4 text-[12px] leading-[1.7] text-slate-500">{text}</p>
                  <div className="mt-5">{link}</div>
                </div>
                <div className="absolute right-3 top-[66px] h-[222px] w-[206px]">{orb}</div>
              </div>
          </div>

          {widgets.map((w) => (
            <motion.div
              key={w.pos}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: w.delay }}
              className={`absolute z-20 flex h-[80px] flex-col items-center justify-center gap-2 rounded-2xl border border-slate-50 bg-white shadow-[0_15px_40px_rgba(15,40,60,0.12)] ${w.pos}`}
            >
              {w.icon}
              <span className="text-[11px] font-bold text-[#0f2923]">{w.label}</span>
            </motion.div>
          ))}

          {/* handwritten note pointing at the last tile */}
          <div className="absolute right-0 top-[164px] z-30 flex w-[100px] flex-col items-center">
            <p className="font-handwriting text-center text-[18px] leading-tight text-[#0f766e]">{rich($t("BlogHero__t29m", "Insights<br>That Matters"))}</p>
            <svg width="34" height="40" viewBox="0 0 34 40" fill="none" className="mt-1 text-[#0f766e]" aria-hidden>
              <path d="M24 3C28 17 21 29 7 34M7 34L14 25M7 34L18 36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* phones: the same card, with the four tiles in a row below */}
      <div className="sm:hidden">
        <div className="relative ml-4 mr-1 mt-3">
          {stack}
          <div className="relative rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_20px_50px_rgba(15,40,60,0.12)]">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                {badge}
                <h3 className="mt-3 text-[19px] font-bold leading-[1.2] text-[#0f2923]">{title}</h3>
              </div>
              <div className="relative h-[128px] w-[118px] shrink-0">{orb}</div>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-slate-500">{text}</p>
            <div className="mt-3">{link}</div>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-4 gap-2">
          {widgets.map((w) => (
            <div key={w.pos} className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-100 bg-white px-1 py-3 text-center shadow-[0_8px_20px_rgba(15,40,60,0.07)]">
              {w.icon}
              <span className="text-[9.5px] font-bold leading-tight text-[#0f2923]">{w.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function BlogHero() {
  const $t = useCmsText();

  return (
    <section className="pt-8 sm:pt-12 lg:pt-16 pb-4 bg-[#fafdfc] relative overflow-hidden font-sans flex flex-col justify-center">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#99f6e4]/20 blur-[100px] rounded-full"></div>
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-[#0f766e]/5 blur-[120px] rounded-full"></div>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,118,110,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,118,110,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="max-w-[1640px] mx-auto relative z-10 w-full px-5">
        
        {/* Top Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-8 items-center mb-8 sm:mb-16">
          
          {/* Left Content */}
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="w-6 h-[2px] bg-[#14b8a6]"></span>
              <span className="text-[#0f766e] text-[11px] font-bold tracking-[0.15em] uppercase flex items-center gap-1.5">
                {html($t("BlogHero__t1", "Promanage Insights "))}<CmsIcon k="BlogHero__i1" icon={Sparkles} size={12} className="text-[#14b8a6]" />
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-h1 font-black text-[#0f2923] mb-6 tracking-tight"
            >
              {$t("BlogHero__t2", "Ideas That Move ")}<br />
              <span className="text-[#0f766e]">{html($t("BlogHero__t3", "Your Business"))}</span> <br />
              <span className="text-[#0f766e]">{html($t("BlogHero__t4", "Forward."))}</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-body text-slate-600 mb-6 sm:mb-10 font-medium max-w-[460px]"
            >
              {rich($t("BlogHero__t5", "Practical insights on SEO, AI, ecommerce, websites, and digital growth—without the jargon."))}</motion.p>
            
            {/* Search Box */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative w-full max-w-[460px] mb-7 sm:mb-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-xl"
            >
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <CmsIcon k="BlogHero__i2" icon={Search} size={18} className="text-slate-400" />
              </div>
              <input 
                type="text" 
                placeholder={$t("BlogHero__t6", "Search articles, topics or keywords...")} 
                className="w-full bg-white border border-slate-200 text-slate-800 text-[14px] rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-[#0f766e] focus:ring-1 focus:ring-[#0f766e] transition-all"
              />
            </motion.div>
            
            {/* Stats Row */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <CmsIcon k="BlogHero__i3" icon={Sparkles} size={14} className="text-[#14b8a6]" />
                <span className="text-[11px] font-bold text-[#0f766e] uppercase tracking-wider">{html($t("BlogHero__t7", "Latest from the blog"))}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-6 xl:gap-10">
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#e8f7f5] flex items-center justify-center shrink-0">
                    <CmsIcon k="BlogHero__i4" icon={FileText} size={18} className="text-[#0f766e]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0f2923] text-[15px]">{html($t("BlogHero__t8", "250+"))}</div>
                    <div className="text-[11px] font-medium text-slate-500">{html($t("BlogHero__t9", "In-depth Articles"))}</div>
                  </div>
                </div>
                
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#e8f7f5] flex items-center justify-center shrink-0">
                    <CmsIcon k="BlogHero__i5" icon={Users} size={18} className="text-[#0f766e]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0f2923] text-[15px]">{html($t("BlogHero__t10", "15K+"))}</div>
                    <div className="text-[11px] font-medium text-slate-500">{html($t("BlogHero__t11", "Readers Monthly"))}</div>
                  </div>
                </div>
                
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#e8f7f5] flex items-center justify-center shrink-0">
                    <CmsIcon k="BlogHero__i6" icon={Calendar} size={18} className="text-[#0f766e]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0f2923] text-[15px]">{html($t("BlogHero__t12", "Updated"))}</div>
                    <div className="text-[11px] font-medium text-slate-500">{html($t("BlogHero__t13", "Every Week"))}</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
          
          {/* Right artwork */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative w-full min-w-0"
          >
            <HeroVisual />
          </motion.div>

        </div>

        {/* Bottom Banner Component */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="w-full sm:mt-12 bg-gradient-to-r from-[#f0f9f8] to-[#f8fcfb] rounded-2xl shadow-[0_15px_40px_rgba(15,40,60,0.06)] border border-[#e6f4f1] overflow-hidden relative"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-2 md:gap-6 lg:gap-10 md:pr-12">
            
            {/* Book Image */}
            <div className="shrink-0 relative w-40 md:w-[320px] flex items-end justify-center md:justify-start md:self-stretch">
               <img 
                 src={$t("BlogHero__t31", "/blog2.webp")} 
                 alt={$t("BlogHero__t32", "Knowledge Book")} 
                 className="w-full h-auto object-contain object-bottom md:object-left-bottom mix-blend-multiply"
                 onError={(e) => { e.currentTarget.src = "/Blog.webp"; }}
               />
            </div>
            
            <div className="flex-1 text-center md:text-left md:py-8 px-5 md:px-0">
              <h3 className="text-h5 font-extrabold text-[#0f2923] mb-2">{html($t("BlogHero__t33", "Knowledge that drives growth."))}</h3>
              <p className="text-small text-slate-600">{rich($t("BlogHero__t34m", "Actionable insights. Real strategies.<br class=\"hidden md:block\"> Better decisions."))}</p>
            </div>
            
            <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-y-5 md:gap-0 flex-1 w-full pt-4 pb-6 md:py-8">
              
              <div className="flex flex-col items-center justify-center text-center gap-3 w-1/2 md:w-1/4 relative">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center">
                  <CmsIcon k="BlogHero__i12" icon={Target} size={22} className="text-[#14b8a6]" strokeWidth={1.5} />
                </div>
                <span className="text-[9px] font-bold text-[#0f2923] leading-tight uppercase tracking-wider">{rich($t("BlogHero__t36m", "Practical<br>Strategies"))}</span>
              </div>
              
              <div className="flex flex-col items-center justify-center text-center gap-3 w-1/2 md:w-1/4 relative md:border-l md:border-slate-200">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center">
                  <CmsIcon k="BlogHero__i13" icon={BarChart3} size={22} className="text-[#0f766e]" strokeWidth={1.5} />
                </div>
                <span className="text-[9px] font-bold text-[#0f2923] leading-tight uppercase tracking-wider">{rich($t("BlogHero__t38m", "Data-Backed<br>Insights"))}</span>
              </div>
              
              <div className="flex flex-col items-center justify-center text-center gap-3 w-1/2 md:w-1/4 relative md:border-l md:border-slate-200">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center">
                  <CmsIcon k="BlogHero__i14" icon={Lightbulb} size={22} className="text-[#0f766e]" strokeWidth={1.5} />
                </div>
                <span className="text-[9px] font-bold text-[#0f2923] leading-tight uppercase tracking-wider">{rich($t("BlogHero__t40m", "Easy to<br>Implement"))}</span>
              </div>
              
              <div className="flex flex-col items-center justify-center text-center gap-3 w-1/2 md:w-1/4 relative md:border-l md:border-slate-200">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center">
                  <CmsIcon k="BlogHero__i15" icon={ShieldCheck} size={22} className="text-[#14b8a6]" strokeWidth={1.5} />
                </div>
                <span className="text-[9px] font-bold text-[#0f2923] leading-tight uppercase tracking-wider">{rich($t("BlogHero__t42m", "For Real<br>Businesses"))}</span>
              </div>
              
            </div>
            
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
