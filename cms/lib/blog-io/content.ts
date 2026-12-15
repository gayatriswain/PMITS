import "server-only";
import { sanitizeRichText } from "@/lib/sanitize";

/* Pure helpers: turn the body of an article from any source into the HTML the blog page styles. */

export const decodeEntities = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

export const plainText = (html: string) => decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();

export const slugify = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 190);

export const validSlug = (s: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 200;
export const normTitle = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** "/Some/Old-Post/" -> "/some/old-post"; null when it is not a plain path. */
export function cleanPath(p: string): string | null {
  const x = `/${p.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0].replace(/^\/+|\/+$/g, "").toLowerCase()}`;
  return /^\/[a-z0-9][a-z0-9\-/]{0,298}$/.test(x) ? x : null;
}

const BLOCK = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "blockquote", "pre", "figure", "figcaption", "p", "dl", "dt", "dd"]);
const WRAPPER = new Set(["div", "section", "article", "header", "footer", "aside", "main", "nav"]);

/** WordPress stores paragraphs as plain lines and adds the <p> tags when it shows the page. This does the same. */
export function autop(html: string): string {
  const out: string[] = [];
  let buf = "";
  let depth = 0;
  const flush = () => {
    const text = buf.trim();
    buf = "";
    if (!text) return;
    for (const chunk of text.split(/\n\s*\n/)) {
      const c = chunk.trim();
      if (!c || (!plainText(c) && !/<img\b/i.test(c))) continue;
      out.push(`<p>${c.replace(/\n/g, "<br />")}</p>`);
    }
  };
  for (const tok of html.split(/(<\/?[a-zA-Z][^>]*>)/)) {
    const tag = tok.match(/^<(\/?)([a-zA-Z][a-zA-Z0-9]*)/);
    if (!tag) {
      if (depth > 0) out.push(tok);
      else buf += tok;
      continue;
    }
    const name = tag[2].toLowerCase();
    const closing = tag[1] === "/";
    if (WRAPPER.has(name)) {
      if (depth === 0) flush();
      continue; // the wrapper itself is dropped, its content stays
    }
    if (name === "hr") {
      if (depth === 0) flush();
      out.push("<hr />");
      continue;
    }
    if (BLOCK.has(name)) {
      if (!closing) {
        if (depth === 0) flush();
        depth++;
      } else depth = Math.max(0, depth - 1);
      out.push(tok);
      if (closing && depth === 0) out.push("\n");
      continue;
    }
    if (depth > 0) out.push(tok);
    else buf += tok;
  }
  flush();
  return out.join("");
}

export type CleanCtx = {
  /** A picture/PDF address: the new address, null when it could not be fetched (the image is dropped), undefined to leave it alone. */
  mapAsset: (url: string) => string | null | undefined;
  /** An address of the old site that is not a file: the new address (or the same one). */
  mapLink: (url: string) => string;
  dropped: string[];
};

/** Keeps only the attributes the blog layout needs (classes and styles of the old theme are meaningless here). */
function cleanTags(html: string, ctx: CleanCtx): string {
  return html.replace(/<([a-zA-Z][a-zA-Z0-9]*)((?:\s[^<>]*?)?)\s*(\/?)>/g, (_m, rawName: string, attrs: string) => {
    const name = rawName.toLowerCase();
    const a: Record<string, string> = {};
    for (const m of attrs.matchAll(/([a-zA-Z_:][-\w:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) a[m[1].toLowerCase()] = m[2] ?? m[3] ?? "";
    const attr = (k: string, v: string | undefined) => (v ? ` ${k}="${v.replace(/"/g, "&quot;")}"` : "");
    if (name === "img") {
      const src = a.src ? decodeEntities(a.src) : "";
      const mapped = ctx.mapAsset(src);
      if (mapped === null) {
        ctx.dropped.push(src);
        return "";
      }
      const url = mapped ?? src;
      if (!url) return "";
      const size = (v?: string) => (v && /^\d{1,4}$/.test(v) ? v : "");
      return `<img${attr("src", url)}${attr("alt", decodeEntities(a.alt ?? ""))}${attr("width", size(a.width))}${attr("height", size(a.height))} />`;
    }
    if (name === "a") {
      if (!a.href) return "<a>";
      const href = decodeEntities(a.href.trim());
      const asset = ctx.mapAsset(href);
      const to = asset === null ? href : asset ?? ctx.mapLink(href);
      return `<a${attr("href", to)}${attr("title", a.title)}${a.target === "_blank" ? ' target="_blank"' : ""}>`;
    }
    if (name === "td" || name === "th") return `<${name}${attr("colspan", /^\d+$/.test(a.colspan ?? "") ? a.colspan : "")}${attr("rowspan", /^\d+$/.test(a.rowspan ?? "") ? a.rowspan : "")}>`;
    if (name === "br") return "<br />";
    return `<${name}>`;
  });
}

export function cleanContent(raw: string, ctx: CleanCtx): string {
  let s = raw.replace(/\r\n?/g, "\n");
  s = s.replace(/<!--[\s\S]*?-->/g, ""); // Gutenberg block markers
  s = s.replace(/\[\/?caption[^\]]*\]/gi, "");
  s = s.replace(/<section\b[^>]*banner[^>]*>[\s\S]*?<\/section>/gi, ""); // "Get a free consultation" banners made for the old theme
  s = s.replace(/<style\b[\s\S]*?<\/style>/gi, "").replace(/<script\b[\s\S]*?<\/script>/gi, "");
  s = s.replace(/<(\/?)h1\b/gi, "<$1h2").replace(/<(\/?)h[56]\b/gi, "<$1h4"); // the page title is the h1; the blog styles h2-h4
  s = cleanTags(s, ctx);
  s = autop(s);
  s = sanitizeRichText(s);
  s = s.replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "").replace(/<li>\s*<\/li>/gi, "");
  return s.replace(/\n{3,}/g, "\n\n").trim();
}
