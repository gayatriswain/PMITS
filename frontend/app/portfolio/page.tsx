import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import { cmsImage } from "@/lib/images";
import Container from "../components/shared/Container";
import PortfolioHero from "../components/portfolio/PortfolioHero";
import PortfolioShowcase, { type PortfolioCardItem } from "../components/portfolio/PortfolioShowcase";
import TrustedBar from "../components/shared/TrustedBar";
import FAQSection from "../components/shared/FAQSection";
import { GlobalSlot } from "@/components/cms/CmsSections";

/** Portfolio listing — new concave 3D portfolio hero + CMS/curated projects grid. */
type Project = {
  _id: string;
  slug: string;
  name: string;
  client?: string;
  category?: string;
  description?: string;
  results?: string;
  featuredImage?: string;
  technologies?: string[];
};

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Our Portfolio | ProManage",
  description: "A showcase of web, app, UI/UX and digital solutions built to solve real business challenges.",
  alternates: { canonical: `${SITE}/portfolio` },
};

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
      category: p.category || "Digital Solution",
      summary: p.description?.replace(/<[^>]+>/g, " ").trim() || "Custom engineered web and digital solution tailored for scalable business growth.",
      impact: p.results,
      image: img?.src,
      unoptimized: img?.unoptimized,
      technologies: p.technologies ?? [],
    };
  });

  return (
    <main className="min-h-screen bg-white font-sans">
      {/* 1. Concave 7-Screen 3D Showcase Hero */}
      <PortfolioHero />

      {/* 2. Trusted Partners / Brands Strip directly under Hero */}
      <section className="bg-white pt-6 pb-4 sm:pt-8 sm:pb-6">
        <Container>
          <GlobalSlot>
            <TrustedBar />
          </GlobalSlot>
        </Container>
      </section>

      {/* 3. Interactive Portfolio Case Studies Grid */}
      <PortfolioShowcase cmsProjects={cmsCards} />

      {/* 4. Frequently Asked Questions */}
      <GlobalSlot>
        <FAQSection />
      </GlobalSlot>
    </main>
  );
}
