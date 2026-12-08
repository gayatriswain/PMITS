import { cmsImage } from "./images";

/**
 * Turns the "Content" field of a portfolio project into the sections of the case-study layout:
 *   - every H2 starts a numbered section (an H4 just above it is the small label: "01 / Overview")
 *   - pictures that follow each other sit side by side (1 = wide, 2 = a pair, 3 = phone screens);
 *     an italic line under a picture is its caption
 * Anything else (text, lists, quotes, your own HTML) is shown where it is written.
 * The number cards, outcomes table and testimonial have their own fields in the admin.
 */
export type ContentImage = { src: string; unoptimized: boolean; alt: string; caption: string };
export type ContentBlock = { kind: "html"; html: string } | { kind: "images"; items: ContentImage[] };
export type ContentSection = { label: string; title: string; blocks: ContentBlock[] };

const VOID = new Set(["img", "br", "hr", "source", "col"]);

/** The top-level elements of (sanitized, well-formed) HTML. */
function topLevel(html: string): { tag: string; html: string; inner: string }[] {
  const out: { tag: string; html: string; inner: string }[] = [];
  const re = /<(\/?)([a-z][a-z0-9]*)\b(?:"[^"]*"|'[^']*'|[^'">])*?(\/?)>/gi;
  let depth = 0;
  let start = 0;
  let openEnd = 0;
  let last = 0;
  let m: RegExpExecArray | null;
  const loose = (to: number) => {
    const text = html.slice(last, to).trim();
    if (text) out.push({ tag: "p", html: `<p>${text}</p>`, inner: text });
  };
  while ((m = re.exec(html))) {
    const closing = m[1] === "/";
    const tag = m[2].toLowerCase();
    const self = m[3] === "/" || VOID.has(tag);
    if (depth === 0 && !closing) {
      loose(m.index);
      start = m.index;
      openEnd = re.lastIndex;
      if (self) {
        out.push({ tag, html: m[0], inner: "" });
        last = re.lastIndex;
        continue;
      }
    }
    if (self) continue;
    depth += closing ? -1 : 1;
    if (depth <= 0 && closing) {
      depth = 0;
      out.push({ tag, html: html.slice(start, re.lastIndex), inner: html.slice(openEnd, m.index) });
      last = re.lastIndex;
    }
  }
  loose(html.length);
  return out;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " };
const plain = (html = "") =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, e: string) => ENTITIES[e])
    .trim();

const attr = (tag: string, name: string) => plain(new RegExp(`\\s${name}="([^"]*)"`, "i").exec(tag)?.[1]);

/** The <img> of a block that holds only a picture. */
const imageTag = (block: { tag: string; html: string; inner: string }) => {
  if (block.tag === "img") return block.html;
  if (block.tag !== "p") return null;
  const only = block.inner.trim();
  return /^<img\b[^>]*>$/i.test(only) ? only : null;
};

export function parsePortfolioContent(html: string): ContentSection[] {
  const sections: ContentSection[] = [];
  let section: ContentSection = { label: "", title: "", blocks: [] };
  let label = "";
  const push = () => {
    if (section.title || section.blocks.length) sections.push(section);
  };

  const blocks = topLevel(html);
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];

    if (block.tag === "h4" && blocks[i + 1]?.tag === "h2") {
      label = plain(block.inner);
      continue;
    }
    if (block.tag === "h2") {
      push();
      section = { label, title: block.inner, blocks: [] };
      label = "";
      continue;
    }

    const tag = imageTag(block);
    if (tag) {
      const image = cmsImage(attr(tag, "src"));
      if (!image) continue;
      const item: ContentImage = { ...image, alt: attr(tag, "alt"), caption: "" };
      const caption = blocks[i + 1]?.tag === "p" ? /^<em>([\s\S]*)<\/em>$/.exec(blocks[i + 1].inner.trim()) : null;
      if (caption) {
        item.caption = plain(caption[1]);
        i++;
      }
      const previous = section.blocks.at(-1);
      if (previous?.kind === "images" && previous.items.length < 3) previous.items.push(item);
      else section.blocks.push({ kind: "images", items: [item] });
      continue;
    }

    const previous = section.blocks.at(-1);
    if (previous?.kind === "html") previous.html += block.html;
    else section.blocks.push({ kind: "html", html: block.html });
  }
  push();
  return sections;
}
