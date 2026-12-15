/**
 * One flowing text made of several website pieces: how it is cut up, followed through edits and put back.
 * A piece may itself hold coloured words (<span class="…">) or a line break only phones use; those are
 * kept as separate segments so their colour survives editing.
 */
export type Segment = { part: number; start: number; end: number; open: string; close: string };
export type Joined = { text: string; segments: Segment[] };

const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e: string) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " })[e] ?? _);

function cut(value: string) {
  const out: { text: string; open: string; close: string }[] = [];
  let open = "";
  let close = "";
  let before = "";
  for (const token of value.split(/(<span\b[^>]*>|<\/span>|<br\b[^>]*>)/i)) {
    if (/^<span\b/i.test(token)) [open, close] = [token, "</span>"];
    else if (/^<\/span>/i.test(token)) [open, close] = ["", ""];
    else if (/^<br\b/i.test(token)) before += token;
    else if (token) {
      out.push({ text: decode(token), open: before + open, close });
      before = "";
    }
  }
  return out.length ? out : [{ text: "", open: "", close: "" }];
}

/** `breaks[i]`: piece i ends its line on the website. */
export function join(values: string[], breaks: boolean[]): Joined {
  let text = "";
  const segments: Segment[] = [];
  values.forEach((value, part) => {
    if (part) text += breaks[part - 1] ? "\n" : " ";
    const pieces = cut(value.trimEnd());
    for (const p of pieces) {
      segments.push({ part, start: text.length, end: text.length + p.text.length, open: p.open, close: p.close });
      text += p.text;
    }
  });
  return { text, segments };
}

/** The same segments after the text was edited; `caret` is where the cursor ended up. */
export function edit(old: Joined, text: string, caret: number): Joined {
  const max = Math.min(old.text.length, text.length);
  let suffix = 0;
  while (suffix < Math.min(max, text.length - caret) && old.text[old.text.length - 1 - suffix] === text[text.length - 1 - suffix]) suffix++;
  let prefix = 0;
  while (prefix < max - suffix && old.text[prefix] === text[prefix]) prefix++;
  const oldEnd = old.text.length - suffix;
  const newEnd = text.length - suffix;
  const delta = newEnd - oldEnd;
  const segments: Segment[] = [];
  old.segments.forEach((s, i) => {
    const previous = old.segments[i - 1];
    // segments that touch stay touching; typing between them continues the left one
    const start = previous && previous.end === s.start ? segments[i - 1].end : s.start <= prefix ? s.start : s.start >= oldEnd ? s.start + delta : newEnd;
    const end = s.end < prefix ? s.end : s.end >= oldEnd ? s.end + delta : newEnd;
    segments.push({ ...s, start, end: Math.max(start, end) });
  });
  return { text, segments };
}

/** Back to one value per piece. `defaults` show which pieces end with a space that must survive. */
export function split({ text, segments }: Joined, count: number, defaults: string[]): string[] {
  return Array.from({ length: count }, (_, part) => {
    const value = segments
      .filter((s) => s.part === part)
      .map((s) => {
        const piece = text.slice(s.start, s.end).replace(/\n/g, " ");
        return piece ? s.open + piece + s.close : "";
      })
      .join("");
    return /\s$/.test(defaults[part] ?? "") && value.trim() ? `${value.trimEnd()} ` : value;
  });
}
