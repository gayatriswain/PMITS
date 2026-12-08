"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, PenTool, TrendingUp, Users, type LucideIcon } from "lucide-react";
import Container from "../shared/Container";
import { WavePattern } from "./ServiceVisual";
import { groupsFromCms, SERVICE_GROUPS, type CmsNavItem, type ServiceItem } from "../layout/ServicesMegaMenu";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon, cmsIcon } from "@/components/cms/CmsIcon";

const NAVY = "#0f2340";
const TEAL = "#0d9488";
const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const LAPTOP = "/service/web-development-laptop.webp";

/** Icon of each main service on the left, in menu order. */
const GROUP_ICONS: LucideIcon[] = [cmsIcon("OurServicesList__i1", Code2), cmsIcon("OurServicesList__i2", PenTool), cmsIcon("OurServicesList__i3", TrendingUp), cmsIcon("OurServicesList__i4", Users)];

/** Short line under each main service on the left, in the mega menu's order. */
const groupSummaries__cms = [
  "Websites, apps and custom software.",
  "UI/UX, motion, AR/VR and AI.",
  "SEO, ads and social media.",
  "Expert developers on demand.",
];

/**
 * The card of each service, matched to the Services mega menu by its page link (href).
 * A service added to the menu without an entry here still gets a card, from its menu text.
 */
const services__cms = [
  { href: "/web-software/website-development", title: "Websites That", highlight: "Grow Your Business", description: "Fast, secure and SEO-ready business websites designed to turn visitors into customers.", features: ["Custom Website Design", "Responsive Development", "CMS Integration", "Speed Optimization", "SEO-Ready Build", "Ongoing Support"], image: "/service/web-development-laptop.webp" },
  { href: "/web-software/app-development", title: "Mobile Apps", highlight: "Users Love", description: "Native and cross-platform iOS and Android apps built for performance, security and growth.", features: ["iOS App Development", "Android App Development", "Cross-Platform Apps", "App UI/UX Design", "API Integration", "App Store Launch"], image: "/service/web-development-laptop.webp" },
  { href: "/web-software/custom-development", title: "Custom Software", highlight: "Built Around You", description: "Tailor-made web applications, portals and tools that automate your work and scale with your business.", features: ["Web Applications", "Business Portals", "Workflow Automation", "Third-Party Integrations", "Cloud Deployment", "Maintenance & Support"], image: "/service/web-development-laptop.webp" },
  { href: "/web-software/custom-crm-solution", title: "A CRM That Fits", highlight: "Your Sales Flow", description: "Custom CRM software that brings your leads, customers and team together in one place.", features: ["Lead Management", "Sales Pipeline", "Automation & Reminders", "Reports & Dashboards", "Email & WhatsApp Integration", "Role-Based Access"], image: "/service/web-development-laptop.webp" },
  { href: "/web-software/shopify-web-design", title: "Shopify Stores", highlight: "That Convert", description: "Beautiful, fast Shopify stores designed to increase sales and bring customers back.", features: ["Custom Shopify Themes", "Store Setup", "Product & Collection Pages", "App Integration", "Checkout Optimization", "Store Migration"], image: "/service/web-development-laptop.webp" },
  { href: "/web-software/web-hosting", title: "Reliable Hosting,", highlight: "Zero Worries", description: "Secure, fast and managed hosting that keeps your website online and performing at its best.", features: ["Managed Hosting", "SSL & Security", "Daily Backups", "High Uptime", "Speed Optimization", "24/7 Monitoring"], image: "/service/web-development-laptop.webp" },

  { href: "/design-innovation/ui-ux-design", title: "Interfaces People", highlight: "Love to Use", description: "Research-led UI/UX design for websites, apps and products that are easy and enjoyable to use.", features: ["User Research", "Wireframes & Prototypes", "UI Design", "Design Systems", "Usability Testing", "Mobile App Design"], image: "/service/web-development-laptop.webp" },
  { href: "/design-innovation/animation-and-graphic-design", title: "Visuals That", highlight: "Tell Your Story", description: "Motion graphics, explainer videos and brand visuals that capture attention and make your message stick.", features: ["Logo & Branding", "Motion Graphics", "Explainer Videos", "Social Media Creatives", "Illustrations", "Print Design"], image: "/service/web-development-laptop.webp" },
  { href: "/design-innovation/custom-ar-vr-solution", title: "Immersive", highlight: "AR & VR Experiences", description: "Interactive 3D, AR and VR experiences for training, product demos, real estate and events.", features: ["AR Product Try-On", "VR Training", "3D Product Viewers", "Virtual Tours", "WebAR Experiences", "Unity & Unreal Development"], image: "/service/web-development-laptop.webp" },
  { href: "/design-innovation/custom-agentic-ai-solution", title: "AI Agents That", highlight: "Work for You", description: "Autonomous AI agents and workflows that handle tasks, answer customers and save your team hours every day.", features: ["AI Chatbots & Assistants", "Workflow Automation", "Document Processing", "AI Integrations", "Custom LLM Solutions", "Data Insights"], image: "/service/web-development-laptop.webp" },

  { href: "/marketing-growth/digital-marketing", title: "Full-Funnel", highlight: "Digital Marketing", description: "Data-driven campaigns across search, social and email that bring the right customers to your business.", features: ["Marketing Strategy", "Search Engine Optimization", "Paid Advertising", "Social Media", "Email Marketing", "Analytics & Reporting"], image: "/service/web-development-laptop.webp" },
  { href: "/marketing-growth/social-media-marketing", title: "Social Media That", highlight: "Builds Community", description: "Content, campaigns and community management that grow your brand on every platform.", features: ["Content Creation", "Social Media Management", "Paid Social Ads", "Influencer Marketing", "Community Engagement", "Monthly Reports"], image: "/service/web-development-laptop.webp" },
  { href: "/marketing-growth/google-ads", title: "Google Ads That", highlight: "Bring Real Leads", description: "High-intent search, shopping and Performance Max campaigns built to lower your cost per lead.", features: ["Search Campaigns", "Shopping Ads", "Performance Max", "Display & YouTube", "Conversion Tracking", "Landing Page Optimization"], image: "/service/web-development-laptop.webp" },
  { href: "/marketing-growth/ai-seo", title: "Rank in Search", highlight: "and AI Answers", description: "SEO built for Google and AI assistants like ChatGPT, so your brand shows up wherever people ask.", features: ["AI Search Optimization", "Entity & Schema Markup", "Content Strategy", "Technical SEO", "Brand Mentions", "AI Visibility Reports"], image: "/service/web-development-laptop.webp" },
  { href: "/marketing-growth/ecommerce-seo", title: "More Organic", highlight: "Sales for Stores", description: "Category, product and technical SEO that brings shoppers to your online store from search.", features: ["Product Page SEO", "Category Optimization", "Technical SEO", "Site Speed", "Structured Data", "Link Building"], image: "/service/web-development-laptop.webp" },
  { href: "/marketing-growth/local-seo", title: "Get Found by", highlight: "Nearby Customers", description: "Local SEO and Google Business Profile optimization that puts your business on the map in your city.", features: ["Google Business Profile", "Local Citations", "Review Management", "Local Landing Pages", "Map Pack Ranking", "Local Reporting"], image: "/service/web-development-laptop.webp" },

  { href: "/hire-developer/hire-woocommerce-developers", title: "Hire WooCommerce", highlight: "Developers", description: "Experienced WooCommerce developers to build, customize and scale your WordPress store.", features: ["Store Development", "Custom Plugins", "Theme Customization", "Payment Integration", "Performance Tuning", "Ongoing Support"], image: "/service/web-development-laptop.webp" },
  { href: "/hire-developer/hire-core-php-developers", title: "Hire Core PHP", highlight: "Developers", description: "Skilled PHP developers for clean, secure and scalable custom web applications.", features: ["Custom PHP Apps", "API Development", "Database Design", "Legacy Code Upgrades", "Security Hardening", "Maintenance"], image: "/service/web-development-laptop.webp" },
  { href: "/hire-developer/hire-cakephp-developers", title: "Hire CakePHP", highlight: "Developers", description: "CakePHP experts to build and maintain fast, secure MVC applications.", features: ["CakePHP Development", "App Migration", "REST APIs", "Plugin Development", "Performance Optimization", "Support & Upgrades"], image: "/service/web-development-laptop.webp" },
  { href: "/hire-developer/hire-aspnet-developers", title: "Hire ASP.NET", highlight: "Developers", description: "Enterprise-grade .NET developers for robust web apps, APIs and cloud solutions.", features: ["ASP.NET Core Apps", "Web APIs", "Azure Cloud", "MVC Development", "Legacy .NET Migration", "Enterprise Integration"], image: "/service/web-development-laptop.webp" },
  { href: "/hire-developer/hire-shopify-developers", title: "Hire Shopify", highlight: "Developers", description: "Shopify experts for custom themes, apps and high-converting store builds.", features: ["Custom Themes", "Shopify Apps", "Store Migration", "Shopify Plus", "Speed Optimization", "Store Maintenance"], image: "/service/web-development-laptop.webp" },
  { href: "/hire-developer/hire-magento-developers", title: "Hire Magento", highlight: "Developers", description: "Experienced Magento developers for scalable, feature-rich eCommerce stores.", features: ["Magento 2 Development", "Extension Development", "Store Migration", "Multi-Store Setup", "Performance Tuning", "Security Patches"], image: "/service/web-development-laptop.webp" },
  { href: "/hire-developer/hire-bigcommerce-developers", title: "Hire BigCommerce", highlight: "Developers", description: "BigCommerce developers to launch, customize and grow your online store.", features: ["Store Setup", "Theme Development", "App Integration", "Catalog Migration", "B2B Features", "Ongoing Support"], image: "/service/web-development-laptop.webp" },
];

type CardContent = (typeof services__cms)[number];

function ServiceCard({ service, content, quoteHref, quoteText, moreText }: { service: ServiceItem; content?: CardContent; quoteHref: string; quoteText: string; moreText: string }) {
  const $t = useCmsText();
  const c = content ?? { href: service.href, title: service.label, highlight: "", description: service.desc, features: [], image: $t("OurServicesList__t6", "/service/web-development-laptop.webp") };
  return (
    <motion.article
      className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_24px_50px_-34px_rgba(15,35,64,0.45)] ring-1 ring-slate-200/80 sm:p-7"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <WavePattern />

      <div className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-[#0d9488] ring-1 ring-teal-100">
              <service.icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </span>
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="h-px w-4 bg-slate-400" />
              {service.label}
            </span>
          </div>

          <h3 className="mt-4 text-[24px] font-extrabold leading-[1.12] tracking-tight sm:text-[30px]" style={{ color: NAVY }}>
            {c.title}
            {c.highlight && (
              <>
                <br />
                <span style={{ color: TEAL }}>{c.highlight}</span>
              </>
            )}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">{c.description}</p>

          {c.features.length > 0 && (
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 min-[440px]:grid-cols-2 xl:grid-cols-3">
              {c.features.map((f, k) => (
                <motion.li
                  key={`${f}-${k}`}
                  className="flex items-start gap-2 text-[13px] font-semibold leading-snug"
                  style={{ color: NAVY }}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.15 + k * 0.05, ease: EASE }}
                >
                  <CmsIcon k="OurServicesList__i5" icon={CheckCircle2} className="mt-px h-4 w-4 shrink-0 text-[#0d9488]" strokeWidth={2} />
                  {f}
                </motion.li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={quoteHref}
              className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(13,148,136,0.8)] transition hover:-translate-y-0.5 hover:brightness-110"
              style={{ backgroundColor: TEAL }}
            >
              {html(quoteText)}
              <CmsIcon k="OurServicesList__i6" icon={ArrowRight} className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={service.href}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold transition hover:border-teal-300 hover:bg-teal-50/60"
              style={{ color: NAVY }}
            >
              {html(moreText)}
              <CmsIcon k="OurServicesList__i7" icon={ArrowUpRight} className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {c.image && (
          <motion.div
            className="relative mx-auto aspect-[3/2] w-full max-w-[440px]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            <motion.div className="absolute inset-0" animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              <Image src={c.image} alt={service.label} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-contain drop-shadow-[0_24px_30px_rgba(15,35,64,0.18)]" />
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}

/** `navItems`: the Services mega menu from the CMS; without it the menu's built-in list is used. */
export default function OurServicesList({ navItems }: { navItems?: CmsNavItem[] | null }) {
  const $t = useCmsText();
  const summaries = useCmsData("OurServicesList__groupSummaries", groupSummaries__cms);
  const services = useCmsData("OurServicesList__services", services__cms);
  const groups = groupsFromCms(navItems) ?? SERVICE_GROUPS;
  const byHref = new Map(services.map((s) => [s.href, s]));
  const [active, setActive] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const safeIndex = active < groups.length ? active : 0;
  const activeGroup = groups[safeIndex] ?? groups[0];
  const ActiveIcon = GROUP_ICONS[safeIndex % GROUP_ICONS.length];

  const selectTab = (i: number) => {
    setActive(i);
    if (gridRef.current) {
      const top = gridRef.current.getBoundingClientRect().top;
      if (top < 90) {
        window.scrollTo({
          top: window.scrollY + top - 110,
          behavior: "smooth",
        });
      }
    }
  };

  const quoteHref = $t("OurServicesList__t3", "/contact");
  const quoteText = $t("OurServicesList__t4", "Get a Free Quote");
  const moreText = $t("OurServicesList__t5", "Learn More");

  return (
    <section className="relative bg-[#f7fafb] py-12 sm:py-16 lg:py-20">
      <Container>
        {/* heading */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-sm ring-1 ring-slate-200" style={{ color: NAVY }}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ backgroundColor: NAVY }}>
              <CmsIcon k="OurServicesList__i8" icon={ArrowUpRight} className="h-3 w-3" />
            </span>
            {html($t("OurServicesList__t1", "Our Services"))}
          </span>
          <h2 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-tight sm:text-[38px] lg:text-[44px]" style={{ color: NAVY }}>
            {rich($t("OurServicesList__t2m", "Services designed to help<br>your brand shine brighter."))}
          </h2>
        </motion.div>

        <div ref={gridRef} className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[330px_minmax(0,1fr)]">
          {/* ---------------- mobile & tablet horizontal category tabs ---------------- */}
          <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden" role="tablist" aria-label="Service categories">
            {groups.map((g, i) => {
              const Icon = GROUP_ICONS[i % GROUP_ICONS.length];
              const on = i === safeIndex;
              return (
                <button
                  key={g.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => selectTab(i)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                    on
                      ? "bg-[#0d9488] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-[#0f2340] hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                  <span>{g.title}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${on ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}>
                    {g.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ---------------- left: category tabs (desktop sticky) ---------------- */}
          <nav aria-label="Main services" className="hidden lg:block">
            <ul className="sticky top-32 flex flex-col gap-3 rounded-3xl bg-white/70 p-3 ring-1 ring-slate-200/70 backdrop-blur" role="tablist">
              {groups.map((g, i) => {
                const Icon = GROUP_ICONS[i % GROUP_ICONS.length];
                const on = i === safeIndex;
                return (
                  <li key={g.title}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => selectTab(i)}
                      className={`relative flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors duration-300 cursor-pointer ${on ? "bg-teal-50/80" : "bg-white hover:bg-slate-50"} ring-1 ${on ? "ring-teal-200" : "ring-slate-200/80"}`}
                    >
                      {on && <motion.span layoutId="os-active-bar" className="absolute bottom-2 left-0 top-2 w-1 rounded-full" style={{ backgroundColor: TEAL }} />}
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${on ? "bg-white text-[#0d9488] shadow-sm" : "bg-slate-50 text-[#0f2340]"}`}>
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold" style={{ color: NAVY }}>{g.title}</span>
                        <span className="mt-0.5 block text-xs leading-snug text-slate-500">{summaries[i] || g.blurb}</span>
                      </span>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${on ? "bg-white text-[#0d9488]" : "bg-slate-100 text-slate-500"}`}>{g.items.length}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ---------------- right: cards of ONLY the active selected tab ---------------- */}
          {activeGroup && (
            <motion.div
              key={activeGroup.title}
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex min-w-0 flex-col"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm" style={{ backgroundColor: NAVY }}>
                  <ActiveIcon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-lg font-extrabold leading-tight" style={{ color: NAVY }}>{activeGroup.title}</p>
                  <p className="text-xs text-slate-500">{summaries[safeIndex] || activeGroup.blurb}</p>
                </div>
                <span className="ml-auto h-px flex-1 bg-slate-200" />
              </div>
              <div className="flex flex-col gap-6">
                {activeGroup.items.map((s) => (
                  <ServiceCard key={s.href} service={s} content={byHref.get(s.href)} quoteHref={quoteHref} quoteText={quoteText} moreText={moreText} />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}
