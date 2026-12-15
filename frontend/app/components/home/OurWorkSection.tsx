import { getCollection } from "@/lib/cms";
import { cmsImage } from "@/lib/images";
import OurWork, { type Project } from "./OurWork";

type PortfolioDoc = { slug: string; name: string; category?: string; year?: string; featuredImage?: string; featured?: boolean };

/** "Our Work": the first six published projects of Admin -> Portfolio (the ones marked Featured come first). */
export default async function OurWorkSection() {
  const res = await getCollection<PortfolioDoc>("portfolio", { limit: 100 });
  const all = res?.items ?? [];
  const ordered = [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)];
  const projects: Project[] = ordered.slice(0, 6).map((p) => {
    const img = cmsImage(p.featuredImage);
    return { name: p.name, href: `/portfolio/${p.slug}`, year: p.year, category: p.category, image: img?.src, unoptimized: img?.unoptimized };
  });
  return <OurWork projects={projects} />;
}
