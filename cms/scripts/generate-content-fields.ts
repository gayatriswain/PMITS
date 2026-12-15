/**
 * Builds the admin form for every coded section from the frontend source:
 * reads the `$t("key", "default")` and `useCmsData("key", data__cms)` calls written by
 * content-codemod.ts and writes lib/sections/content.generated.json:
 *
 *   { "UiUxHero": { fields: [...], defaults: {...} }, ... }
 *
 * A section's form includes the content of the component's own file plus every component file it
 * imports (recursively), one collapsible group per file. Run via `npm run registry`.
 */
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { Node, Project, ts, type SourceFile } from "ts-morph";
import { NON_CONTENT_KEYS, NUMERIC_CONTENT_KEYS, STYLE_KEY, isContentString, staticValue, stripWrappers } from "./content-heuristics";
import pages from "../lib/sections/pages.generated.json";
import { sectionLayout, type LayoutInfo } from "./section-layout";
import type { SectionLayout } from "../components/admin/section-layouts";

const FRONT = path.resolve(process.cwd(), "../frontend");
const COMPONENTS = path.join(FRONT, "app/components");
const OUT = path.resolve(process.cwd(), "lib/sections/content.generated.json");

type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "richinline" | "image" | "href" | "number" | "list" | "textlist" | "group" | "icon";
  max?: number;
  help?: string;
  /** image slot that holds a video (YouTube / Vimeo link or uploaded MP4/WebM) */
  video?: boolean;
  fields?: Field[];
  maxItems?: number;
  flat?: boolean;
  /** formatted text: span classes used for coloured words (offered as "accent" buttons in the admin editor) */
  accents?: string[];
  /** on the first group of a section: the automatic section-wise form (see section-layout.ts) */
  layout?: SectionLayout;
  /** one piece of a heading that the website builds from several keys; the admin edits them in one box */
  heading?: { id: string; br?: boolean; accent?: "teal" | "gold"; text?: true };
};

const IMAGE_EXT = /\.(png|jpe?g|webp|svg|gif|avif)(\?.*)?$/i;
const IMAGE_KEYS = /^(image|img|src|photo|avatar|logo|thumbnail|thumb|poster|picture|cover|bgImage|backgroundImage|icon(Src|Url)?|imageSrc|imageUrl)$/i;
/** Keys that stay an image upload slot even when the coded default is intentionally empty. */
const EMPTY_IMAGE_KEYS = /^(image|img|logo|photo|picture|thumbnail)$/i;
const HREF_KEYS = /^(href|link|url|to|path|ctaHref|buttonHref|linkHref)$/i;
const VIDEO_EXT = /\.(mp4|webm|mov)(\?.*)?$/i;
/** Keys that hold a video: they get the video picker (YouTube / Vimeo link or uploaded file). */
const VIDEO_KEYS = /^video(Src|Url)?$/i;
const LOOKS_URL = /^(\/(?![\s])|#|https?:\/\/|mailto:|tel:)\S*$/;
// site path or URL; spaces are allowed ("/Futuristic Lavender Archway Atrium.webp" is a real file name in /public)
const LOOKS_MEDIA = /^(\/|https?:\/\/)[^\r\n]+$/;

const words = (s: string) =>
  s
    .replace(/__cms$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
/** "BENEFITS" / "StatsList" -> "Benefits" / "Stats list" */
const listLabel = (s: string) => {
  const t = words(s).toLowerCase();
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const preview = (s: string, n = 60) => {
  const one = s.replace(/<br[^>]*>/gi, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  return one.length > n ? `${one.slice(0, n - 1)}…` : one;
};

function walk(dir: string, out: string[] = []) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== "_unused") walk(p, out);
    } else if (/\.tsx?$/.test(name)) out.push(p);
  }
  return out;
}

/* ------------------------ icons (scripts/icon-fields.ts) ------------------------ */

const lucide = createRequire(path.join(FRONT, "package.json"))("lucide-react") as Record<string, { displayName?: string } | undefined>;
// Lucide's own icon names ("grid-3x3", "chart-bar"…), keyed by their component name ("Grid3x3")
const LUCIDE_NAMES = new Map(
  [...readFileSync(path.join(FRONT, "node_modules/lucide-react/dist/esm/dynamicIconImports.mjs"), "utf8").matchAll(/^\s*"([a-z0-9-]+)": \(\) => import/gm)].map((m) => [
    m[1].split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(""),
    m[1],
  ]),
);
const kebab = (pascal: string) => LUCIDE_NAMES.get(pascal) ?? pascal.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

/** local name of each Lucide icon imported by the file -> the icon's name ("puzzle", "chart-bar"…) */
function lucideNames(sf: SourceFile): Map<string, string> {
  const out = new Map<string, string>();
  for (const d of sf.getImportDeclarations()) {
    if (d.getModuleSpecifierValue() !== "lucide-react") continue;
    for (const n of d.getNamedImports()) {
      const icon = lucide[n.getName()];
      if (icon?.displayName) out.set((n.getAliasNode() ?? n.getNameNode()).getText(), kebab(icon.displayName));
    }
  }
  return out;
}

/** The nearest text of the design around an icon, for its admin label ("Icon · Custom Features"). */
function nearText(n: Node): string {
  let cur: Node | undefined = n;
  for (let depth = 0; cur && depth < 7; depth++, cur = cur.getParent()) {
    const call = cur.getDescendants().find((d) => Node.isCallExpression(d) && d.getExpression().getText() === "$t" && d.getArguments()[1] && Node.isStringLiteral(d.getArguments()[1]) && !/^["']([/#]|https?:)/.test(d.getArguments()[1].getText()));
    if (call && Node.isCallExpression(call)) return preview((call.getArguments()[1] as Node & { getLiteralValue(): string }).getLiteralValue(), 40);
    const lit = Node.isObjectLiteralExpression(cur)
      ? cur.getProperties().map((p) => (Node.isPropertyAssignment(p) ? p.getInitializer() : undefined)).find((i) => i && Node.isStringLiteral(i) && /[a-z]{3}/i.test(i.getLiteralValue()) && !/^([/#]|https?:)/.test(i.getLiteralValue()))
      : undefined;
    if (lit && Node.isStringLiteral(lit)) return preview(lit.getLiteralValue(), 40);
  }
  return "";
}

/** Coded icons inside a module data list: `{ icon: Puzzle, title: … }` -> { __icon: "puzzle" } in its static value. */
function injectIcons(node: Node | undefined, value: unknown, icons: Map<string, string>): unknown {
  const e = stripWrappers(node);
  if (!e) return value;
  if (Node.isArrayLiteralExpression(e) && Array.isArray(value)) {
    e.getElements().forEach((el, i) => {
      if (value[i] && typeof value[i] === "object") value[i] = injectIcons(el, value[i], icons);
    });
  } else if (Node.isObjectLiteralExpression(e) && value && typeof value === "object" && !Array.isArray(value)) {
    const o = value as Record<string, unknown>;
    for (const p of e.getProperties()) {
      if (!Node.isPropertyAssignment(p)) continue;
      const k = p.getName().replace(/^["']|["']$/g, "");
      const init = p.getInitializer();
      if (init && Node.isIdentifier(init) && icons.has(init.getText())) o[k] = { __icon: icons.get(init.getText()) };
      else if (o[k] && typeof o[k] === "object") o[k] = injectIcons(init, o[k], icons);
    }
  }
  return value;
}

/* ------------------------ field type for a single string ------------------------ */

function stringField(name: string, label: string, value: string, hint?: { attr?: string; key?: string }): Field {
  const attr = hint?.attr ?? "";
  const key = hint?.key ?? "";
  let type: Field["type"] = "text";
  if ((attr === "src" || attr === "poster" || IMAGE_KEYS.test(key) || IMAGE_EXT.test(value) || VIDEO_EXT.test(value)) && LOOKS_MEDIA.test(value)) type = "image";
  // An intentionally empty default (e.g. `logo: ""`) under an image-like key is still an image slot in the admin.
  else if (value === "" && (EMPTY_IMAGE_KEYS.test(key) || VIDEO_KEYS.test(key))) type = "image";
  else if ((attr === "href" || HREF_KEYS.test(key)) && LOOKS_URL.test(value)) type = "href";
  else if (value.length > 90 || value.includes("\n")) type = "textarea";
  const f: Field = { name, label, type, max: type === "textarea" ? 5000 : 1000 };
  if (type === "image" && (VIDEO_EXT.test(value) || VIDEO_KEYS.test(key))) {
    f.video = true;
    f.help = "Choose or upload a video (MP4, WebM).";
  }
  return f;
}

/* ------------------------ labels for $t() calls ------------------------ */

const TAG_LABELS: Record<string, string> = {
  p: "Paragraph", button: "Button text", a: "Link text", Link: "Link text", li: "List item", label: "Label", option: "Option",
  span: "Text", strong: "Bold text", b: "Bold text", em: "Italic text", i: "Italic text", small: "Small text", div: "Text",
  blockquote: "Quote", figcaption: "Caption", th: "Table heading", td: "Table cell", text: "Chart text", tspan: "Chart text", title: "Title",
};
const ATTR_LABELS: Record<string, string> = { src: "Image / media", href: "Link URL", alt: "Image alt text", placeholder: "Placeholder", title: "Title", poster: "Video poster" };

function labelFor(call: Node, value: string): { label: string; hint: { attr?: string; key?: string } } {
  // inside a JSX attribute?
  const attr = call.getFirstAncestor((a) => Node.isJsxAttribute(a) || Node.isJsxElement(a) || Node.isJsxSelfClosingElement(a));
  if (attr && Node.isJsxAttribute(attr)) {
    const name = attr.getNameNode().getText();
    const el = attr.getParent()?.getParent();
    const tag = el && (Node.isJsxOpeningElement(el) || Node.isJsxSelfClosingElement(el)) ? el.getTagNameNode().getText().replace(/^motion\./, "") : "";
    const base = ATTR_LABELS[name] ?? words(name);
    return { label: `${base}${tag && !/^(img|a|Image|Link)$/.test(tag) ? ` (${tag})` : ""}: ${preview(value, 50)}`, hint: { attr: name } };
  }
  // value of an object property inside the component
  const prop = call.getParent();
  if (prop && Node.isPropertyAssignment(prop)) {
    const key = prop.getNameNode().getText().replace(/^["']|["']$/g, "");
    return { label: `${words(key)}: ${preview(value)}`, hint: { key } };
  }
  // JSX child text
  const el = call.getFirstAncestor((a) => Node.isJsxElement(a));
  const tag = el && Node.isJsxElement(el) ? el.getOpeningElement().getTagNameNode().getText().replace(/^motion\./, "") : "";
  const h = /^(?:h|LH)([1-6])$/.exec(tag);
  const kind = h ? `Heading (H${h[1]})` : TAG_LABELS[tag] ?? (tag && /^[A-Z]/.test(tag) ? words(tag) : "Text");
  return { label: `${kind}: ${preview(value)}`, hint: {} };
}

/* ------------------------ headings split over several $t() calls ------------------------ */

const HEADING_TAG = /^(motion\.)?L?[hH][1-6]$/;
const headingOf = (call: Node) =>
  call.getFirstAncestor((a) => Node.isJsxElement(a) && (HEADING_TAG.test(a.getOpeningElement().getTagNameNode().getText()) || /\btext-h[1-6]\b/.test(a.getOpeningElement().getText())));

/** The colour of a coloured word (preview only in the admin). Dark navy/black text is not a colour. */
function accentOf(call: Node, heading: Node): "teal" | "gold" | undefined {
  for (let cur = call.getParent(); cur && cur !== heading; cur = cur.getParent()) {
    if (!Node.isJsxElement(cur)) continue;
    const open = cur.getOpeningElement().getText();
    if (/text-(amber|yellow)-|gold/i.test(open)) return "gold";
    if (/<(Hl|T)\b|text-transparent|text-(teal|emerald|blue|indigo|violet|purple|orange|green|cyan|sky)-/.test(open)) return "teal";
    const hex = /text-\[#([0-9a-f]{6})\]/i.exec(open)?.[1];
    if (!hex) continue;
    const [r, g, bl] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    if (Math.max(r, g, bl) > 90 && Math.max(r, g, bl) - Math.min(r, g, bl) > 60) return r > bl + 60 && g > bl + 30 ? "gold" : "teal";
  }
}

/** Marks the fields that are pieces of one heading, with where the line breaks and colours are. */
function markHeadings(sf: SourceFile, base: string, items: { pos: number; field: Field; call?: Node }[]) {
  const groups = new Map<Node, { field: Field; call: Node }[]>();
  const seen = new Set<string>();
  for (const { field, call } of [...items].sort((a, b) => a.pos - b.pos)) {
    if (seen.has(field.name)) continue;
    seen.add(field.name);
    const el = call && ["text", "textarea", "richinline"].includes(field.type) ? headingOf(call) : undefined;
    if (el && call) groups.set(el, [...(groups.get(el) ?? []), { field, call }]);
  }
  const source = sf.getFullText();
  for (const [el, parts] of groups) {
    if (parts.length < 2) continue;
    parts.forEach(({ field, call }, i) => {
      const next = parts[i + 1]?.call;
      const br = !!next && /<br\b|\bblock\b/.test(source.slice(call.getEnd(), next.getStart()));
      field.heading = { id: `${base}:${el.getStart()}`, br: br || undefined, accent: accentOf(call, el) };
    });
  }
}

/**
 * Sentences and taglines outside <h1>-<h6> that the website writes in several $t() pieces (a coloured
 * word, a second line): one box in the admin, like a heading. Listed by hand, because neighbouring texts
 * are often separate things (button pairs, a number and its label).
 * After a name: `*` a coloured piece, `/` the website starts a new line after it (when the code between
 * the two texts does not show that). `#` before the first name: label the box "Heading".
 */
const PHRASES: Record<string, string[][]> = {
  BigCommerceAllInOne: [["#t11/", "t12*"]],
  AnimationProcess: [["#t22/", "t23m*"]],
  AppDevShowcase: [["#t44", "highlight1*"], ["#t55", "highlight2*"]],
  BigCommerceBenefits: [["#t6", "accent*"]],
  BigCommerceGrowth: [["#t20", "accent*"]],
  BigCommerceImpact: [["#t32", "accent*"]],
  BigCommerceHero: [["#heading1/", "heading2"]],
  UiUxHero: [["#line1/", "line2*"]],
  CareerHero: [["#t11/", "t12*"]],
  CareerLife: [["#t2/", "t3*"]],
  EcommerceSeoHero: [["#t52/", "t53*"]],
  ShopifyMobileExperience: [["t4/", "t5"]],
  WooExpertise: [["#t4/", "t5*"]],
  WhyChooseUsFutureReady: [["#t7m/", "t9*"]],
  WhyChooseUsApproach: [["#t12/", "t13*"]],
  WooProposal: [["#t5/", "t6*"]],
  HireCorePhpNextStep: [["t8", "t9"]],
  HireCorePhpSignature: [["t7", "t8"]],
  LocalSeoDominate: [["#t29", "t30*"]],
  LocalSeoHero: [["t36/", "t37"], ["t39/", "t40"], ["t42/", "t43"], ["t45/", "t46/", "t47"]],
  AiSeoDifference: [["t13", "t14"]],
  AiSeoHero: [["t15", "t16"], ["t17", "t18", "t19"]],
  AiSeoNeverStops: [["t5", "t6"]],
  AiSeoProof: [["t15", "t16"]],
  AiSeoTeam: [["t2", "t3"]],
  AnimationImpactShowcase: [["t27", "t28"], ["t36", "t37"], ["#t31/", "t32*"]],
  AnimationOurWork: [["t6", "t7"]],
  AppDevHero: [["t1", "t2"], ["t4", "t5"]],
  BigCommerceContact: [["t29", "t30"], ["t35", "t36", "t37"]],
  CareerHowWeWork: [["t7", "t8"]],
  CoreExpertise: [["t23", "t24"], ["t26", "t27"]],
  CreativePartnershipSection: [["t23", "t24"], ["t33", "t34"]],
  CustomCrmStartJourney: [["t18", "amazing", "t19"]],
  CustomDevStartProject: [["t2", "t3"]],
  EcommerceSeoResults: [["t6", "t7"]],
  HireAspNetBuild: [["t27", "t28"]],
  HireAspNetExpertise: [["t9", "t10m"]],
  HireAspNetHero: [["t14", "t15", "t16"]],
  HireAspNetStories: [["t2", "t3", "t4"]],
  HireCakePhpEngagement: [["t20", "t21"], ["t22", "t23"]],
  HireCakePhpFinalStep: [["t6", "t7"], ["t8", "performance"], ["t9", "t10"]],
  HireCakePhpStartProject: [["t8", "t9"]],
  HireCorePhpHero: [["t1", "t2"], ["t9", "t10"]],
  HireCorePhpWhyChooseUs: [["t7", "t8"]],
  HireShopifyContact: [["t18", "t19", "t20"]],
  HireShopifyHero: [["t16", "t17"]],
  HireShopifySolutions: [["t1", "t2", "t3"], ["t7", "t8", "t9", "t10"], ["t11", "into", "t12"]],
  LocalSeoContact: [["t20", "t21"], ["t22", "t23"], ["t29/", "t30"]],
  LocalSeoJourney: [["t30", "every", "t31"]],
  LocalSeoOptimize: [["t6", "t7", "t8", "t9"]],
  LocalSeoResults: [["t23", "t24"], ["t12", "t13"]],
  LocationHero: [["t17", "t18"]],
  SeoEcosystem: [["t8/", "t9*/", "t10"]],
  SeoTransformation: [["t21", "t22"], ["t41", "t42"]],
  ShopifyExpertise: [["t3", "t4", "t5"], ["t11", "t12"], ["t13", "t14"]],
  SocialMediaMarketingCaseStudy: [["t5", "t6"]],
  TestimonialsAwards: [["t8", "t9", "t10"]],
  UiUxContactCTA: [["t16", "t17"]],
  WebHostingHero: [["t29", "t30"], ["t32", "t33"]],
  WhoWeAreMission: [["t4", "t5m"]],
  WhoWeAreValues: [["#t1/", "t2*"]],
  WhyChooseUsProposalForm: [["t26", "t33"], ["#t19/", "t20*"]],
  WooCommitment: [["t10", "t11", "t12"]],
  WooIntro: [["t3", "t4"]],
  WooSuccess: [["t25", "t26", "t27"]],
};

function markPhrases(sf: SourceFile, base: string, items: { pos: number; field: Field; node?: Node }[]) {
  const source = sf.getFullText();
  (PHRASES[base] ?? []).forEach((marked, g) => {
    const names = marked.map((n) => n.replace(/[#*/]/g, ""));
    // `node`: texts passed as attributes (heading="…", lines={[…]}) can be listed here too
    const parts = names.map((n) => items.find((i) => i.field.name === `${base}__${n}` && i.node));
    if (parts.some((p) => !p?.node || p.field.heading)) {
      console.warn(`PHRASES: ${base} ${names.join(", ")} no longer matches the code`);
      return;
    }
    // the element that holds all the pieces: the colour of a piece is looked up inside it
    const calls = parts.map((p) => p!.node!);
    const host = calls[0].getFirstAncestor((a) => Node.isJsxElement(a) && calls.every((c) => c.getStart() > a.getStart() && c.getEnd() < a.getEnd()));
    parts.forEach((p, i) => {
      const next = calls[i + 1];
      const br = !!next && (marked[i].endsWith("/") || /<br\b|\bblock\b/.test(source.slice(calls[i].getEnd(), next.getStart())));
      const accent = marked[i].includes("*") ? ("teal" as const) : host ? accentOf(calls[i], host) : undefined;
      const heading = { id: `${base}:p${g}`, br: br || undefined, accent, text: marked[0].startsWith("#") ? undefined : (true as const) };
      // a text can be written twice (also as a label for screen readers): mark every use
      for (const item of items) if (item.field.name === p!.field.name) item.field.heading = heading;
    });
  });
}

/** The same for lists: item fields that are two halves of one title or caption (`br`: on two lines). */
const LIST_PHRASES: Record<string, { names: string[]; br?: boolean }> = {
  CareerWhyLove__REASONS: { names: ["lead", "highlight"] },
  HireAspNetBuild__PROMISES: { names: ["a", "b"], br: true },
  HireAspNetHero__FEATURES: { names: ["a", "b"], br: true },
  HireCorePhpHero__perks: { names: ["a", "b"], br: true },
  HireShopifyHero__trust: { names: ["a", "b"], br: true },
  HireCakePhpStartProject__PROJECT_TYPES: { names: ["label1", "label2"], br: true },
  LocalSeoDominate__CHIPS: { names: ["line1", "line2"], br: true },
  GoogleAdsCaseStudy__SAMPLE_STORIES: { names: ["title1", "title2"], br: true },
  OurServicesList__services: { names: ["title", "highlight"] },
  SeoHero__RIGHT_FEATURES: { names: ["text1", "text2"], br: true },
  MagentoWhyUs__leftCards: { names: ["title", "sub"], br: true },
  MagentoWhyUs__rightCards: { names: ["title", "sub"], br: true },
  SocialMediaMarketingHero__pillars: { names: ["title", "subtitle"], br: true },
  LocalSeoHero__BENEFITS: { names: ["title", "sub"], br: true },
  HireCakePhpStartProject__MINI_FEATURES: { names: ["title", "sub"], br: true },
  HireCakePhpStartProject__PROCESS_STEPS: { names: ["title", "sub"], br: true },
  AppDevShowcase__STATS: { names: ["label", "sub"] },
};

function markListPhrases(fields: Field[]) {
  for (const list of fields) {
    const phrase = LIST_PHRASES[list.name];
    if (!phrase) continue;
    const parts = phrase.names.map((n) => list.fields?.find((f) => f.name === n));
    if (parts.some((p) => !p)) {
      console.warn(`LIST_PHRASES: ${list.name} ${phrase.names.join(", ")} no longer matches the code`);
      continue;
    }
    parts.forEach((p, i) => {
      const accent = /^(accent|highlight)$/.test(p!.name) ? ("teal" as const) : undefined;
      p!.heading = { id: list.name, br: (phrase.br && i < parts.length - 1) || undefined, accent, text: true };
    });
  }
}

/* ------------------------ schema for data lists ------------------------ */

function schemaFor(name: string, label: string, v: unknown, key?: string): Field | null {
  if (v && typeof v === "object" && "__icon" in v) return { name, label: label === "Icon" || /icon/i.test(label) ? "Icon" : `Icon (${label})`, type: "icon" };
  if (typeof v === "string") {
    const urlish = key && ((IMAGE_KEYS.test(key) && LOOKS_MEDIA.test(v)) || (v === "" && EMPTY_IMAGE_KEYS.test(key)) || (HREF_KEYS.test(key) && LOOKS_URL.test(v)));
    if (!isContentString(v, key) && !urlish) return null;
    if (key && HREF_KEYS.test(key) && !LOOKS_URL.test(v) && /^[MmLlHhVvCcSsQqTtAaZz]/.test(v.trim())) return null; // SVG path data
    const f = stringField(name, label, v, { key });
    if ((f.type === "text" || f.type === "textarea") && /<(span|b|strong|em|br)\b/i.test(v)) {
      Object.assign(f, { type: "richinline", max: 5000 });
      const accents = [...new Set([...v.matchAll(/<span class="([^"]+)">/g)].map((m) => m[1]))].slice(0, 4);
      if (accents.length) f.accents = accents;
    }
    return f;
  }
  if (typeof v === "number") return key && NUMERIC_CONTENT_KEYS.has(key) ? { name, label, type: "number" } : null;
  if (Array.isArray(v)) {
    const items = v.filter((x) => x !== null && x !== undefined);
    if (!items.length) return null;
    if (items.every((x) => typeof x === "string")) {
      return items.some((x) => isContentString(x as string, key)) ? { name, label, type: "textlist", maxItems: Math.max(30, items.length * 3) } : null;
    }
    if (items.every((x) => x && typeof x === "object" && !Array.isArray(x))) {
      const fields: Field[] = [];
      for (const item of items as Record<string, unknown>[]) {
        for (const [k, val] of Object.entries(item)) {
          const seen = fields.find((f) => f.name === k);
          if (seen?.type === "text" && typeof val === "string" && val.includes("\n")) Object.assign(seen, { type: "textarea", max: 5000 });
          if (seen || NON_CONTENT_KEYS.has(k) || STYLE_KEY.test(k)) continue;
          const f = schemaFor(k, words(k), val, k);
          if (f) fields.push(f);
        }
      }
      return fields.length ? { name, label, type: "list", fields, maxItems: Math.max(30, items.length * 3) } : null;
    }
    return null;
  }
  if (v && typeof v === "object") {
    const fields: Field[] = [];
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
      if (NON_CONTENT_KEYS.has(k) || STYLE_KEY.test(k)) continue;
      const f = schemaFor(k, words(k), val, k);
      if (f) fields.push(f);
    }
    return fields.length ? { name, label, type: "group", fields } : null;
  }
  return null;
}

/** Keep only the parts of a default value that the schema can edit. */
function pick(field: Field, v: unknown): unknown {
  switch (field.type) {
    case "list":
      return Array.isArray(v) ? v.map((item) => pickObject(field.fields ?? [], item)) : [];
    case "group":
      return pickObject(field.fields ?? [], v);
    case "textlist":
      return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
    case "icon":
      return v && typeof v === "object" && "__icon" in v ? { name: (v as { __icon: string }).__icon } : undefined;
    default:
      return v;
  }
}
function pickObject(fields: Field[], v: unknown) {
  const src = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const f of fields) if (src[f.name] !== undefined) out[f.name] = pick(f, src[f.name]);
  return out;
}

/* ------------------------ per file ------------------------ */

type FileInfo = { base: string; fields: Field[]; defaults: Record<string, unknown>; imports: string[] };

function resolveImport(from: string, spec: string): string | null {
  let target: string;
  if (spec.startsWith("@/")) target = path.join(FRONT, spec.slice(2));
  else if (spec.startsWith(".")) target = path.resolve(path.dirname(from), spec);
  else return null;
  for (const ext of [".tsx", ".ts", "/index.tsx", "/index.ts"]) if (existsSync(target + ext)) return path.normalize(target + ext);
  return null;
}

function analyse(sf: SourceFile): FileInfo {
  const file = sf.getFilePath();
  const base = path.basename(file).replace(/\.tsx?$/, "");
  const items: { pos: number; field: Field; def: unknown; call?: Node; node?: Node }[] = [];
  const icons = lucideNames(sf);
  const iconField = (n: Node, k: string, ident: Node | undefined) => {
    const name = ident && Node.isIdentifier(ident) ? icons.get(ident.getText()) : undefined;
    if (!name) return;
    const near = nearText(n);
    items.push({ pos: n.getStart(), field: { name: k, label: `Icon${near ? ` · ${near}` : `: ${name}`}`, type: "icon" }, def: { name } });
  };
  sf.forEachDescendant((n) => {
    // <CmsIcon k="File__i1" icon={Puzzle} … />
    if ((Node.isJsxSelfClosingElement(n) || Node.isJsxOpeningElement(n)) && n.getTagNameNode().getText() === "CmsIcon") {
      const attr = (name: string) => n.getAttributes().find((a) => Node.isJsxAttribute(a) && a.getNameNode().getText() === name);
      const k = attr("k");
      const ic = attr("icon");
      const kv = k && Node.isJsxAttribute(k) ? k.getInitializer() : undefined;
      const iv = ic && Node.isJsxAttribute(ic) ? ic.getInitializer() : undefined;
      if (kv && Node.isStringLiteral(kv) && iv && Node.isJsxExpression(iv)) iconField(n, kv.getLiteralValue(), iv.getExpression());
      return;
    }
    if (!Node.isCallExpression(n)) return;
    const callee = n.getExpression().getText();
    const [k, d] = n.getArguments();
    if (!k || !Node.isStringLiteral(k)) return;
    const key = k.getLiteralValue();
    // icon: cmsIcon("File__i2", Puzzle)
    if (callee === "cmsIcon") return iconField(n, key, d);
    if (callee === "$t") {
      const value = staticValue(d);
      if (typeof value !== "string") return;
      const { label, hint } = labelFor(n, value);
      const field = stringField(key, label, value, hint);
      // {rich($t(...))} in the frontend renders bold/italic/links -> formatting editor in the admin
      const parent = n.getParent();
      if (parent && Node.isCallExpression(parent) && parent.getExpression().getText() === "rich") {
        Object.assign(field, { type: "richinline", max: 5000 });
        // coloured words (<span class="text-[#0d9488]">…) -> accent buttons in the editor
        const accents = [...new Set([...value.matchAll(/<span class="([^"]+)">/g)].map((m) => m[1]).filter((c) => /(^|\s)(text-|bg-|from-|italic|underline|font-)/.test(c)))].slice(0, 4);
        if (accents.length) field.accents = accents;
      }
      // only visible text of an element, not an attribute (alt, placeholder…)
      items.push({ pos: n.getStart(), field, def: value, call: hint.attr ? undefined : n, node: n });
    } else if (callee === "useCmsData" && d && Node.isIdentifier(d)) {
      const decl = sf.getVariableDeclaration(d.getText());
      const value = injectIcons(decl?.getInitializer(), staticValue(stripWrappers(decl?.getInitializer())), icons);
      const local = key.split("__").pop() ?? key;
      const f = schemaFor(key, words(local), value, local);
      if (!f) return;
      items.push({ pos: n.getStart(), field: f, def: pick(f, value) });
    }
  });
  markHeadings(sf, base, items);
  markPhrases(sf, base, items);
  // one field per key (a key can appear in several components of the same file)
  const seen = new Set<string>();
  const fields: Field[] = [];
  const defaults: Record<string, unknown> = {};
  for (const it of items.sort((a, b) => a.pos - b.pos)) {
    if (seen.has(it.field.name)) continue;
    seen.add(it.field.name);
    fields.push(it.field);
    defaults[it.field.name] = it.def;
  }
  const imports = sf
    .getImportDeclarations()
    .map((d) => resolveImport(file, d.getModuleSpecifierValue()))
    .filter((p): p is string => !!p && p.startsWith(path.normalize(COMPONENTS)) && !p.includes(`${path.sep}layout${path.sep}`));
  markListPhrases(fields);
  return { base, fields, defaults, imports };
}

/* ------------------------ main ------------------------ */

const project = new Project({ compilerOptions: { jsx: ts.JsxEmit.Preserve }, skipAddingFilesFromTsConfig: true });
const infos = new Map<string, FileInfo>();
const sources = new Map<string, SourceFile>();
for (const f of walk(COMPONENTS)) {
  const sf = project.addSourceFileAtPath(f);
  infos.set(path.normalize(f), analyse(sf));
  sources.set(path.normalize(f), sf);
}
const byBase = new Map([...infos.entries()].map(([p, i]) => [i.base, p]));

const components = new Set((pages as { sections: { component: string }[] }[]).flatMap((p) => p.sections.map((s) => s.component)));
const out: Record<string, { fields: Field[]; defaults: Record<string, unknown> }> = {};
let totalFields = 0;
for (const comp of [...components].sort()) {
  const root = byBase.get(comp);
  if (!root) continue;
  // BFS over imported component files
  const order: string[] = [];
  const queue = [root];
  while (queue.length) {
    const p = queue.shift()!;
    if (order.includes(p)) continue;
    order.push(p);
    for (const i of infos.get(p)?.imports ?? []) if (infos.has(i)) queue.push(i);
  }
  const known = new Map<string, LayoutInfo>();
  for (const p of order) {
    const info = infos.get(p)!;
    for (const f of info.fields) {
      if (!known.has(f.name)) known.set(f.name, { type: f.type, label: f.type === "icon" ? f.label : listLabel(f.label), value: info.defaults[f.name], headingId: f.heading?.id });
    }
  }
  const { layout, used } = sectionLayout({ root, sources, resolve: resolveImport, info: known });
  const groups: Field[] = [];
  const defaults: Record<string, unknown> = {};
  for (const p of order) {
    const info = infos.get(p)!;
    // a shared file offers many pieces: keep only the fields of those this section really renders
    const fields = p !== root && layout ? info.fields.filter((f) => used.has(f.name)) : info.fields;
    if (!fields.length) continue;
    groups.push({ name: `g__${info.base}`, label: groups.length === 0 ? words(info.base) : `${words(info.base)} (inner part)`, type: "group", flat: true, fields });
    for (const f of fields) {
      if (info.defaults[f.name] !== undefined) defaults[f.name] = info.defaults[f.name];
    }
    totalFields += fields.length;
  }
  if (groups.length) {
    if (layout) groups[0].layout = layout;
    out[comp] = { fields: groups, defaults };
  }
}
// Sections whose player also embeds YouTube / Vimeo links (see frontend/lib/video.ts)
const EMBED_VIDEO = new Set(["ClientStories"]);
const markEmbeds = (fields: Field[]) => fields.forEach((f) => {
  if (f.video) f.help = "Paste a YouTube or Vimeo link, or choose / upload a video (MP4, WebM).";
  if (f.fields) markEmbeds(f.fields);
});
for (const comp of EMBED_VIDEO) if (out[comp]) markEmbeds(out[comp].fields);

writeFileSync(OUT, JSON.stringify(out));
console.log(`Wrote editable fields for ${Object.keys(out).length} section components (${totalFields} fields) -> ${path.relative(process.cwd(), OUT)}`);
