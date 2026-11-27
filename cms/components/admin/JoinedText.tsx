"use client";

import { Fragment, useState } from "react";
import type { JoinPart } from "./section-layouts";

/**
 * One box for a heading that the website builds from several pieces (different colour or line).
 * Each line of the box is one piece; the preview underneath shows how they appear on the website.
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
  const asText = (list: string[]) => list.map((s) => s.trimEnd()).join("\n");
  const toParts = (text: string) => {
    const lines = text.split("\n");
    return parts.map((_, i) => {
      const line = i === parts.length - 1 ? lines.slice(i).join(" ") : (lines[i] ?? "");
      return /\s$/.test(defaults[i] ?? "") && line.trim() ? `${line.trimEnd()} ` : line;
    });
  };
  const [draft, setDraft] = useState(() => asText(values));
  // keep what is being typed, unless the values changed from outside (undo / reset)
  const text = toParts(draft).every((s, i) => s === values[i]) ? draft : asText(values);
  const colourNote = (["teal", "gold"] as const)
    .map((colour) => {
      const at = parts.flatMap((p, i) => (p.accent === colour ? [i + 1] : []));
      if (!at.length) return "";
      return at.length > 1 ? ` Lines ${at.join(" and ")} show in ${colour}.` : ` Line ${at[0]} shows in ${colour}.`;
    })
    .join("");

  return (
    <div>
      <textarea
        aria-label={label}
        rows={parts.length}
        maxLength={1000}
        value={text}
        onChange={(e) => {
          setDraft(e.target.value);
          onChange(toParts(e.target.value));
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && text.split("\n").length >= parts.length) e.preventDefault();
        }}
        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-6 text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition hover:border-slate-300 focus:border-teal focus:ring-4 focus:ring-teal/10"
      />
      <p className="mt-1.5 text-[11px] text-slate-400">
        Keep {parts.length} lines.{colourNote ? `${colourNote} On the website:` : ""}
      </p>
      {/* a preview only where colours make the box look different from the website */}
      {colourNote && (
        <p className="mt-1 rounded-lg bg-slate-50 px-3 py-2 text-sm font-bold leading-snug text-navy">
          {parts.map((p, i) => (
            <Fragment key={p.name}>
              <span className={p.accent === "gold" ? "text-[#b58e3a]" : p.accent === "teal" ? "text-teal" : ""}>{values[i].trim()}</span>
              {p.br ? <br /> : " "}
            </Fragment>
          ))}
        </p>
      )}
    </div>
  );
}
