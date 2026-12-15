"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";
import { ArrowRight } from "lucide-react";

const caveat = { className: "font-caveat" }; // global font from app/layout.tsx

const NAVY = "#0c1f1a";
const DEEP = "#0e4d2f";
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const cards__cms = [
  {
    number: "01",
    title: "Set up Shopify store",
    image: "/hire-shopify/expertise-1.svg",
    text: "Complete Shopify store setup from the theme customization, page creation, content upload, and payment gateway integration quickly and inexpensively as much as possible. Our Shopify experts are skilled and experienced enough to set up your responsive and intuitive eCommerce store on the Shopify platform.",
  },
  {
    number: "02",
    title: "Shopify store design and development",
    image: "/hire-shopify/expertise-2.svg",
    text: "Need a customized eCommerce store with additional functionality and personalize UI design. Our team of proficient Shopify designers and developers can design and develop an online eCommerce store that fits with industry standards and customer demands. We are ready to implement what you plan.",
  },
  {
    number: "03",
    title: "Shopify migration",
    image: "/hire-shopify/expertise-3.svg",
    text: "Already an owner of the eCommerce website on a different e-commerce platform that doesn't perform adequately. So, want to migrate it to Shopify. Our developers can migrate your store from any e-commerce platform to Shopify with no data loss. We have migrated 100+ websites to Shopify flawlessly.",
  },
  {
    number: "04",
    title: "Shopify theme development",
    image: "/hire-shopify/expertise-4.svg",
    text: "We have expertise in Shopify theme development. Our UX/UI designers and developers build responsive, user-friendly, fast, and engaging Shopify themes. Hire us today to build customize Shopify themes for your store.",
  },
  {
    number: "05",
    title: "Shopify small tasks & tweaks",
    image: "/hire-shopify/expertise-5.svg",
    text: "Hire a Shopify expert on an hourly and individual task basis, you don't need to spend that much on a single Shopify small task and tweak. You can hire one of our experts for various small designing, and development tasks.",
  },
  {
    number: "06",
    title: "Shopify app development",
    image: "/hire-shopify/expertise-6.svg",
    text: "Need to add extended functionality and additional features to your Shopify store for that, you need a personalized Shopify app. We have Shopify app developers or programmers that can build easily integrated applications.",
  },
];

export default function ShopifyExpertise() {
  const $t = useCmsText();
  const cards = useCmsData("ShopifyExpertise__cards", cards__cms);
  return (
    <section id="expertise" className="relative w-full overflow-hidden font-sans bg-[linear-gradient(180deg,#f3faf5_0%,#fafdfb_50%,#f1f9f4_100%)] py-12 sm:py-16">
      {/* faint organic waves */}
      <svg className="absolute left-0 top-0 w-[420px] h-[300px] pointer-events-none opacity-70" viewBox="0 0 420 300" fill="none">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M -20 ${40 + i * 16} C 120 ${10 + i * 20}, 220 ${120 + i * 10}, 440 ${70 + i * 18}`} stroke="#dcefe2" strokeWidth="1" />
        ))}
      </svg>
      <svg className="absolute right-0 bottom-0 w-[460px] h-[300px] pointer-events-none opacity-70" viewBox="0 0 460 300" fill="none">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M -20 ${230 + i * 16} C 120 ${200 + i * 14}, 260 ${280 - i * 10}, 480 ${190 + i * 12}`} stroke="#dcefe2" strokeWidth="1" />
        ))}
      </svg>

      <Container className="relative z-10 max-w-[1320px]">
        {/* corner handwriting */}
        <motion.div
          className={`${caveat.className} hidden lg:block absolute right-8 top-0 text-[26px] leading-[1.05] font-semibold -rotate-[8deg] text-right`}
          style={{ color: DEEP }}
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          {html($t("ShopifyExpertise__t3", "More"))}<br />
          {html($t("ShopifyExpertise__t4", "Sales, Happier"))}<br />
          {html($t("ShopifyExpertise__t5", "Customers"))}<svg className="mt-1 ml-auto" width="150" height="16" viewBox="0 0 150 16" fill="none">
            <motion.path d="M2 12 C 40 12, 100 8, 146 2" stroke="#2f9e4f" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 1 }} />
          </svg>
        </motion.div>

        {/* header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase text-slate-500">
            <span className="w-12 h-px bg-slate-300" />
            {html($t("ShopifyExpertise__t6", "What we do best"))}<span className="w-12 h-px bg-slate-300" />
          </div>
          <h2 className="text-h2 mt-3 font-black tracking-tight" style={{ color: NAVY }}>{rich($t("ShopifyExpertise__t7m", "Our <span class=\"bg-gradient-to-r from-[#2f9e4f] to-[#0e5a33] bg-clip-text text-transparent\">Shopify</span> Expertise"))}</h2>
          <p className="text-body mt-3 text-slate-600">{rich($t("ShopifyExpertise__t10", "We Build Beautiful Shopify Websites That Engage Your Audience."))}</p>
        </motion.div>

        {/* cards */}
        <motion.div
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {cards.map((c) => (
            <motion.article
              key={c.number}
              variants={rise}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl bg-white/85 backdrop-blur border border-white shadow-[0_24px_44px_-26px_rgba(15,70,45,0.35)] hover:shadow-[0_30px_50px_-24px_rgba(15,90,50,0.45)] transition-shadow p-6 flex flex-col"
            >
              <span className="absolute left-5 top-5 px-3 py-1 rounded-full bg-[#e4f3e8] text-[11.5px] font-semibold text-slate-600">{c.number}</span>

              <div className="mx-auto w-[150px] h-[120px] transition-transform duration-500 group-hover:scale-105">
                {c.image ? <img src={c.image} alt="" loading="lazy" className="h-full w-full object-contain" /> : null}
              </div>

              <h3 className="mt-3 text-[18px] font-extrabold leading-snug" style={{ color: NAVY }}>
                {c.title}
              </h3>
              <p className="text-small mt-3 text-slate-600">{c.text}</p>

              <div className="mt-auto pt-5 flex items-center gap-3">
                <CmsIcon k="ShopifyExpertise__i1" icon={ArrowRight} className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" style={{ color: NAVY }}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="4" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                </CmsIcon>
                <span className="h-px w-8 bg-[#2f9e4f] transition-all duration-300 group-hover:w-16" />
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* footer handwriting + tag */}
        <div className="mt-8 flex items-end justify-between gap-4">
          <motion.div
            className={`${caveat.className} text-[26px] leading-[1.05] font-semibold -rotate-[6deg]`}
            style={{ color: DEEP }}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {html($t("ShopifyExpertise__t11", "Built for"))}<br />
            {html($t("ShopifyExpertise__t12", "What's Next"))}<svg className="mt-1" width="120" height="14" viewBox="0 0 120 14" fill="none">
              <motion.path d="M2 11 C 30 11, 80 7, 116 2" stroke="#2f9e4f" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.4 }} />
            </svg>
          </motion.div>
          <div className="hidden sm:flex items-center gap-3 text-[9.5px] font-medium tracking-[0.22em] uppercase text-slate-400">
            <span className="w-10 h-px bg-slate-300" />
            {html($t("ShopifyExpertise__t13", "Your ecommerce"))}<br />
            {html($t("ShopifyExpertise__t14", "growth partner"))}</div>
        </div>
      </Container>
    </section>
  );
}
