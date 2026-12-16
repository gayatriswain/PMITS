"use client";
import { CmsIcon } from "@/components/cms/CmsIcon";
import { Search, Tag, Clock, ShoppingBag, ShoppingCart, ChevronRight, Droplet, Wind, Truck, House, Check, Code, ImageIcon, LinkIcon, ChartNoAxesColumnIncreasing, Users, ArrowRight } from "lucide-react";
import React from 'react';
import { motion } from 'framer-motion';
import { useCmsText } from "@/components/cms/SectionContent";
import Link from "next/link";
import { html, rich } from "@/components/cms/rich";

export default function EcommerceSeoLayers() {
  const $t = useCmsText();
  return (
    <section className="bg-[#fafdfc] py-8 sm:py-10 lg:py-14 relative overflow-hidden font-sans">
      <div className="max-w-[1640px] mx-auto relative z-10 px-5">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-slate-200"></div>
            <span className="text-[#00897b] text-xs font-bold tracking-[0.2em] uppercase">{html($t("EcommerceSeoLayers__t1", "How We Optimize"))}</span>
            <div className="h-[1px] w-12 bg-slate-200"></div>
          </div>
          <h2 className="text-h2 font-bold text-[#132a43] mb-6 font-serif tracking-tight">{rich($t("EcommerceSeoLayers__t2m", "Your Store Has Layers.<br><span class=\"text-[#00897b]\">We Optimize Every One.</span>"))}</h2>
          <p className="text-body text-slate-500 font-medium max-w-2xl mx-auto">
            {rich($t("EcommerceSeoLayers__t4", "From search intent to site structure, we optimize every layer of your store so search engines understand it and shoppers love it."))}</p>
        </div>

        {/* Main Diagram Area */}
        <div className="relative flex flex-col xl:flex-row items-center justify-center gap-6 xl:gap-12 mb-8 sm:mb-12">
          
          {/* Left Cards */}
          <div className="w-full xl:w-[320px] flex flex-col gap-6 relative z-20 shrink-0">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 p-6 flex gap-4 relative z-10">
              <svg className="absolute hidden xl:block top-1/2 left-[100%] w-[50px] h-[120px] pointer-events-none z-0" style={{ transform: 'translate(0px, -20px)', overflow: 'visible' }}>
                <path d="M 0 20 L 15 20 Q 25 20 25 30 L 25 90 Q 25 100 35 100 L 50 100" fill="none" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="0" cy="20" r="4" fill="#0d9488" />
                <circle cx="50" cy="100" r="4" fill="#0d9488" />
              </svg>
              <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 relative z-10">
                <CmsIcon k="EcommerceSeoLayers__ic1" icon={Search} size={20} strokeWidth={2.5} color="#0f766e" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[#132a43] font-bold text-[15px] mb-2 leading-tight">{rich($t("EcommerceSeoLayers__t5m", "1. Search Intent<br>&amp; Keyword Research"))}</h4>
                <p className="text-caption text-slate-500">{rich($t("EcommerceSeoLayers__t7", "We analyze what your ideal customers search for and target high-intent keywords that drive sales."))}</p>
              </div>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 p-6 flex gap-4 relative z-10">
              <svg className="absolute hidden xl:block top-1/2 left-[100%] w-[50px] h-[40px] pointer-events-none z-0" style={{ transform: 'translate(0px, -20px)', overflow: 'visible' }}>
                <path d="M 0 20 L 50 20" fill="none" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="0" cy="20" r="4" fill="#16a34a" />
                <circle cx="50" cy="20" r="4" fill="#16a34a" />
              </svg>
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center shrink-0 border border-green-100 relative z-10">
                <CmsIcon k="EcommerceSeoLayers__ic2" icon={Tag} size={20} strokeWidth={2.5} color="#15803d" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[#132a43] font-bold text-[15px] mb-2 leading-tight">{html($t("EcommerceSeoLayers__t8", "2. Product & Category SEO"))}</h4>
                <p className="text-caption text-slate-500">{rich($t("EcommerceSeoLayers__t9", "We optimize titles, descriptions, attributes, tags and category pages to rank higher and convert better."))}</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 p-6 flex gap-4 relative z-10">
              <svg className="absolute hidden xl:block bottom-1/2 left-[100%] w-[50px] h-[120px] pointer-events-none z-0" style={{ transform: 'translate(0px, 20px)', overflow: 'visible' }}>
                <path d="M 0 100 L 15 100 Q 25 100 25 90 L 25 30 Q 25 20 35 20 L 50 20" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="0" cy="100" r="4" fill="#2563eb" />
                <circle cx="50" cy="20" r="4" fill="#2563eb" />
              </svg>
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100 relative z-10">
                <CmsIcon k="EcommerceSeoLayers__ic3" icon={Clock} size={20} strokeWidth={2.5} color="#1d4ed8" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[#132a43] font-bold text-[15px] mb-2 leading-tight">{html($t("EcommerceSeoLayers__t10", "3. Technical SEO"))}</h4>
                <p className="text-caption text-slate-500">{rich($t("EcommerceSeoLayers__t11", "We improve site speed, mobile experience, indexing, crawlability and fix technical issues that hold rankings back."))}</p>
              </div>
            </div>
          </div>

          {/* Center Mockup */}
          <div className="w-full max-w-[600px] bg-white rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-slate-200 overflow-hidden relative z-10 flex flex-col shrink-0">
            {/* Browser Header */}
            <div className="h-16 border-b border-slate-100 flex items-center justify-between px-6 bg-white/50">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#00897b] rounded flex items-center justify-center">
                  <CmsIcon k="EcommerceSeoLayers__ic4" icon={ShoppingBag} size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-[#132a43] text-sm">{html($t("EcommerceSeoLayers__t12", "YourStore"))}</span>
              </div>
              <div className="hidden sm:flex items-center gap-6 text-[11px] font-bold text-slate-500">{rich($t("EcommerceSeoLayers__t13m", "<span class=\"text-[#00897b]\">Shop</span><span>Categories</span><span>New Arrivals</span><span>Sale</span>"))}</div>
              <div className="flex items-center gap-4 text-slate-400">
                <CmsIcon k="EcommerceSeoLayers__ic5" icon={Search} size={16} strokeWidth={2.5} />
                <CmsIcon k="EcommerceSeoLayers__ic6" icon={ShoppingCart} size={16} strokeWidth={2.5} />
              </div>
            </div>

            {/* Product Layout */}
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-8 relative bg-white">
              {/* Product Image */}
              <div className="w-full sm:w-1/2 flex flex-col gap-4">
                <div className="text-[9px] font-bold text-slate-400 flex items-center gap-2 mb-2">
                  <span>{html($t("EcommerceSeoLayers__t17", "Home"))}</span>
                  <CmsIcon k="EcommerceSeoLayers__ic7" icon={ChevronRight} size={8} strokeWidth={2} />
                  <span>{html($t("EcommerceSeoLayers__t18", "Men"))}</span>
                  <CmsIcon k="EcommerceSeoLayers__ic8" icon={ChevronRight} size={8} strokeWidth={2} />
                  <span>{html($t("EcommerceSeoLayers__t19", "Jackets"))}</span>
                  <CmsIcon k="EcommerceSeoLayers__ic9" icon={ChevronRight} size={8} strokeWidth={2} />
                  <span className="text-slate-600">{html($t("EcommerceSeoLayers__t20", "Performance Jacket"))}</span>
                </div>
                <div className="aspect-[4/3] bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 p-4">
                  <img src={$t("EcommerceSeoLayers__t21", "/red-jacket.webp")} alt={$t("EcommerceSeoLayers__t22", "Jacket")} className="w-full h-full object-contain mix-blend-multiply" style={{ filter: 'hue-rotate(150deg)' }} />
                </div>
                <div className="flex gap-2 justify-between">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`aspect-square w-[22%] bg-slate-50 rounded-lg border ${i===1 ? 'border-[#00897b]' : 'border-slate-100'} p-1`}>
                      <img src={$t("EcommerceSeoLayers__t23", "/red-jacket.webp")} alt={$t("EcommerceSeoLayers__t24", "Thumb")} className="w-full h-full object-contain mix-blend-multiply opacity-80" style={{ filter: 'hue-rotate(150deg)' }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="w-full sm:w-1/2 flex flex-col justify-center">
                <div className="inline-flex bg-green-50 text-green-700 text-[8px] font-bold px-2 py-1 rounded border border-green-100 self-start mb-3">{html($t("EcommerceSeoLayers__t25", "Best Seller"))}</div>
                <h3 className="text-[17px] font-bold text-[#132a43] leading-tight mb-0.5">{html($t("EcommerceSeoLayers__t26", "Men's Performance Jacket"))}</h3>
                <div className="flex items-center gap-1 mb-2">
                  {[1,2,3,4,5].map((star) => (
                    <svg key={star} width="12" height="12" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  ))}
                  <span className="text-[9px] text-slate-500 font-medium ml-1">{html($t("EcommerceSeoLayers__t27", "(230 reviews)"))}</span>
                </div>
                
                <div className="flex items-center gap-4 mb-3 pb-3 border-b border-slate-100">
                  <span className="text-[22px] font-bold text-[#132a43]">{html($t("EcommerceSeoLayers__t28", "$129.00"))}</span>
                  <div className="flex items-center gap-1 text-[9px] font-bold text-green-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> {html($t("EcommerceSeoLayers__t29", "In Stock"))}</div>
                </div>

                <div className="flex items-center gap-3 text-[7px] text-slate-500 font-bold mb-4">
                  <div className="flex items-center gap-1 whitespace-nowrap"><CmsIcon k="EcommerceSeoLayers__ic10" icon={Tag} size={10} strokeWidth={2} /> {html($t("EcommerceSeoLayers__t30", "Lightweight"))}</div>
                  <div className="flex items-center gap-1 leading-tight whitespace-nowrap"><CmsIcon k="EcommerceSeoLayers__ic11" icon={Droplet} size={10} strokeWidth={2} /> <span>{html($t("EcommerceSeoLayers__t31", "Water Resistant"))}</span></div>
                  <div className="flex items-center gap-1 whitespace-nowrap"><CmsIcon k="EcommerceSeoLayers__ic12" icon={Wind} size={10} strokeWidth={2} /> {html($t("EcommerceSeoLayers__t32", "Breathable"))}</div>
                </div>

                <button className="w-full bg-[#00605a] hover:bg-[#004e48] text-white py-2 rounded-lg font-bold text-[9px] flex items-center justify-center gap-2 mb-3 shadow-[0_4px_14px_rgba(0,137,123,0.3)]">
                  <CmsIcon k="EcommerceSeoLayers__ic13" icon={ShoppingCart} size={12} strokeWidth={2.5} />
                  {html($t("EcommerceSeoLayers__t33", "Add to Cart"))}</button>

                <div className="flex items-center gap-4 justify-center text-[7px] font-bold text-slate-500 mb-4">
                  <div className="flex items-center gap-1.5"><CmsIcon k="EcommerceSeoLayers__ic14" icon={Truck} size={10} strokeWidth={2.5} /> {html($t("EcommerceSeoLayers__t34", "Free Shipping"))}</div>
                  <div className="flex items-center gap-1.5"><CmsIcon k="EcommerceSeoLayers__ic15" icon={House} size={10} strokeWidth={2.5} /> {html($t("EcommerceSeoLayers__t35", "Easy Returns"))}</div>
                </div>

                <div className="grid grid-cols-3 gap-2 border border-slate-200 rounded-xl p-3 mt-2">
                  <div>
                    <p className="text-[7px] text-slate-400 font-bold mb-1">{rich($t("EcommerceSeoLayers__t36", "Category"))}</p>
                    <p className="text-[8px] font-bold text-slate-700">{rich($t("EcommerceSeoLayers__t37", "Men > Jackets"))}</p>
                  </div>
                  <div>
                    <p className="text-[7px] text-slate-400 font-bold mb-1">{rich($t("EcommerceSeoLayers__t38", "Material"))}</p>
                    <p className="text-[8px] font-bold text-slate-700">{rich($t("EcommerceSeoLayers__t39", "Polyester Blend"))}</p>
                  </div>
                  <div>
                    <p className="text-[7px] text-slate-400 font-bold mb-1">{rich($t("EcommerceSeoLayers__t40", "Tags"))}</p>
                    <p className="text-[8px] font-bold text-slate-700 leading-tight">{rich($t("EcommerceSeoLayers__t41", "Running, Outdoor, Active"))}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Schema Code Block Overlay at Bottom */}
            <div className="bg-slate-50 border-t border-slate-100 p-4 font-mono text-[9px] sm:text-[10px] text-slate-500 relative flex justify-between items-center z-10">
              <pre className="whitespace-pre-wrap leading-relaxed">
{html($t("EcommerceSeoLayers__t42", `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Men's Performance Jacket",
  "aggregateRating": { "ratingValue": "4.9", "reviewCount": "230" },
  "offers": { "price": "129.00", "availability": "InStock" }
}`))}
              </pre>
              <div className="bg-white px-3 py-2 rounded shadow-sm border border-slate-100 flex flex-col items-center gap-1">
                <span className="font-sans font-bold text-[10px] text-[#132a43] text-center leading-tight">{rich($t("EcommerceSeoLayers__t43m", "Schema<br>Markup"))}</span>
                <div className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <CmsIcon k="EcommerceSeoLayers__ic16" icon={Check} size={10} strokeWidth={3} />
                </div>
              </div>
            </div>
            
          </div>

          {/* Right Cards */}
          <div className="w-full xl:w-[320px] flex flex-col gap-6 relative z-20 shrink-0">
            {/* Card 4 */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 p-6 flex gap-4 relative z-10">
              <svg className="absolute hidden xl:block top-1/2 right-[100%] w-[50px] h-[120px] pointer-events-none z-0" style={{ transform: 'translate(0px, -20px)', overflow: 'visible' }}>
                <path d="M 50 20 L 35 20 Q 25 20 25 30 L 25 90 Q 25 100 15 100 L 0 100" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="50" cy="20" r="4" fill="#a855f7" />
                <circle cx="0" cy="100" r="4" fill="#a855f7" />
              </svg>
              <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center shrink-0 border border-purple-100 relative z-10">
                <CmsIcon k="EcommerceSeoLayers__ic17" icon={Code} size={20} strokeWidth={2.5} color="#7e22ce" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[#132a43] font-bold text-[15px] mb-2 leading-tight">{rich($t("EcommerceSeoLayers__t45m", "4. Schema &amp;<br>Rich Results"))}</h4>
                <p className="text-caption text-slate-500">{rich($t("EcommerceSeoLayers__t47", "We implement structured data so your products get rich results, ratings and more visibility in search."))}</p>
              </div>
            </div>
            
            {/* Card 5 */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 p-6 flex gap-4 relative z-10">
              <svg className="absolute hidden xl:block top-1/2 right-[100%] w-[50px] h-[40px] pointer-events-none z-0" style={{ transform: 'translate(0px, -20px)', overflow: 'visible' }}>
                <path d="M 50 20 L 0 20" fill="none" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="50" cy="20" r="4" fill="#f97316" />
                <circle cx="0" cy="20" r="4" fill="#f97316" />
              </svg>
              <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100 relative z-10">
                <CmsIcon k="EcommerceSeoLayers__ic18" icon={ImageIcon} size={20} strokeWidth={2.5} color="#c2410c" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[#132a43] font-bold text-[15px] mb-2 leading-tight">{html($t("EcommerceSeoLayers__t48", "5. Image & Shopping Optimization"))}</h4>
                <p className="text-caption text-slate-500">{rich($t("EcommerceSeoLayers__t49", "We optimize images, file names, alt text and product feeds to improve visibility in Google Images and Shopping."))}</p>
              </div>
            </div>

            {/* Card 6 */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 p-6 flex gap-4 relative z-10">
              <svg className="absolute hidden xl:block bottom-1/2 right-[100%] w-[50px] h-[120px] pointer-events-none z-0" style={{ transform: 'translate(0px, 20px)', overflow: 'visible' }}>
                <path d="M 50 100 L 35 100 Q 25 100 25 90 L 25 30 Q 25 20 15 20 L 0 20" fill="none" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="50" cy="100" r="4" fill="#0d9488" />
                <circle cx="0" cy="20" r="4" fill="#0d9488" />
              </svg>
              <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 relative z-10">
                <CmsIcon k="EcommerceSeoLayers__ic19" icon={LinkIcon} size={20} strokeWidth={2.5} color="#0f766e" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[#132a43] font-bold text-[15px] mb-2 leading-tight">{rich($t("EcommerceSeoLayers__t50m", "6. Internal Linking &amp;<br>Site Structure"))}</h4>
                <p className="text-caption text-slate-500">{rich($t("EcommerceSeoLayers__t52", "We build a strong internal linking structure that helps search engines discover and rank your most important pages."))}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Horizontal Bar */}
        <div className="w-full bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 p-4 sm:p-6 flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-row items-center justify-between gap-6 overflow-hidden">
          
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              <CmsIcon k="EcommerceSeoLayers__ic20" icon={Search} size={20} strokeWidth={2.5} color="#00897b" />
            </div>
            <div>
              <h5 className="font-bold text-[16px] text-[#132a43] mb-0.5">{html($t("EcommerceSeoLayers__t53", "Stronger Structure"))}</h5>
              <p className="text-[14px] text-slate-500">{rich($t("EcommerceSeoLayers__t54", "Search engines can crawl, understand and trust your store."))}</p>
            </div>
          </div>

          <div className="hidden lg:block text-slate-300"><CmsIcon k="EcommerceSeoLayers__ic21" icon={ChevronRight} size={24} strokeWidth={2} /></div>

          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              <CmsIcon k="EcommerceSeoLayers__ic22" icon={ChartNoAxesColumnIncreasing} size={20} strokeWidth={2.5} color="#00897b" />
            </div>
            <div>
              <h5 className="font-bold text-[16px] text-[#132a43] mb-0.5">{html($t("EcommerceSeoLayers__t55", "Better Visibility"))}</h5>
              <p className="text-[14px] text-slate-500">{rich($t("EcommerceSeoLayers__t56", "Your products rank higher across more searches."))}</p>
            </div>
          </div>

          <div className="hidden lg:block text-slate-300"><CmsIcon k="EcommerceSeoLayers__ic23" icon={ChevronRight} size={24} strokeWidth={2} /></div>

          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              <CmsIcon k="EcommerceSeoLayers__ic24" icon={Users} size={20} strokeWidth={2.5} color="#00897b" />
            </div>
            <div>
              <h5 className="font-bold text-[16px] text-[#132a43] mb-0.5">{html($t("EcommerceSeoLayers__t57", "Qualified Shoppers"))}</h5>
              <p className="text-[14px] text-slate-500">{rich($t("EcommerceSeoLayers__t58", "You attract people who are ready to compare and buy."))}</p>
            </div>
          </div>

          <div className="hidden lg:block text-slate-300"><CmsIcon k="EcommerceSeoLayers__ic25" icon={ChevronRight} size={24} strokeWidth={2} /></div>

          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              <CmsIcon k="EcommerceSeoLayers__ic26" icon={ShoppingCart} size={20} strokeWidth={2.5} color="#00897b" />
            </div>
            <div>
              <h5 className="font-bold text-[16px] text-[#132a43] mb-0.5">{html($t("EcommerceSeoLayers__t59", "More Sales"))}</h5>
              <p className="text-[14px] text-slate-500">{rich($t("EcommerceSeoLayers__t60", "More visibility. More clicks. More revenue for your business."))}</p>
            </div>
          </div>

          <div className="shrink-0 mt-4 md:mt-0 md:col-span-2 md:justify-self-center">
            <Link href={$t("EcommerceSeoLayers__u1", "#what-we-optimize")} className="bg-[#00605a] hover:bg-[#004e48] text-white px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-colors">
              {$t("EcommerceSeoLayers__t61", "See What We Optimize ")}<CmsIcon k="EcommerceSeoLayers__ic27" icon={ArrowRight} size={14} strokeWidth={2.5} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
