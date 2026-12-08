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
  year?: string;
  summary?: string;
  impact?: string;
  caseStudy?: {
    deliverables?: string;
    headline?: string;
    subheadline?: string;
    overviewParagraphs?: string[];
    heroCaption?: string;
    solutionHeadline?: string;
    solutionParagraphs?: string[];
    spreadCaptions?: string[];
    mobileHeadline?: string;
    mobileDescription?: string;
    mobileCaptions?: string[];
    outcomesHeadline?: string;
    outcomesDescription?: string;
    metrics?: { value?: string; label?: string; sublabel?: string; highlight?: boolean }[];
    deliverablesTable?: { name?: string; detail?: string; result?: string }[];
    testimonial?: { quote?: string; author?: string; role?: string };
    show?: Partial<Record<"overview" | "solution" | "mobile" | "outcomes" | "testimonial" | "metrics", boolean>>;
  };
  seo?: SeoData;
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const lines = (v: unknown) => (Array.isArray(v) ? v.map(str).filter(Boolean) : []);
/** The project's case study from the CMS; a project that also exists in the code fills only what the CMS leaves empty. */
function fromCms(cms: CmsProject): PortfolioDetailItem {
  const cs = cms.caseStudy ?? {};
  const code = findCuratedProject(cms.slug);
  const hero = cmsImage(cms.featuredImage);
  const gallery = (cms.gallery ?? []).map((g) => cmsImage(g)?.src).filter((s): s is string => Boolean(s));
  const pick = (cmsValue: string, codeValue?: string) => cmsValue || codeValue || "";
  const pickList = (cmsValue: string[], codeValue?: string[]) => (cmsValue.length ? cmsValue : codeValue ?? []);
  // older CMS fields (before the case-study page) still count
  const paras = (v: unknown) => str(v).split(/\n+/).map((x) => x.trim()).filter(Boolean);
  const overview = pickList(lines(cs.overviewParagraphs).length ? lines(cs.overviewParagraphs) : paras(cms.challenge), code?.overviewParagraphs);
  const solution = pickList(lines(cs.solutionParagraphs).length ? lines(cs.solutionParagraphs) : paras(cms.solution), code?.solutionParagraphs);
  const metrics = (cs.metrics ?? []).filter((m) => str(m.value) || str(m.label)).map((m) => ({ value: str(m.value), label: str(m.label), sublabel: str(m.sublabel), highlight: Boolean(m.highlight) }));
  const table = (cs.deliverablesTable ?? []).filter((r) => str(r.name)).map((r) => ({ name: str(r.name), detail: str(r.detail), result: str(r.result) }));
  const testimonial = { quote: str(cs.testimonial?.quote), author: str(cs.testimonial?.author), role: str(cs.testimonial?.role) };
  const d: PortfolioDetailItem = {
    id: cms._id,
    slug: cms.slug,
    name: cms.name,
    client: cms.client || cms.name,
    year: str(cms.year) || code?.year,
    category: cms.category || code?.category || "Digital Solution",
    summary: str(cms.summary) || code?.summary || str(cms.description).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
    impact: str(cms.impact) || code?.impact,
    image: hero?.src || gallery[0] || code?.image,
    unoptimized: hero?.unoptimized,
    technologies: cms.technologies?.length ? cms.technologies : code?.technologies ?? [],
    gallery: gallery.length ? gallery : code?.gallery ?? (hero?.src ? [hero.src] : []),
    projectUrl: cms.projectUrl && /^https?:\/\//.test(cms.projectUrl) ? cms.projectUrl : code?.projectUrl,
    deliverables: pick(str(cs.deliverables), code?.deliverables),
    headline: pick(str(cs.headline), code?.headline) || cms.name,
    subheadline: pick(str(cs.subheadline), code?.subheadline),
    overviewParagraphs: overview,
    heroCaption: pick(str(cs.heroCaption), code?.heroCaption),
    solutionHeadline: pick(str(cs.solutionHeadline), code?.solutionHeadline),
    solutionParagraphs: solution,
    spreadCaptions: [lines(cs.spreadCaptions)[0] || code?.spreadCaptions[0] || "", lines(cs.spreadCaptions)[1] || code?.spreadCaptions[1] || ""],
    mobileHeadline: pick(str(cs.mobileHeadline), code?.mobileHeadline),
    mobileDescription: pick(str(cs.mobileDescription), code?.mobileDescription),
    mobileCaptions: [0, 1, 2].map((i) => lines(cs.mobileCaptions)[i] || code?.mobileCaptions[i] || "") as [string, string, string],
    outcomesHeadline: pick(str(cs.outcomesHeadline), code?.outcomesHeadline),
    outcomesDescription: pick(str(cs.outcomesDescription) || str(cms.results), code?.outcomesDescription),
    metrics: metrics.length ? metrics : code?.metrics ?? [],
    deliverablesTable: table.length ? table : code?.deliverablesTable ?? [],
    testimonial: testimonial.quote ? testimonial : code?.testimonial ?? testimonial,
  };
  // a part shows when it is switched on in the admin AND has something to show
  const sw = cs.show ?? {};
  d.show = {
    overview: sw.overview !== false && (d.overviewParagraphs.length > 0 || !!str(cms.description)),
    solution: sw.solution !== false && (!!d.solutionHeadline || d.solutionParagraphs.length > 0),
    mobile: sw.mobile !== false && (!!d.mobileHeadline || !!d.mobileDescription),
    outcomes: sw.outcomes !== false && (!!d.outcomesHeadline || !!d.outcomesDescription || d.deliverablesTable.length > 0),
    testimonial: sw.testimonial !== false && !!d.testimonial.quote,
    metrics: sw.metrics !== false && d.metrics.length > 0,
  };
  return d;
}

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
    const html = str(cms.description);
    return { detail: fromCms(cms), cmsHtml: html && html !== "<p></p>" ? html : undefined, seo: cms.seo };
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
