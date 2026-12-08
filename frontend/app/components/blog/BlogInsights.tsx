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
              <span className="text-[#0f766e] text-[9px] font-extrabold uppercase tracking-widest">{html($t("BlogInsights__t45", "What's Changing Right Now"))}</span>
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
            
            {/* Col 1 */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M32 10 L32 18 M32 46 L32 54 M10 32 L18 32 M46 32 L54 32 M16 16 L22 22 M42 42 L48 48 M16 48 L22 42 M42 22 L48 16" stroke="#dcf0ed" strokeWidth="1"/>
                  <circle cx="15" cy="32" r="1.5" fill="#14b8a6"/>
                  <circle cx="49" cy="32" r="1.5" fill="#14b8a6"/>
                  <circle cx="20" cy="19" r="1.5" fill="#14b8a6"/>
                  <circle cx="44" cy="45" r="1.5" fill="#14b8a6"/>
                  <path d="M42 30c0 5.523-4.477 10-10 10a9.96 9.96 0 0 1-4.7-1.173L22 40l1.173-5.3A9.96 9.96 0 0 1 22 30c0-5.523 4.477-10 10-10s10 4.477 10 10z" stroke="#0f2923" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <text x="32" y="34.5" fontFamily="sans-serif" fontSize="11" fontWeight="800" fill="#0f2923" textAnchor="middle">{$t("BlogInsights__t49", "AI")}</text>
                </svg>
              </div>
              <h5 className="text-[13px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t50", "AI Search & Overviews"))}</h5>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t51", "AI Overviews, SGE and conversational search are here to stay."))}</p>
              <div className="text-[10px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t52", "8 New Articles "))}<CmsIcon k="BlogInsights__i7" icon={ArrowRight} size={12}/></div>
            </div>

            {/* Col 2 */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="bagGrad" x1="20" y1="26" x2="44" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#14b8a6" />
                      <stop offset="100%" stopColor="#0d625b" />
                    </linearGradient>
                  </defs>
                  <path d="M32 10 L32 18 M32 46 L32 54 M10 32 L18 32 M46 32 L54 32" stroke="#dcf0ed" strokeWidth="1"/>
                  <path d="M26 26V20a6 6 0 0 1 12 0v6" stroke="#0d625b" strokeWidth="2.5" strokeLinecap="round"/>
                  <rect x="20" y="26" width="24" height="22" rx="3" fill="url(#bagGrad)"/>
                  <path d="M32 33v8M28 37h8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h5 className="text-[13px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t53", "Ecommerce Discovery"))}</h5>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t54", "Product discovery is evolving beyond the traditional search box."))}</p>
              <div className="text-[10px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t55", "12 New Articles "))}<CmsIcon k="BlogInsights__i8" icon={ArrowRight} size={12}/></div>
            </div>

            {/* Col 3 */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M32 10 L32 18 M32 46 L32 54 M10 32 L18 32 M46 32 L54 32" stroke="#dcf0ed" strokeWidth="1"/>
                  <g transform="translate(20, 20) scale(1)">
                     <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                     <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                     <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                     <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </g>
                </svg>
              </div>
              <h5 className="text-[13px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t56", "Google Updates"))}</h5>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t57", "Core updates, spam updates and ranking changes explained."))}</p>
              <div className="text-[10px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t58", "15 New Articles "))}<CmsIcon k="BlogInsights__i9" icon={ArrowRight} size={12}/></div>
            </div>

            {/* Col 4 */}
            <div className="flex flex-col items-center text-center group cursor-pointer lg:px-6">
              <div className="w-16 h-16 rounded-full bg-[#f4fcfb] flex items-center justify-center mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="pinGrad" x1="32" y1="16" x2="32" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#14b8a6" />
                      <stop offset="100%" stopColor="#093f3a" />
                    </linearGradient>
                  </defs>
                  <path d="M32 10 L32 18 M32 46 L32 54 M10 32 L18 32 M46 32 L54 32" stroke="#dcf0ed" strokeWidth="1"/>
                  <ellipse cx="32" cy="46" rx="6" ry="2.5" fill="rgba(0,0,0,0.15)"/>
                  <path d="M32 16c-6.627 0-12 5.373-12 12 0 8 12 18 12 18s12-10 12-18c0-6.627-5.373-12-12-12z" fill="url(#pinGrad)"/>
                  <circle cx="32" cy="28" r="4.5" fill="#f4fcfb"/>
                </svg>
              </div>
              <h5 className="text-[13px] font-extrabold text-[#0f2923] mb-2 tracking-tight">{html($t("BlogInsights__t59", "Local Visibility"))}</h5>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-3">{rich($t("BlogInsights__t60", "Maps, reviews and local packs—opportunities you can't miss."))}</p>
              <div className="text-[10px] font-bold text-[#0f766e] flex items-center gap-1 group-hover:gap-2 transition-all">{html($t("BlogInsights__t61", "9 New Articles "))}<CmsIcon k="BlogInsights__i10" icon={ArrowRight} size={12}/></div>
            </div>

          </div>

          {/* Right Edge Telescope Graphic */}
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
