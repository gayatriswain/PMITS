import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import { cmsImage } from "@/lib/images";
import { cmsMetadata } from "@/lib/seo";
import Container from "../components/shared/Container";
import PortfolioHero, { type HeroProject } from "../components/portfolio/PortfolioHero";
import PortfolioShowcase, { type PortfolioCardItem } from "../components/portfolio/PortfolioShowcase";
import TrustedBar from "../components/shared/TrustedBar";
import { CURATED_PORTFOLIO } from "../components/portfolio/portfolioData";
import FAQSection from "../components/shared/FAQSection";
import { CmsSlot } from "@/components/cms/CmsSections";
import JsonLd from "@/components/cms/JsonLd";

/**
 * Portfolio listing: concave 3D hero (project cards: the ones marked Featured in Admin -> Portfolio),
 * client logos, the projects grid and the FAQ. Texts are edited in Admin -> Pages -> Portfolio.
 */
type Project = {
  _id: string;
  slug: string;
  name: string;
  client?: string;
  category?: string;
  year?: string;
  summary?: string;
  impact?: string;
  featuredImage?: string;
  technologies?: string[];
  featured?: boolean;
  accent?: string;
};

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

const staticMetadata: Metadata = {
  title: "Our Portfolio | ProManage",
  description: "A showcase of web, app, UI/UX and digital solutions built to solve real business challenges.",
  alternates: { canonical: `${SITE}/portfolio` },
};

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/portfolio", staticMetadata);
}

export default async function PortfolioPage() {
  const res = await getCollection<Project>("portfolio", { limit: 100 });
  const projects = res?.items ?? [];

  const cmsCards: PortfolioCardItem[] = projects.map((p) => {
    const img = cmsImage(p.featuredImage);
    return {
      id: p._id,
      slug: p.slug,
      name: p.name,
      client: p.client !== p.name ? p.client : undefined,
      year: p.year || undefined,
      category: p.category || "Digital Solution",
      summary: p.summary?.trim() || "Custom engineered web and digital solution tailored for scalable business growth.",
      impact: p.impact || undefined,
      image: img?.src,
      unoptimized: img?.unoptimized,
      technologies: p.technologies ?? [],
    };
  });

  // the hero's 3D wall: projects marked Featured (in their admin order), or all of them when none is;
  // the built-in projects stand in only when the CMS cannot be reached
  const featured = projects.filter((p) => p.featured);
  const heroProjects: HeroProject[] = res
    ? (featured.length ? featured : projects).map((p) => ({ slug: p.slug, name: p.name, category: p.category, image: cmsImage(p.featuredImage)?.src, accent: p.accent || undefined }))
    : CURATED_PORTFOLIO.map((p) => ({ slug: p.slug!, name: p.name, category: p.category, image: p.image }));

  return (
    <main className="min-h-screen bg-white font-sans">
      <JsonLd path="/portfolio" />
      {/* 1. Concave 3D showcase hero */}
      <CmsSlot path="/portfolio" k="hero"><PortfolioHero projects={heroProjects} /></CmsSlot>

      {/* 2. Trusted partners strip directly under the hero */}
      <section className="bg-white pt-6 pb-4 sm:pt-8 sm:pb-6">
        <Container>
          <CmsSlot path="/portfolio" k="trusted-bar"><TrustedBar /></CmsSlot>
        </Container>
      </section>

      {/* 3. Projects grid */}
      <CmsSlot path="/portfolio" k="showcase"><PortfolioShowcase cmsProjects={res ? cmsCards : undefined} /></CmsSlot>

      {/* 4. Frequently asked questions (this page's own FAQ, edited in Admin -> Pages -> Portfolio) */}
      <CmsSlot path="/portfolio" k="faq-section"><FAQSection /></CmsSlot>
    </main>
  );
}
