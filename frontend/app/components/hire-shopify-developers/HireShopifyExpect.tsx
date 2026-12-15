"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart3, Bell, Box, ChevronRight, CreditCard, LayoutTemplate, Megaphone, Phone, Puzzle, Search } from "lucide-react";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

const INK = "#0b1220";
const GREEN = "#0f7a4e";
const TEAL = "#139b8c";
const EASE = [0.22, 1, 0.36, 1] as const;

const items__cms = [
  { icon: Box, title: "Multipurpose Shopify Apps", text: "A multipurpose application for your business to perform various functions inside Shopify." },
  { icon: Search, title: "SEO Optimized Solutions", text: "A totally customized solution for search engine optimization of your store on Shopify." },
  { icon: Megaphone, title: "Campaign Management", text: "Running your campaigns for PPC and Adwords." },
  { icon: BarChart3, title: "High-Converting Landing Pages", text: "Landing pages to divert traffic to your Shopify store." },
  { icon: LayoutTemplate, title: "Ready-to-Use Templates", text: "Readymade templates that you can improve on your own without hiring a graphic designer." },
  { icon: Bell, title: "Smart Alerts & Notifications", text: "Alerts for notifications and emails." },
  { icon: Puzzle, title: "Essential Plugin Integration", text: "Important plugins that can be easily integrated with your store on Shopify." },
  { icon: CreditCard, title: "Secure Payment Setup", text: "Payment processing system on Shopify where you can take payments made through PayPal, credit and debit cards, and net banking." },
];

/** The store on a laptop, with the Shopify bag, a hand-written note and a sales card floating around it. */
function StoreVisual() {
  const $t = useCmsText();
  const float = (seconds: number, delay = 0) => ({ animate: { y: [0, -7, 0] }, transition: { duration: seconds, delay, repeat: Infinity, ease: "easeInOut" as const } });

  return (
    <div className="@container relative mx-auto aspect-[100/98] w-full max-w-[720px] sm:aspect-[100/93] lg:aspect-[100/90] select-none">
      {/* soft backdrop */}
      <i aria-hidden className="absolute left-[2%] top-[4%] h-[92%] w-[96%] rounded-full bg-[radial-gradient(closest-side,rgba(27,160,140,0.2),rgba(27,160,140,0.07)_65%,transparent)]" />
      <i aria-hidden className="absolute -left-[4%] top-[22%] aspect-square w-[30%] rounded-full bg-[#1ba08c]/10" />

      <Image
        src={$t("HireShopifyExpect__t9", "/Shopify Laptop Mockup on Transparent Background.webp")}
        alt={$t("HireShopifyExpect__t10", "Shopify store open on a laptop")}
        width={1536}
        height={1024}
        sizes="(min-width: 1024px) 760px, 100vw"
        className="absolute left-[-4%] top-[15%] h-auto w-[109%] max-w-none drop-shadow-[0_30px_30px_rgba(11,40,34,0.18)]"
      />

      <motion.div className="absolute left-[7%] top-[8%] grid aspect-square w-[19%] place-items-center rounded-[22%] bg-white shadow-[0_18px_40px_-18px_rgba(11,40,34,0.45)]" {...float(5)}>
        <img src={$t("HireShopifyExpect__t11", "/hire-shopify/bag.webp")} alt="" className="h-[68%] w-[68%] object-contain" />
      </motion.div>

      {/* curly arrow and the note */}
      <svg viewBox="0 0 100 70" className="absolute left-[31%] top-[6%] w-[15%] text-[#123a47]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 40C20 8 66 2 80 58" />
        <path d="m68 49 12 11 6-15" />
      </svg>
      <p className="font-caveat absolute left-[47%] top-0 -rotate-[9deg] text-center text-[length:max(17px,5cqw)] font-semibold leading-[1.02] text-[#123a47]">
        {rich($t("HireShopifyExpect__t12m", "Scalable<br>Ecommerce<br>Growth"))}
      </p>

      <motion.div className="absolute left-0 top-[64%] w-[34%] rounded-[3cqw] bg-white p-[2.8cqw] shadow-[0_22px_44px_-20px_rgba(11,40,34,0.5)]" {...float(6, 0.6)}>
        <p className="text-[length:max(9px,2.3cqw)] font-medium text-slate-500">{html($t("HireShopifyExpect__t13", "Total Sales"))}</p>
        <p className="mt-[0.6cqw] flex flex-wrap items-baseline gap-x-[1.6cqw]">
          <span className="font-heading text-[length:max(13px,3.8cqw)] font-extrabold leading-none" style={{ color: INK }}>{html($t("HireShopifyExpect__t14", "$24,529"))}</span>
          <span className="text-[length:max(9px,2.3cqw)] font-bold text-[#0f9d68]">{html($t("HireShopifyExpect__t15", "↑ 18.4%"))}</span>
        </p>
        <svg viewBox="0 0 120 40" className="mt-[1.2cqw] h-auto w-full" fill="none" aria-hidden>
          <path d="M3 34c9-2 13-13 23-12s12 9 22 7 12-12 22-11 12 8 21 5 12-17 26-18v35H3z" fill="#12a377" opacity="0.1" />
          <path d="M3 34c9-2 13-13 23-12s12 9 22 7 12-12 22-11 12 8 21 5 12-17 26-18" stroke="#0f9d68" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="117" cy="5" r="3" fill="#0f9d68" />
        </svg>
      </motion.div>

      <p className="absolute bottom-0 right-[1%] flex items-start gap-[1.6cqw] text-[length:max(9px,1.9cqw)] font-semibold uppercase leading-[1.7] tracking-[0.22em] text-slate-500">
        <i aria-hidden className="mt-[0.85em] h-px w-[5cqw] bg-current" />
        <span>{rich($t("HireShopifyExpect__t16m", "Your vision<br>our Shopify experts"))}</span>
      </p>
    </div>
  );
}

/** "What Can You Expect From Our Shopify Developers" - eight deliverables next to a store mock-up. */
export default function HireShopifyExpect() {
  const $t = useCmsText();
  const items = useCmsData("HireShopifyExpect__items", items__cms);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fbf9_0%,#f2f8f6_100%)] py-12 lg:py-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] sm:gap-4 sm:text-[13px] sm:tracking-[0.22em]" style={{ color: TEAL }}>
              <i aria-hidden className="h-px w-8 bg-current sm:w-10" />
              {html($t("HireShopifyExpect__t1", "More than just development"))}
              <i aria-hidden className="h-px w-8 bg-current sm:w-10" />
            </p>
            <h2 className="text-h2 font-heading mt-4 text-balance font-extrabold leading-[1.08] tracking-[-0.02em]" style={{ color: INK }}>{rich($t("HireShopifyExpect__t2m", "<span class=\"block\">What Can You Expect From</span><span class=\"block bg-[linear-gradient(90deg,#0f7a6e,#18a99a)] bg-clip-text text-transparent\">Our Shopify Developers</span>"))}</h2>
            <p className="text-small mt-4 leading-relaxed text-slate-600">
              {rich($t("HireShopifyExpect__t4", "Shopify is a very popular Canadian ecommerce platform. Anyone can use this platform to set up shop on the web and start selling his products and services. Shopify provides more value for money than Amazon and more and more businesses are getting attracted to it. You are most welcome if you have come here in search of a qualified and experienced Shopify developer. We are Promanage IT Solution, the most popular and much loved Shopify development company. Our Shopify solutions have helped many clients and their businesses have become success stories on this ecommerce platform."))}
            </p>

            <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-7">
              {items.map((it, i) => {
                const Icon = it.icon;
                return (
                  <motion.li
                    key={i}
                    className="group flex items-start gap-3.5 border-b border-[#0f7a4e]/10 py-3.5 last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.05 * i, ease: EASE }}
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#cfe8dd] bg-white shadow-[0_10px_20px_-14px_rgba(15,122,78,0.6)] transition-colors group-hover:bg-[#e6f5ef]">
                      <Icon className="h-[22px] w-[22px]" style={{ color: GREEN }} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-bold leading-snug" style={{ color: INK }}>{it.title}</span>
                      <span className="mt-1 block text-[13px] leading-snug text-slate-600">{it.text}</span>
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={$t("HireShopifyExpect__t5", "#contact")}
                className="inline-flex items-center gap-3 rounded-full bg-[linear-gradient(90deg,#0f7a4e,#139b6b)] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(15,122,78,0.8)] transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-[16px]"
              >
                {$t("HireShopifyExpect__t6", "Get My Free Proposal")}
                <CmsIcon k="HireShopifyExpect__i9" icon={ChevronRight} className="h-5 w-5" />
              </Link>
              <Link href={$t("HireShopifyExpect__t7", "/contact")} className="group flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-md transition-transform group-hover:scale-105"><CmsIcon k="HireShopifyExpect__i10" icon={Phone} className="h-4 w-4 fill-current" style={{ color: INK }} /></span>
                <span className="border-b-2 border-[#139b8c]/60 pb-0.5 text-[14px] font-medium sm:text-[15px]" style={{ color: INK }}>{html($t("HireShopifyExpect__t8", "Talk to Our Shopify Experts"))}</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <StoreVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
