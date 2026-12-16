"use client";

import { CmsIcon } from "@/components/cms/CmsIcon";
import { ImageIcon, Sparkles, SquarePlay, Mic, Search, ShoppingBag, TrendingUp } from "lucide-react";
import React from 'react';
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";

export default function EcommerceSeoEcosystem() {
  const $t = useCmsText();
  return (
    <section id="what-we-optimize" className="pt-8 sm:pt-10 lg:pt-14 pb-6 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-teal-200"></div>
            <span className="text-teal-600 text-[14px] font-bold tracking-widest uppercase">
              {html($t("EcommerceSeoEcosystem__t1", "Be Found Where It Matters"))}</span>
            <div className="h-[1px] w-12 bg-teal-200"></div>
          </div>
          <h2 className="text-h2 font-extrabold text-[#132a43] mb-4 sm:mb-6 tracking-tight">{rich($t("EcommerceSeoEcosystem__t2m", "Where Your Products Get <span class=\"text-teal-600\">Discovered.</span>"))}</h2>
          <p className="text-body text-slate-600">{rich($t("EcommerceSeoEcosystem__t4m", "We help your store show up across the most valuable search channels <br class=\"hidden md:block\">so more shoppers find you, visit you and buy."))}</p>
        </div>

        {/* Main Layout */}
        <div className="flex flex-col xl:flex-row items-center justify-center gap-4 sm:gap-8 xl:gap-12 relative">
          
          {/* Background Dotted Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-dashed border-slate-300 z-0 pointer-events-none hidden xl:block"></div>

          {/* Left Cards */}
          <div className="w-full xl:w-[320px] flex flex-col gap-4 sm:gap-8 relative z-20 shrink-0">
            {/* Card 1: Google Search */}
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5 sm:p-6 relative">
              <svg className="absolute hidden xl:block top-1/2 left-[100%] w-[50px] h-[100px] pointer-events-none z-0" style={{ transform: 'translate(0px, -20px)', overflow: 'visible' }}>
                <path d="M 0 20 C 25 20, 25 80, 50 80" fill="none" stroke="#0d9488" strokeWidth="1.5" />
                <circle cx="50" cy="80" r="4" fill="#0d9488" />
              </svg>
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                  <img src={$t("EcommerceSeoEcosystem__logoGoogle", "/ecommerce-seo/google.svg")} alt="" width={24} height={24} className="shrink-0 object-contain" />
                </div>
                <div>
                  <h4 className="text-[#132a43] font-bold text-[16px] mb-1">{html($t("EcommerceSeoEcosystem__t6", "Google Search"))}</h4>
                  <p className="text-small text-slate-500">{rich($t("EcommerceSeoEcosystem__t7", "Rank your products for high-intent keyword searches and get more organic traffic."))}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-50">
                <span className="text-[14px] font-bold text-teal-600 tracking-widest uppercase">{html($t("EcommerceSeoEcosystem__t8", "HIGH INTENT • HIGH IMPACT"))}</span>
              </div>
            </div>

            {/* Card 2: Google Shopping */}
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5 sm:p-6 relative">
              <svg className="absolute hidden xl:block bottom-1/2 left-[100%] w-[50px] h-[100px] pointer-events-none z-0" style={{ transform: 'translate(0px, 20px)', overflow: 'visible' }}>
                <path d="M 0 80 C 25 80, 25 20, 50 20" fill="none" stroke="#0d9488" strokeWidth="1.5" />
                <circle cx="50" cy="20" r="4" fill="#0d9488" />
              </svg>
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5 17.5L22 22" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round"/>
                    <path d="M20 11C20 15.9706 15.9706 20 11 20C6.02944 20 2 15.9706 2 11C2 6.02944 6.02944 2 11 2C15.9706 2 20 6.02944 20 11Z" stroke="#EA4335" strokeWidth="2.5"/>
                    <circle cx="11" cy="11" r="3" fill="#FBBC05"/>
                    <path d="M14 8L8 14" stroke="#34A853" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#132a43] font-bold text-[16px] mb-1">{html($t("EcommerceSeoEcosystem__t9", "Google Shopping"))}</h4>
                  <p className="text-small text-slate-500">{rich($t("EcommerceSeoEcosystem__t10", "Showcase your products with rich results, ratings and prices to drive more qualified clicks."))}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-50">
                <span className="text-[14px] font-bold text-teal-600 tracking-widest uppercase">{html($t("EcommerceSeoEcosystem__t11", "MORE VISIBILITY • MORE CLICKS"))}</span>
              </div>
            </div>
          </div>

          {/* Center Mockup */}
          <div className="w-full max-w-[640px] flex flex-col items-center gap-4 relative z-10 shrink-0">
            
            {/* Floating Tabs Bar */}
            <div className="bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100 px-3 sm:px-6 pt-3 pb-0 flex items-center justify-between w-full sm:w-[92%] z-20 max-sm:[&_svg]:hidden max-sm:[&_span]:text-[14.5px] max-sm:[&_span]:whitespace-nowrap">
              <div className="flex items-center gap-2 text-teal-700 pb-3 border-b-[3px] border-teal-500 cursor-pointer">
                <img src={$t("EcommerceSeoEcosystem__logoGoogle", "/ecommerce-seo/google.svg")} alt="" width={16} height={16} className="shrink-0 object-contain" />
                <span className="text-[16px] font-bold">{html($t("EcommerceSeoEcosystem__t12", "Search"))}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 pb-3 cursor-pointer hover:text-slate-900 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4285F4" strokeWidth="2"><path d="M17.5 17.5L22 22" strokeLinecap="round"/><path d="M20 11C20 15.9706 15.9706 20 11 20C6.02944 20 2 15.9706 2 11C2 6.02944 6.02944 2 11 2C15.9706 2 20 6.02944 20 11Z"/><circle cx="11" cy="11" r="3"/><path d="M14 8L8 14" strokeLinecap="round"/></svg>
                <span className="text-[16px] font-semibold">{html($t("EcommerceSeoEcosystem__t13", "Shopping"))}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 pb-3 cursor-pointer hover:text-slate-900 transition-colors">
                <CmsIcon k="EcommerceSeoEcosystem__ic1" icon={ImageIcon} size={14} strokeWidth={2} color="#4285F4" />
                <span className="text-[16px] font-semibold">{html($t("EcommerceSeoEcosystem__t14", "Images"))}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 pb-3 cursor-pointer hover:text-slate-900 transition-colors">
                <CmsIcon k="EcommerceSeoEcosystem__ic2" icon={Sparkles} size={14} strokeWidth={2.5} color="#4f46e5" />
                <span className="text-[16px] font-semibold">{html($t("EcommerceSeoEcosystem__t15", "AI Overview"))}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 pb-3 cursor-pointer hover:text-slate-900 transition-colors">
                <CmsIcon k="EcommerceSeoEcosystem__ic3" icon={SquarePlay} size={14} strokeWidth={2} color="#dc2626" />
                <span className="text-[16px] font-semibold">{html($t("EcommerceSeoEcosystem__t16", "Videos"))}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100 w-full overflow-hidden relative z-10 p-4 sm:p-6 sm:px-8">
              
              {/* Search Bar Row */}
              <div className="flex items-center gap-3 sm:gap-6 mb-5 sm:mb-8">
                <div className="font-sans font-bold text-[20px] sm:text-[26px] tracking-tighter shrink-0">
                  <span className="text-[#4285F4]">{html($t("EcommerceSeoEcosystem__t17", "G"))}</span><span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span>
                </div>
                <div className="flex-1 min-w-0 h-10 sm:h-12 rounded-full border border-slate-200 bg-white shadow-sm flex items-center gap-2 px-3 sm:px-5 justify-between">
                  <span className="min-w-0 truncate text-[15px] sm:text-[17px] text-slate-800">{html($t("EcommerceSeoEcosystem__t18", "minimalist leather backpack"))}</span>
                  <div className="flex shrink-0 items-center gap-2 sm:gap-4 text-slate-400">
                    <CmsIcon k="EcommerceSeoEcosystem__ic4" icon={Mic} size={16} strokeWidth={2.5} color="#EA4335" />
                    <CmsIcon k="EcommerceSeoEcosystem__ic5" icon={Search} size={16} strokeWidth={2.5} color="#4285F4" />
                  </div>
                </div>
              </div>

              {/* Product Result */}
              <div className="flex gap-3 sm:gap-8 items-start sm:border-l-4 border-transparent">
                <div className="w-[112px] h-[150px] sm:w-[200px] sm:h-[240px] bg-slate-50 rounded-xl overflow-hidden shrink-0 flex items-center justify-center relative p-2 shadow-inner">
                  <img src={$t("EcommerceSeoEcosystem__t19", "/backpack.webp")} alt={$t("EcommerceSeoEcosystem__t20", "Minimalist Leather Backpack")} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                
                <div className="flex-1 min-w-0 pt-1">
                  <div className="flex items-start gap-2 sm:gap-3 mb-2">
                    {/* Starburst Badge */}
                    <div className="relative w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center shrink-0 mt-0.5">
                      <svg viewBox="0 0 24 24" className="absolute inset-0 w-full h-full text-amber-400 fill-current" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2l2.4 2.8 3.7-1 1.7 3.4 3.8 1.4-.7 3.8 2.8 2.4-2.8 2.4.7 3.8-3.8 1.4-1.7 3.4-3.7-1L12 22l-2.4-2.8-3.7 1-1.7-3.4-3.8-1.4.7-3.8L-1.3 12l2.8-2.4-.7-3.8 3.8-1.4 1.7-3.4 3.7 1z"/>
                      </svg>
                      <span className="text-[15px] font-bold text-slate-900 relative z-10">{html($t("EcommerceSeoEcosystem__t21", "1"))}</span>
                    </div>
                    <div>
                      <h3 className="text-[#1a0dab] text-[17.5px] sm:text-[18px] font-medium leading-tight hover:underline cursor-pointer">
                        {html($t("EcommerceSeoEcosystem__t22", "Minimalist Leather Backpack"))}</h3>
                      <p className="text-small text-slate-500 mt-1">{rich($t("EcommerceSeoEcosystem__t23", "Stylish • Durable • Everyday Use"))}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3 mt-3">
                    <div className="flex text-amber-400 gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      ))}
                    </div>
                    <span className="text-[16px] text-slate-500">{html($t("EcommerceSeoEcosystem__t24", "(320)"))}</span>
                  </div>
                  
                  <div className="mb-1 text-[19px] sm:text-[22px] font-bold text-[#132a43]">{html($t("EcommerceSeoEcosystem__t25", "$79.99"))}</div>
                  <div className="text-[16px] text-green-700 font-semibold mb-4">{html($t("EcommerceSeoEcosystem__t26", "In Stock"))}</div>
                  
                  <div className="flex items-center gap-1.5 text-[16px] text-slate-600 font-medium">
                    <CmsIcon k="EcommerceSeoEcosystem__ic6" icon={ShoppingBag} size={14} strokeWidth={2} />
                    {html($t("EcommerceSeoEcosystem__t27", "YourStore.com"))}</div>
                </div>
              </div>
            </div>

            {/* Bottom Floating Card */}
            <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-slate-100 p-4 sm:p-5 flex items-center gap-3 sm:gap-5 w-full sm:w-[92%] z-20">
              <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center shrink-0">
                <CmsIcon k="EcommerceSeoEcosystem__ic7" icon={TrendingUp} size={28} strokeWidth={2.5} color="#0d9488" />
              </div>
              <div>
                <h4 className="text-[#132a43] font-bold text-[15px] mb-1">{html($t("EcommerceSeoEcosystem__t28", "More Channels. More Visibility. More Sales."))}</h4>
                <p className="text-small text-slate-500 pr-4">{rich($t("EcommerceSeoEcosystem__t29", "We maximize your presence across every channel your customers use to search, discover and buy."))}</p>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="w-full xl:w-[320px] flex flex-col gap-4 sm:gap-6 relative z-20 shrink-0">
            {/* Card 3: Google Images */}
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5 sm:p-6 relative">
              <svg className="absolute hidden xl:block top-1/2 right-[100%] w-[50px] h-[100px] pointer-events-none z-0" style={{ transform: 'translate(0px, -20px)', overflow: 'visible' }}>
                <path d="M 50 20 C 25 20, 25 80, 0 80" fill="none" stroke="#6366f1" strokeWidth="1.5" />
                <circle cx="0" cy="80" r="4" fill="#6366f1" />
              </svg>
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                  <CmsIcon k="EcommerceSeoEcosystem__ic8" icon={ImageIcon} size={20} strokeWidth={2.5} color="#4f46e5" />
                </div>
                <div>
                  <h4 className="text-[#132a43] font-bold text-[16px] mb-1">{html($t("EcommerceSeoEcosystem__t30", "Google Images"))}</h4>
                  <p className="text-small text-slate-500">{rich($t("EcommerceSeoEcosystem__t31", "Optimized images help your products appear in image searches and drive discovery."))}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-50">
                <span className="text-[14px] font-bold text-indigo-500 tracking-widest uppercase">{html($t("EcommerceSeoEcosystem__t32", "VISUAL SEARCH • MORE TRAFFIC"))}</span>
              </div>
            </div>

            {/* Card 4: AI & Voice */}
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5 sm:p-6 relative">
              <svg className="absolute hidden xl:block top-1/2 right-[100%] w-[50px] h-[40px] pointer-events-none z-0" style={{ transform: 'translate(0px, -20px)', overflow: 'visible' }}>
                <path d="M 50 20 L 0 20" fill="none" stroke="#10b981" strokeWidth="1.5" />
                <circle cx="0" cy="20" r="4" fill="#10b981" />
              </svg>
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                  <CmsIcon k="EcommerceSeoEcosystem__ic9" icon={Sparkles} size={22} strokeWidth={2.5} color="#059669" />
                </div>
                <div>
                  <h4 className="text-[#132a43] font-bold text-[16px] mb-1">{html($t("EcommerceSeoEcosystem__t33", "AI & Voice Search"))}</h4>
                  <p className="text-small text-slate-500">{rich($t("EcommerceSeoEcosystem__t34", "Be the answer in AI overviews and voice search results with structured, relevant content."))}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-50">
                <span className="text-[14px] font-bold text-emerald-600 tracking-widest uppercase">{html($t("EcommerceSeoEcosystem__t35", "EMERGING SEARCH • FUTURE READY"))}</span>
              </div>
            </div>

            {/* Card 5: YouTube */}
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-5 sm:p-6 relative">
              <svg className="absolute hidden xl:block bottom-1/2 right-[100%] w-[50px] h-[120px] pointer-events-none z-0" style={{ transform: 'translate(0px, 20px)', overflow: 'visible' }}>
                <path d="M 50 100 C 25 100, 25 0, 0 0" fill="none" stroke="#ef4444" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4" fill="#ef4444" />
              </svg>
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                  <CmsIcon k="EcommerceSeoEcosystem__ic10" icon={SquarePlay} size={22} strokeWidth={2.5} color="#dc2626" />
                </div>
                <div>
                  <h4 className="text-[#132a43] font-bold text-[16px] mb-1">{html($t("EcommerceSeoEcosystem__t36", "YouTube Search"))}</h4>
                  <p className="text-small text-slate-500">{rich($t("EcommerceSeoEcosystem__t37", "Optimize your videos and product content to rank in YouTube search results."))}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-50">
                <span className="text-[14px] font-bold text-red-500 tracking-widest uppercase">{html($t("EcommerceSeoEcosystem__t38", "MORE EXPOSURE • MORE TRUST"))}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Logos Bar */}
        <div className="mt-6 sm:mt-10 max-w-[1200px] mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-6 relative z-20">
          <div className="text-center mb-6">
            <span className="text-sm font-bold text-[#132a43]">{html($t("EcommerceSeoEcosystem__t39", "Helping Stores Get Found Across All Major Channels"))}</span>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 max-sm:[&>div>div]:flex max-sm:[&>div>div]:h-7 max-sm:[&>div>div]:items-center sm:flex sm:flex-wrap sm:justify-center sm:items-center sm:gap-8 md:gap-8 xl:gap-10">
            
            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="font-sans font-bold text-xl tracking-tighter">
                <span className="text-blue-500">{html($t("EcommerceSeoEcosystem__t40", "G"))}</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-500">g</span><span className="text-green-500">l</span><span className="text-red-500">e</span>
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t41", "Search"))}</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.5 17.5L22 22" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M20 11C20 15.9706 15.9706 20 11 20C6.02944 20 2 15.9706 2 11C2 6.02944 6.02944 2 11 2C15.9706 2 20 6.02944 20 11Z" stroke="#EA4335" strokeWidth="2.5"/>
                  <circle cx="11" cy="11" r="3" fill="#FBBC05"/>
                  <path d="M14 8L8 14" stroke="#34A853" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <div className="font-sans font-bold text-lg tracking-tighter">{html($t("EcommerceSeoEcosystem__t42", "Google"))}</div>
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t43", "Shopping"))}</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5">
                <CmsIcon k="EcommerceSeoEcosystem__ic11" icon={ImageIcon} size={18} strokeWidth={2} color="#4285F4" />
                <div className="font-sans font-bold text-lg tracking-tighter">{html($t("EcommerceSeoEcosystem__t44", "Google"))}</div>
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t45", "Images"))}</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5">
                <CmsIcon k="EcommerceSeoEcosystem__ic12" icon={Sparkles} size={18} strokeWidth={2} color="#059669" />
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t46", "AI Overviews"))}</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5">
                <CmsIcon k="EcommerceSeoEcosystem__ic13" icon={SquarePlay} size={22} strokeWidth={2} color="#dc2626" />
                <div className="font-sans font-bold text-lg tracking-tighter">{html($t("EcommerceSeoEcosystem__t47", "YouTube"))}</div>
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t48", "Search"))}</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5">
                <div className="font-sans font-bold text-lg tracking-tighter text-[#008373] flex items-center">
                  <img src={$t("EcommerceSeoEcosystem__logoBing", "/ecommerce-seo/bing.svg")} alt="" width={20} height={20} className="shrink-0 object-contain" />
                  <span className="ml-1">{html($t("EcommerceSeoEcosystem__t49", "Bing"))}</span>
                </div>
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t50", "Search"))}</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5">
                <div className="font-sans font-bold text-lg tracking-tighter text-[#E60023] flex items-center gap-1">
                  <img src={$t("EcommerceSeoEcosystem__logoPinterest", "/ecommerce-seo/pinterest.svg")} alt="" width={20} height={20} className="shrink-0 object-contain" />
                  {html($t("EcommerceSeoEcosystem__t51", "Pinterest"))}</div>
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t52", "Search"))}</span>
            </div>

            <div className="flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-1.5">
                <div className="font-sans font-bold text-lg tracking-tighter text-black flex items-center gap-1">
                  <img src={$t("EcommerceSeoEcosystem__logoTiktok", "/ecommerce-seo/tiktok.svg")} alt="" width={20} height={20} className="shrink-0 object-contain" />
                  {html($t("EcommerceSeoEcosystem__t53", "TikTok"))}</div>
              </div>
              <span className="text-[14px] text-slate-500 font-semibold uppercase tracking-wide">{html($t("EcommerceSeoEcosystem__t54", "Search"))}</span>
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
}
