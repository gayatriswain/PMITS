import type { MetadataRoute } from "next";
import { siteIndexable } from "../lib/seo";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default async function robots(): Promise<MetadataRoute.Robots> {
  // Settings → SEO & Tracking → "Index & follow" (or ALLOW_INDEXING when it was never saved): off keeps every crawler out.
  const indexable = await siteIndexable();
  return indexable
    ? { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }], sitemap: `${SITE}/sitemap.xml`, host: SITE }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
