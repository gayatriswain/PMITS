"use client";

import { Fragment, useState } from "react";
import { edit, join, split } from "./joined-text";
import type { JoinPart } from "./section-layouts";

const COLOUR = { teal: "text-teal", gold: "text-[#b58e3a]" };

/**
 * One box for a heading or sentence that the website builds from several pieces (a coloured word, a
 * second line). It reads as one text, the way the website shows it; each word stays in its piece, so
 * colours are kept. The preview underneath shows which words are coloured.
 */
export function JoinedText({
  label,
  parts,
  values,
  defaults,
  onChange,
}: {
  label: string;
  parts: JoinPart[];
  values: string[];
  /** The website's original pieces: some end with a space that must survive editing. */
  defaults: string[];
  onChange: (next: string[]) => void;
}) {
  const breaks = parts.map((p) => !!p.br);
  const [state, setState] = useState(() => ({ ...join(values, breaks), sent: values }));
  // keep what is being typed, unless the values changed from outside (undo / reset / save)
  const doc = state.sent.length === values.length && state.sent.every((s, i) => s === values[i]) ? state : join(values, breaks);
  const colourOf = (segment: { part: number; open: string }) =>
    parts[segment.part]?.accent ?? (/\b(text-(?!transparent)\[?#|text-teal|text-transparent|bg-clip-text)/.test(segment.open) ? "teal" : undefined);
  const coloured = doc.segments.some(colourOf);

  return (
    <div>
      <textarea
        aria-label={label}
        rows={breaks.slice(0, -1).filter(Boolean).length + 1}
        maxLength={1000}
        value={doc.text}
        onChange={(e) => {
          const next = edit(doc, e.target.value, e.target.selectionStart);
          const sent = split(next, parts.length, defaults);
          setState({ ...next, sent });
          onChange(sent);
        }}
        onKeyDown={(e) => {
          // the website decides the line breaks
          if (e.key === "Enter") e.preventDefault();
        }}
        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-6 text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition [field-sizing:content] hover:border-slate-300 focus:border-teal focus:ring-4 focus:ring-teal/10"
      />
      {/* a preview only where colours make the box look different from the website */}
      {coloured && (
        <>
          <p className="mt-1.5 text-[11px] text-slate-400">Coloured words on the website:</p>
          <p className="mt-1 rounded-lg bg-slate-50 px-3 py-2 text-sm font-bold leading-snug text-navy">
            {doc.segments.map((s, i) => {
              const colour = colourOf(s);
              const next = doc.segments[i + 1];
              return (
                <Fragment key={i}>
                  <span className={colour ? COLOUR[colour] : ""}>{doc.text.slice(s.start, s.end)}</span>
                  {next && doc.text.slice(s.end, next.start).includes("\n") ? <br /> : next ? doc.text.slice(s.end, next.start) : null}
                </Fragment>
              );
            })}
          </p>
        </>
      )}
    </div>
  );
}
