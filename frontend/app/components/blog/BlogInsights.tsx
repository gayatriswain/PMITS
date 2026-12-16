"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

export default function BlogInsights() {
  const $t = useCmsText();

  return (
    <section className="pt-0 pb-6 sm:pb-8 bg-[#fafdfc] font-sans">
      <div className="max-w-[1640px] mx-auto px-5">
        
        {/* Bottom Horizontal Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 md:p-8 lg:p-10 lg:pr-[220px] flex flex-col lg:flex-row items-center justify-between relative overflow-hidden gap-8"
        >
          {/* Left Text */}
          <div className="w-full lg:w-1/4 relative z-10 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-slate-100 pb-8 lg:pb-0 lg:pr-8">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
              <span className="text-[#0f766e] text-[14px] font-extrabold uppercase tracking-widest">{html($t("BlogInsights__t45", "What's Changing Right Now"))}</span>
              <div className="h-[1px] bg-teal-100 w-8 hidden md:block"></div>
            </div>
            <h3 className="text-h4 font-extrabold text-[#0f2923] mb-3">{rich($t("BlogInsights__t46m", "Stay Ahead of<br>What's Next."))}</h3>
            <p className="text-small text-slate-500 mb-4">
              {rich($t("BlogInsights__t48", "Key shifts in search and digital that you should know."))}</p>
            {/* Scribble underline graphic (css fallback) */}
            <svg width="60" height="12" viewBox="0 0 60 12" fill="none" className="mx-auto lg:mx-0 text-[#14b8a6]">
              <path d="M2 9.5C15.5 3.5 25.5 1.5 40 4.5C48 6.155 52 8.5 58 2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>

          {/* 4 Feature Columns */}
          <div className="w-full lg:w-3/4 grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-8 lg:gap-0 lg:divide-x divide-slate-100 relative z-10 sm:px-4">
            
            {/* AI Search card */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <img src={$t("BlogInsights__img1", "/blog-insights/ai-search.svg")} alt="" width={64} height={64} />
              </div>
              <h5 className="text-[16px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t50", "AI Search & Overviews"))}</h5>
              <p className="text-[14px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t51", "AI Overviews, SGE and conversational search are here to stay."))}</p>
              <div className="text-[14px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t52", "8 New Articles "))}<CmsIcon k="BlogInsights__i7" icon={ArrowRight} size={12}/></div>
            </div>

            {/* Ecommerce card */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <img src={$t("BlogInsights__img2", "/blog-insights/ecommerce.svg")} alt="" width={64} height={64} />
              </div>
              <h5 className="text-[16px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t53", "Ecommerce Discovery"))}</h5>
              <p className="text-[14px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t54", "Product discovery is evolving beyond the traditional search box."))}</p>
              <div className="text-[14px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t55", "12 New Articles "))}<CmsIcon k="BlogInsights__i8" icon={ArrowRight} size={12}/></div>
            </div>

            {/* Google card */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <img src={$t("BlogInsights__img3", "/blog-insights/google.svg")} alt="" width={64} height={64} />
              </div>
              <h5 className="text-[16px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t56", "Google Updates"))}</h5>
              <p className="text-[14px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t57", "Core updates, spam updates and ranking changes explained."))}</p>
              <div className="text-[14px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t58", "15 New Articles "))}<CmsIcon k="BlogInsights__i9" icon={ArrowRight} size={12}/></div>
            </div>

            {/* Local card */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <img src={$t("BlogInsights__img4", "/blog-insights/local.svg")} alt="" width={64} height={64} />
              </div>
              <h5 className="text-[16px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t59", "Local Visibility"))}</h5>
              <p className="text-[14px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t60", "Maps, reviews and local packs—opportunities you can't miss."))}</p>
              <div className="text-[14px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t61", "9 New Articles "))}<CmsIcon k="BlogInsights__i10" icon={ArrowRight} size={12}/></div>
            </div>

          </div>

          {/* Telescope image on the right */}
          <div className="absolute right-[-20px] bottom-0 w-[180px] lg:w-[240px] pointer-events-none hidden lg:block z-0 mix-blend-multiply">
            <img 
              src={$t("BlogInsights__t62", "/blog3.webp")} 
              alt={$t("BlogInsights__t63", "Telescope")} 
              className="w-full h-auto object-contain object-right-bottom drop-shadow-xl"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>

        </motion.div>

      </div>
    </section>
  );
}
