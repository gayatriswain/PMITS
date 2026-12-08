/**
 * Copies the portfolio projects written in the website code (frontend/app/components/portfolio/portfolioData.ts)
 * into Admin -> Portfolio, with their case-study texts, numbers and images, so they are managed in the CMS.
 * Only projects whose slug is not in the database yet are added: edits made in the admin are never overwritten.
 *
 *   npx tsx scripts/import-portfolio.ts            # dry run
 *   npx tsx scripts/import-portfolio.ts --apply    # local database
 *   npx tsx scripts/import-portfolio.ts --apply --allow-remote   # Atlas / production, on purpose
 */
import mongoose from "mongoose";
import { connect, disconnect } from "./_db";
import { CURATED_PORTFOLIO } from "../../frontend/app/components/portfolio/portfolioData";

const APPLY = process.argv.includes("--apply");

/** Projects shown in the Portfolio hero's 3D wall today, with their card colour. */
const FEATURED: Record<string, string> = {
  "genuine-verification-services": "#0d7f6c",
  "diasporaheart-social-platform": "#f43f5e",
  "lifestrong-custom-crm": "#0d7f6c",
  "praxis-tracker-saas": "#0f766e",
  "medidocx-patient-portal": "#4f46e5",
  "vertex-analytics-suite": "#0d7f6c",
  "velore-mobility-app": "#d97706",
};

async function main() {
  const uri = process.env.MONGODB_URI ?? "";
  const local = /^mongodb:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(uri);
  if (APPLY && !local && !process.argv.includes("--allow-remote")) throw new Error("MONGODB_URI is not a local database - refusing. Pass --allow-remote on purpose.");
  await connect();
  const col = mongoose.connection.collection("portfolios");
  const existing = new Set((await col.find({}, { projection: { slug: 1 } }).toArray()).map((d) => d.slug));
  let added = 0;
  for (const [i, p] of CURATED_PORTFOLIO.entries()) {
    if (!p.slug || existing.has(p.slug)) {
      console.log(`  skip  ${p.slug} (already in the CMS)`);
      continue;
    }
    const now = new Date();
    const doc = {
      name: p.name,
      slug: p.slug,
      client: p.client,
      category: p.category,
      year: p.year,
      summary: p.summary,
      impact: p.impact,
      technologies: p.technologies ?? [],
      featuredImage: p.image,
      gallery: p.gallery ?? [],
      projectUrl: p.projectUrl,
      accent: FEATURED[p.slug],
      featured: p.slug in FEATURED,
      order: i,
      status: "published",
      caseStudy: {
        deliverables: p.deliverables,
        headline: p.headline,
        subheadline: p.subheadline,
        overviewParagraphs: p.overviewParagraphs ?? [],
        heroCaption: p.heroCaption,
        solutionHeadline: p.solutionHeadline,
        solutionParagraphs: p.solutionParagraphs ?? [],
        spreadCaptions: p.spreadCaptions ?? [],
        mobileHeadline: p.mobileHeadline,
        mobileDescription: p.mobileDescription,
        mobileCaptions: p.mobileCaptions ?? [],
        outcomesHeadline: p.outcomesHeadline,
        outcomesDescription: p.outcomesDescription,
        metrics: (p.metrics ?? []).map((m) => ({ value: m.value, label: m.label, sublabel: m.sublabel, highlight: Boolean(m.highlight) })),
        deliverablesTable: p.deliverablesTable ?? [],
        testimonial: p.testimonial ?? {},
        show: { overview: true, solution: true, mobile: true, outcomes: true, testimonial: true, metrics: true },
      },
      seo: { robotsIndex: true, robotsFollow: true },
      createdAt: now,
      updatedAt: now,
    };
    console.log(`  ${APPLY ? "add " : "would add"} ${p.slug}${doc.featured ? "  (featured)" : ""}`);
    if (APPLY) await col.insertOne(doc);
    added++;
  }
  console.log(`${APPLY ? "Added" : "Would add"} ${added} of ${CURATED_PORTFOLIO.length} projects.`);
  if (APPLY && added) {
    const front = (process.env.FRONTEND_URL || "http://localhost:3000").replace(/\/$/, "");
    const res = await fetch(`${front}/api/revalidate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-revalidate-secret": process.env.REVALIDATE_SECRET ?? "" },
      body: JSON.stringify({ tags: ["col:portfolio", "sitemap"] }),
    }).catch(() => null);
    console.log(res?.ok ? "Website cache refreshed." : "Website not reached - it refreshes by itself within a few minutes.");
  }
  await disconnect();
}

main().catch(async (e) => {
  console.error(e.message);
  await disconnect().catch(() => {});
  process.exit(1);
});
