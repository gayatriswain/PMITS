/**
 * Lays HTML out for reading in the code view: every block (paragraph, heading, list, table…) on its own line,
 * nested blocks indented. Only whitespace *between* blocks changes - text inside a paragraph and <pre> blocks
 * are kept exactly as they are, so the page looks the same.
 */
const BLOCK = /^(p|h[1-6]|ul|ol|li|dl|dt|dd|blockquote|table|caption|thead|tbody|tfoot|tr|th|td|div|section|article|header|footer|figure|figcaption|hr)$/i;

export function prettyHtml(html: string): string {
  const parts = (html || "").split(/(<!--[\s\S]*?-->|<pre[\s\S]*?<\/pre>|<[^>]+>)/i).filter((p) => p !== "");
  let out = "";
  let depth = 0;
  let inline = false; // the current block already holds text / inline tags
  let justOpened = false; // a block was opened and nothing came after it yet
  const pad = () => "\n" + "  ".repeat(depth);

  for (const part of parts) {
    const isTag = part.startsWith("<") && !part.startsWith("<!--");
    const m = isTag ? part.match(/^<\s*(\/)?\s*([a-z0-9]+)/i) : null;
    if (part.startsWith("<!--") || /^<pre[\s>]/i.test(part)) {
      out += pad() + part;
      inline = false;
      justOpened = false;
    } else if (m && BLOCK.test(m[2])) {
      const name = m[2].toLowerCase();
      if (m[1]) {
        depth = Math.max(0, depth - 1);
        out += inline || justOpened ? part : pad() + part;
        inline = false;
        justOpened = false;
      } else if (name === "hr" || /\/\s*>$/.test(part)) {
        out += pad() + part;
        inline = false;
        justOpened = false;
      } else {
        out += pad() + part;
        depth++;
        inline = false;
        justOpened = true;
      }
    } else if (inline || justOpened) {
      out += part;
      inline = true;
      justOpened = false;
    } else if (part.trim()) {
      // text or an inline tag sitting directly between blocks
      out += pad() + (isTag ? part : part.trim());
      inline = true;
    }
  }
  return out.replace(/^\n/, "");
}
