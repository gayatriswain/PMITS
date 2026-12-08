import "server-only";
import sanitizeHtml from "sanitize-html";

/** Allow-list for rich text from the editor. Scripts, event handlers and javascript: URLs are stripped. */
export function sanitizeRichText(html: string | undefined | null): string {
  if (!html) return "";
  return sanitizeHtml(html, {
    allowedTags: [
      "h2", "h3", "h4", "p", "br", "hr", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li", "blockquote",
      "code", "pre", "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "span",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      "*": ["class"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: attribs.target === "_blank" ? { ...attribs, rel: "noopener noreferrer" } : attribs,
      }),
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
    },
  });
}

/**
 * The Portfolio "Content" field: the admin may paste their own HTML, so layout tags, tables, inline
 * styles and video embeds are kept too. Scripts, event handlers and javascript: URLs are still removed.
 */
export function sanitizeContentHtml(html: string | undefined | null): string {
  if (!html) return "";
  return sanitizeHtml(html, {
    allowedTags: [
      "h1", "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "strong", "b", "em", "i", "u", "s", "small", "sup", "sub", "mark",
      "a", "ul", "ol", "li", "dl", "dt", "dd", "blockquote", "code", "pre", "span", "div", "section", "article", "header", "footer",
      "img", "figure", "figcaption", "video", "source", "iframe",
      "table", "caption", "colgroup", "col", "thead", "tbody", "tfoot", "tr", "th", "td",
    ],
    allowedAttributes: {
      "*": ["class", "style", "id"],
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      video: ["src", "poster", "controls", "autoplay", "muted", "loop", "playsinline", "preload", "width", "height"],
      source: ["src", "type"],
      iframe: ["src", "title", "width", "height", "allow", "allowfullscreen", "frameborder", "loading"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedIframeHostnames: ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com", "player.vimeo.com", "www.google.com"],
    exclusiveFilter: (frame) => frame.tag === "iframe" && !frame.attribs.src, // an embed from any other site
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: attribs.target === "_blank" ? { ...attribs, rel: "noopener noreferrer" } : attribs,
      }),
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
    },
  });
}

/**
 * Paragraph-level formatting for website section text (InlineRichText in the admin): bold, italic,
 * underline, strike, links and line breaks only. Anything else is dropped (its text is kept).
 */
export function sanitizeInlineRichText(html: string | undefined | null): string {
  if (!html) return "";
  return sanitizeHtml(
    String(html)
      .replace(/<\/p>\s*<p[^>]*>/gi, "<br><br>")
      .replace(/<\/?p[^>]*>/gi, ""),
    {
      allowedTags: ["strong", "b", "em", "i", "u", "s", "a", "br", "span", "mark", "small", "sup", "sub"],
      // class: the design's styling of words in a heading (accent colour, line breaks per screen size)
      allowedAttributes: {
        a: ["href", "target", "rel"],
        ...Object.fromEntries(["strong", "b", "em", "i", "u", "s", "br", "span", "mark", "small", "sup", "sub"].map((t) => [t, ["class"]])),
      },
      // Tailwind class names only (the website renders nothing else)
      allowedClasses: { "*": [/^[\w\-:/.[\]%#(),]+$/] },
      allowedSchemes: ["http", "https", "mailto", "tel"],
      allowProtocolRelative: false,
      transformTags: {
        a: (tagName, attribs) => {
          const out: Record<string, string> = { href: attribs.href ?? "" };
          if (attribs.target === "_blank") Object.assign(out, { target: "_blank", rel: "noopener noreferrer" });
          return { tagName, attribs: out };
        },
      },
    },
  ).trim();
}

export function readingTimeMinutes(html: string) {
  const words = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
