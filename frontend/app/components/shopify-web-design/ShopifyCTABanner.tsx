"use client";

import React from 'react';
import Link from 'next/link';
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import Image from "next/image";

export default function ShopifyCTABanner() {
  const $t = useCmsText();
  return (
    <section className="w-full bg-[#fcfdfd] pb-10 sm:pb-16 pt-4 px-4 md:px-8">
      <div className="max-w-[1280px] mx-auto bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col lg:flex-row items-center p-5 sm:p-6 lg:p-8 gap-6 sm:gap-8 lg:gap-10 relative overflow-hidden">
        
        {/* Background decorative wave (optional soft texture) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute -left-20 -top-20 w-[400px] h-[400px] rounded-full border-[1px] border-[#0d9488]/10" />
          <div className="absolute -left-40 -top-40 w-[600px] h-[600px] rounded-full border-[1px] border-[#0d9488]/10" />
        </div>

        {/* Left Side: Content */}
        <div className="flex-1 w-full relative z-10">
          
          <h2 className="text-h2 font-black text-[#0f2333] mb-3 max-sm:text-center max-sm:text-balance">{rich($t("ShopifyCTABanner__t1m", "Let's build a store that<br>looks <span class=\"text-[#0d9488]\">amazing</span> and <span class=\"text-[#0d9488]\">sells even better.</span>"))}</h2>
          <p className="text-body text-slate-500 font-medium mb-5 sm:mb-10 max-sm:text-center">
            {rich($t("ShopifyCTABanner__t3", "Get a tailored strategy for your Shopify store."))}</p>

          <div className="flex flex-col md:flex-row items-center sm:items-start md:items-center gap-5 sm:gap-8">
            
            {/* The Image (Composite 3D illustration) */}
            <div className="w-full max-w-[280px] sm:w-[180px] md:w-[220px] shrink-0 relative">
              {/* Fallback image path, assuming shopify4.webp or similar is the 3D asset */}
              <img src={$t("ShopifyCTABanner__t4", "/shopify4.webp")} alt={$t("ShopifyCTABanner__t5", "Shopify Strategy")} className="w-full h-auto object-contain" 
                   onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>

            {/* Features Row */}
            {/* Phones: full-width rows with the icon beside its text */}
            <div className="flex flex-col sm:flex-row sm:items-center w-full sm:w-auto gap-3 sm:gap-6 md:gap-8">
              
              {/* Feature 1 */}
              <div className="grid grid-cols-[48px_1fr] content-center gap-x-4 rounded-2xl border border-slate-100 bg-white p-3 sm:flex sm:flex-col sm:items-center sm:border-0 sm:bg-transparent sm:p-0 sm:text-center">
                <div className="w-12 h-12 rounded-full bg-[#f4fdfa] flex items-center justify-center row-span-2 self-center sm:mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0b3b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    <path d="M8 10h.01M12 10h.01M16 10h.01" strokeWidth="3" stroke="#0d9488"/>
                  </svg>
                </div>
                <h4 className="text-[14px] sm:text-[12px] font-bold text-[#0f2333] leading-tight mb-1 sm:whitespace-nowrap self-end sm:self-auto">{rich($t("ShopifyCTABanner__t6m", "Free Expert<br>Consultation"))}</h4>
                <p className="text-[12px] sm:text-[10px] text-slate-500 font-medium">{rich($t("ShopifyCTABanner__t8", "No obligations."))}</p>
              </div>

              {/* Feature 2 */}
              <div className="grid grid-cols-[48px_1fr] content-center gap-x-4 rounded-2xl border border-slate-100 bg-white p-3 sm:flex sm:flex-col sm:items-center sm:border-0 sm:bg-transparent sm:p-0 sm:text-center">
                <div className="w-12 h-12 rounded-full bg-[#f4fdfa] flex items-center justify-center row-span-2 self-center sm:mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0b3b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14" stroke="#0d9488" strokeWidth="2.5"/>
                  </svg>
                </div>
                <h4 className="text-[14px] sm:text-[12px] font-bold text-[#0f2333] leading-tight mb-1 sm:whitespace-nowrap self-end sm:self-auto">{rich($t("ShopifyCTABanner__t9m", "Actionable<br>Recommendations"))}</h4>
                <p className="text-[12px] sm:text-[10px] text-slate-500 font-medium">{rich($t("ShopifyCTABanner__t11", "Clear next steps."))}</p>
              </div>

              {/* Feature 3 */}
              <div className="grid grid-cols-[48px_1fr] content-center gap-x-4 rounded-2xl border border-slate-100 bg-white p-3 sm:flex sm:flex-col sm:items-center sm:border-0 sm:bg-transparent sm:p-0 sm:text-center">
                <div className="w-12 h-12 rounded-full bg-[#f4fdfa] flex items-center justify-center row-span-2 self-center sm:mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0b3b35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="18" y="3" width="4" height="18" rx="1" fill="#0d9488" stroke="none" />
                    <rect x="10" y="8" width="4" height="13" rx="1" fill="#0b3b35" stroke="none" />
                    <rect x="2" y="13" width="4" height="8" rx="1" fill="#14b8a6" stroke="none" />
                  </svg>
                </div>
                <h4 className="text-[14px] sm:text-[12px] font-bold text-[#0f2333] leading-tight mb-1 sm:whitespace-nowrap self-end sm:self-auto">{rich($t("ShopifyCTABanner__t12m", "Growth-Focused<br>Strategy"))}</h4>
                <p className="text-[12px] sm:text-[10px] text-slate-500 font-medium">{rich($t("ShopifyCTABanner__t14", "Built for results."))}</p>
              </div>

            </div>
          </div>
        </div>

        {/* Right Side: CTA Action */}
        <div className="lg:w-[320px] xl:w-[380px] shrink-0 lg:pl-10 lg:border-l lg:border-slate-100 flex flex-col justify-center relative z-10 w-full max-sm:border-t max-sm:border-slate-100 max-sm:pt-6">

          <div className="flex items-center max-sm:justify-center gap-2 mb-4">
            <span className="text-xl">✨</span>
            <h3 className="text-[18px] font-bold text-[#0f2333]">{html($t("ShopifyCTABanner__t15", "Ready to get started?"))}</h3>
          </div>
          
          <Link href={$t("ShopifyCTABanner__t16", "/contact")} className="w-full bg-[#0d9488] text-white font-bold rounded-xl py-4 px-6 flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(13,148,136,0.25)] hover:shadow-[0_8px_25px_rgba(13,148,136,0.35)] hover:-translate-y-1 transition-all duration-300 mb-6">
            {$t("ShopifyCTABanner__t17", "Get My Shopify Strategy")}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>

          <div className="flex items-center max-sm:justify-center gap-4">
            {/* Avatars */}
            <div className="flex -space-x-3">
              <Image src={$t("ShopifyCTABanner__avatars", "/trusted-clients.webp")} alt={$t("ShopifyCTABanner__avatarsAlt", "Our happy clients")} width={386} height={128} className="h-9 w-auto max-w-none" />
            </div>
            
            <p className="text-[11px] text-slate-500 font-medium leading-tight">{rich($t("ShopifyCTABanner__t18m", "Trusted by<br>businesses worldwide"))}</p>
          </div>

        </div>

      </div>
    </section>
  );
}
