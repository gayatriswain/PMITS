/**
 * One-time copy of the old case-study fields of every portfolio project into the single "Content"
 * field. Projects that already have content are left alone, and the old fields are not deleted.
 * The number cards, table and testimonial stay in their own
 * fields. A backup of the portfolio collection is written to .db-backups/ first.
 *
 *   npx tsx scripts/portfolio-content.ts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { connect, disconnect } from "./_db";

type Project = {
  _id: unknown;
  name: string;
  summary?: string;
  description?: string;
  featuredImage?: string;
  gallery?: string[];
  challenge?: string;
  solution?: string;
  results?: string;
  caseStudy?: {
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
    show?: Record<string, boolean>;
  };
};

const esc = (v = "") => v.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const h2 = (v?: string, label?: string) => (v?.trim() ? `${label ? `<h4>${esc(label)}</h4>\n` : ""}<h2>${esc(v)}</h2>` : "");
const p = (v?: string) => (v?.trim() ? `<p>${esc(v)}</p>` : "");

function build(doc: Project): string {
  const cs = doc.caseStudy ?? {};
  const on = (key: string) => cs.show?.[key] !== false;
  const gallery = doc.gallery ?? [];
  const image = (i: number, caption?: string) =>
    gallery[i] ? `<img src="${esc(gallery[i])}" alt="${esc(caption || doc.name)}">` + (caption?.trim() ? `<p><em>${esc(caption)}</em></p>` : "") : "";
  const out: string[] = [];

  if (on("overview")) {
    const paras = cs.overviewParagraphs?.length ? cs.overviewParagraphs : (doc.challenge ?? "").split(/\n+/);
    out.push(h2(cs.headline, "Overview & Challenge"), ...paras.map(p), image(0, cs.heroCaption));
  }
  if (on("solution")) {
    const paras = cs.solutionParagraphs?.length ? cs.solutionParagraphs : (doc.solution ?? "").split(/\n+/);
    out.push(h2(cs.solutionHeadline, "Design & Architecture"), ...paras.map(p), image(1, cs.spreadCaptions?.[0]), image(2, cs.spreadCaptions?.[1]));
  }
  if (on("mobile") && (cs.mobileHeadline || cs.mobileDescription)) {
    out.push(h2(cs.mobileHeadline, "Mobile Experience"), p(cs.mobileDescription), ...[3, 4, 5].map((i) => image(i, cs.mobileCaptions?.[i - 3])));
  }
  if (on("outcomes")) {
    out.push(h2(cs.outcomesHeadline, "Outcomes & Architecture"), p(cs.outcomesDescription || doc.results));
  }
  return out.filter(Boolean).join("\n");
}

async function main() {
  const mongoose = await connect();
  const col = mongoose.connection.db!.collection("portfolios");
  const rows = (await col.find({}).toArray()) as unknown as Project[];

  const dir = path.resolve(process.cwd(), ".db-backups");
  mkdirSync(dir, { recursive: true });
  const backup = path.join(dir, `portfolios-before-content-${Date.now()}.json`);
  writeFileSync(backup, mongoose.mongo.BSON.EJSON.stringify(rows, undefined, 2));
  console.log(`Backup: ${backup}`);

  let filled = 0;
  for (const doc of rows) {
    if (doc.description?.replace(/<p>\s*<\/p>/g, "").trim()) continue;
    const description = build(doc);
    if (!description) continue;
    await col.updateOne({ _id: doc._id as never }, { $set: { description } });
    filled++;
  }
  console.log(`Content filled for ${filled} of ${rows.length} projects.`);
  await disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
