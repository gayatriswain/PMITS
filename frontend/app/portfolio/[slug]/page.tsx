import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absoluteUrl, getCollection, getItem, type SeoData } from "@/lib/cms";
import { cmsImage } from "@/lib/images";
import { LdScripts } from "@/components/cms/JsonLd";
import { GlobalSlot } from "@/components/cms/CmsSections";
import CtaSection from "../../components/shared/CtaSection";
import PortfolioDetailView from "../../components/portfolio/PortfolioDetailView";
import {
  CURATED_PORTFOLIO,
  findCuratedProject,
  getRelatedProjects,
  type PortfolioDetailItem,
} from "../../components/portfolio/portfolioData";

/** Portfolio case study from the CMS Portfolio module (with rich curated fallback). */
type CmsProject = {
  _id: string;
  slug: string;
  name: string;
  client?: string;
  category?: string;
  description?: string;
  challenge?: string;
  solution?: string;
  results?: string;
  technologies?: string[];
  featuredImage?: string;
  gallery?: string[];
  projectUrl?: string;
  seo?: SeoData;
};

type Props = { params: Promise<{ slug: string }> };

const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function loadProject(slug: string): Promise<{
  detail: PortfolioDetailItem;
  cmsHtml?: string;
  seo?: SeoData;
} | null> {
  if (!SLUG.test(slug)) return null;

  const cms = await getItem<CmsProject>("portfolio", slug);
  if (cms) {
    const heroImg = cmsImage(cms.featuredImage);
    const galleryImgs = (cms.gallery ?? [])
      .map((g) => cmsImage(g)?.src)
      .filter((s): s is string => Boolean(s));
    const mergedGallery = Array.from(
      new Set([
        ...(heroImg?.src ? [heroImg.src] : []),
        ...galleryImgs,
        "/project1.webp",
        "/project5.webp",
        "/app-dev1.webp",
      ])
    ).slice(0, 6);

    const plainSummary =
      cms.description?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() ||
      `Full-cycle engineering and UI/UX delivery crafted for ${cms.client || cms.name}.`;

    const curatedBase = findCuratedProject(slug) ?? CURATED_PORTFOLIO[0];

    const detail: PortfolioDetailItem = {
      ...curatedBase,
      id: cms._id,
      slug: cms.slug,
      name: cms.name,
      client: cms.client || cms.name,
      category: cms.category || "Digital Solution",
      summary: plainSummary,
      image: heroImg?.src || mergedGallery[0],
      unoptimized: heroImg?.unoptimized,
      technologies: cms.technologies?.length ? cms.technologies : curatedBase.technologies,
      gallery: mergedGallery,
      projectUrl: cms.projectUrl && /^https?:\/\//.test(cms.projectUrl) ? cms.projectUrl : undefined,
      headline: cms.challenge?.trim()
        ? `Solving ${cms.name}'s core digital challenges.`
        : curatedBase.headline,
      overviewParagraphs: cms.challenge?.trim()
        ? cms.challenge.trim().split(/\n+/)
        : curatedBase.overviewParagraphs,
      solutionParagraphs: cms.solution?.trim()
        ? cms.solution.trim().split(/\n+/)
        : curatedBase.solutionParagraphs,
      outcomesDescription: cms.results?.trim() || curatedBase.outcomesDescription,
    };

    return { detail, cmsHtml: cms.description, seo: cms.seo };
  }

  const curated = findCuratedProject(slug);
  if (!curated) return null;
  return { detail: curated };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loaded = await loadProject((await params).slug);
  if (!loaded) return { title: "Project not found", robots: { index: false } };

  const { detail: p, seo = {} } = loaded;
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
      index: seo.robotsIndex !== false,
      follow: seo.robotsFollow !== false,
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
  const cmsRelated: PortfolioDetailItem[] = (cmsListRes?.items ?? [])
    .filter((item) => item.slug !== slug)
    .slice(0, 3)
    .map((item) => {
      const img = cmsImage(item.featuredImage);
      return {
        ...CURATED_PORTFOLIO[0],
        id: item._id,
        slug: item.slug,
        name: item.name,
        client: item.client || item.name,
        category: item.category || "Digital Solution",
        summary:
          item.description?.replace(/<[^>]+>/g, " ").trim() || "",
        image: img?.src || "/project1.webp",
        unoptimized: img?.unoptimized,
        technologies: item.technologies ?? [],
      };
    });

  const related = cmsRelated.length >= 3 ? cmsRelated : getRelatedProjects(slug, 3);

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
      <PortfolioDetailView project={project} related={related} cmsHtml={cmsHtml} />
      <GlobalSlot>
        <CtaSection />
      </GlobalSlot>
    </main>
  );
}
