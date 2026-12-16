import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absoluteUrl, getCollection, getItem, type SeoData } from "@/lib/cms";
import { cmsImage } from "@/lib/images";
import { parsePortfolioContent } from "@/lib/portfolio-content";
import { LdScripts } from "@/components/cms/JsonLd";
import { GlobalSlot } from "@/components/cms/CmsSections";
import CtaSection from "../../components/shared/CtaSection";
import PortfolioDetailView, { type PortfolioViewItem } from "../../components/portfolio/PortfolioDetailView";
import { findCuratedProject, getRelatedProjects } from "../../components/portfolio/portfolioData";
import { siteIndexable } from "@/lib/seo";

/** A project's page, from the CMS Portfolio module (the built-in projects stand in if the CMS is down). */
type CmsProject = {
  _id: string;
  slug: string;
  name: string;
  client?: string;
  category?: string;
  description?: string;
  technologies?: string[];
  featuredImage?: string;
  projectUrl?: string;
  year?: string;
  summary?: string;
  impact?: string;
  caseStudy?: {
    deliverables?: string;
    metrics?: { value?: string; label?: string; sublabel?: string; highlight?: boolean }[];
    deliverablesTable?: { name?: string; detail?: string; result?: string }[];
    testimonial?: { quote?: string; author?: string; role?: string };
  };
  seo?: SeoData;
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function fromCms(cms: CmsProject): PortfolioViewItem {
  const image = cmsImage(cms.featuredImage);
  const cs = cms.caseStudy ?? {};
  const quote = str(cs.testimonial?.quote);
  return {
    id: cms._id,
    slug: cms.slug,
    name: cms.name,
    client: cms.client || cms.name,
    year: str(cms.year) || undefined,
    category: cms.category || "Digital Solution",
    summary: str(cms.summary),
    impact: str(cms.impact) || undefined,
    image: image?.src,
    unoptimized: image?.unoptimized,
    technologies: cms.technologies ?? [],
    deliverables: str(cs.deliverables) || undefined,
    metrics: (cs.metrics ?? []).filter((m) => str(m.value) || str(m.label)).map((m) => ({ value: str(m.value), label: str(m.label), sublabel: str(m.sublabel), highlight: Boolean(m.highlight) })),
    table: (cs.deliverablesTable ?? []).filter((r) => str(r.name)).map((r) => ({ name: str(r.name), detail: str(r.detail), result: str(r.result) })),
    testimonial: quote ? { quote, author: str(cs.testimonial?.author), role: str(cs.testimonial?.role) } : undefined,
    projectUrl: cms.projectUrl && /^https?:\/\//.test(cms.projectUrl) ? cms.projectUrl : undefined,
  };
}

type Props = { params: Promise<{ slug: string }> };

const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function loadProject(slug: string): Promise<{
  detail: PortfolioViewItem;
  cmsHtml?: string;
  seo?: SeoData;
} | null> {
  if (!SLUG.test(slug)) return null;

  const cms = await getItem<CmsProject>("portfolio", slug);
  if (cms) {
    const html = str(cms.description);
    return { detail: fromCms(cms), cmsHtml: html && html !== "<p></p>" ? html : undefined, seo: cms.seo };
  }

  // the CMS answers but has no such published project: it was deleted or unpublished in the admin
  if (await getCollection("portfolio", { limit: 1 })) return null;

  const curated = findCuratedProject(slug);
  if (!curated) return null;
  return { detail: curated };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loaded = await loadProject((await params).slug);
  if (!loaded) return { title: "Project not found", robots: { index: false } };

  const { detail: p, seo = {} } = loaded;
  const siteOk = await siteIndexable();
  const title = seo.title || `${p.name} | Portfolio | ProManage`;
  const description =
    seo.description ||
    [p.client, p.category].filter(Boolean).join(" · ") ||
    p.summary;
  const canonical = seo.canonical
    ? seo.canonical.startsWith("/")
      ? `${SITE}${seo.canonical}`
      : seo.canonical
    : `${SITE}/portfolio/${p.slug}`;
  const og = absoluteUrl(seo.ogImage || p.image);

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: siteOk && seo.robotsIndex !== false,
      follow: siteOk && seo.robotsFollow !== false,
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      ...(og ? { images: [{ url: og }] } : {}),
    },
  };
}

export default async function PortfolioItemPage({ params }: Props) {
  const { slug } = await params;
  const loaded = await loadProject(slug);
  if (!loaded) notFound();

  const { detail: project, cmsHtml } = loaded;

  // Build related list preferring CMS items if present, then curated projects
  const cmsListRes = await getCollection<CmsProject>("portfolio", { limit: 12 });
  const cmsRelated = (cmsListRes?.items ?? [])
    .filter((item) => item.slug !== slug)
    .slice(0, 3)
    .map(fromCms);

  const related = cmsListRes ? cmsRelated : getRelatedProjects(slug, 3);

  const ld = [
    {
      
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.name,
      ...(project.client
        ? { sourceOrganization: { "@type": "Organization", name: project.client } }
        : {}),
      ...(project.image ? { image: absoluteUrl(project.image) } : {}),
      url: `${SITE}/portfolio/${project.slug}`,
      ...(project.technologies?.length
        ? { keywords: project.technologies.join(", ") }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE}/portfolio` },
        {
          "@type": "ListItem",
          position: 3,
          name: project.name,
          item: `${SITE}/portfolio/${project.slug}`,
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white font-sans">
      <LdScripts data={ld} />
      <PortfolioDetailView project={project} related={related} sections={parsePortfolioContent(cmsHtml ?? "")} />
      {/* tighter space around the CTA on project pages only */}
      <div className="[&_section]:py-5 sm:[&_section]:py-7">
        <GlobalSlot>
          <CtaSection />
        </GlobalSlot>
      </div>
    </main>
  );
}
