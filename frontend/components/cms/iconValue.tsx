"use client";

import { forwardRef, type ComponentType, type SVGProps } from "react";
import { Icon, type IconNode, type LucideProps } from "lucide-react";

/**
 * An icon chosen in the CMS: the Lucide icon's name and its drawing (`node`), saved by the admin's
 * icon picker. The website draws it straight from that data - nothing extra to download, and it
 * renders on the server like the coded icons. Instead of a Lucide icon the admin can upload a picture
 * (`src`: SVG / PNG). Without a valid value the coded icon is used.
 */
export type IconValue = { name?: string; node?: unknown; src?: string };

const TAGS = new Set(["path", "circle", "rect", "line", "polyline", "polygon", "ellipse", "g"]);
const ATTRS = new Set(["d", "cx", "cy", "r", "rx", "ry", "x", "y", "x1", "y1", "x2", "y2", "width", "height", "points", "fill", "stroke", "transform", "opacity", "stroke-width"]);

/** The drawing, only if it is made of plain SVG shapes (no scripts, links or event handlers). */
export function iconNode(v: unknown): IconNode | null {
  const node = (v as IconValue | null)?.node;
  if (!Array.isArray(node) || !node.length || node.length > 60) return null;
  for (const el of node) {
    if (!Array.isArray(el) || el.length < 2 || !TAGS.has(el[0]) || !el[1] || typeof el[1] !== "object") return null;
    for (const [k, val] of Object.entries(el[1] as Record<string, unknown>)) {
      if (k === "key") continue;
      if (!ATTRS.has(k) || !(typeof val === "string" || typeof val === "number") || String(val).length > 4000) return null;
    }
  }
  // React needs a key per shape (Lucide's own data carries one)
  return (node as [string, Record<string, string | number>][]).map(([tag, attrs], i) => [tag, { ...attrs, key: `${tag}-${i}` }]) as IconNode;
}

const cache = new Map<string, ComponentType<LucideProps>>();

/** An uploaded picture behaving like an icon: same size classes, keeps its own colours. */
function uploadedIcon(src: string): ComponentType<LucideProps> {
  let C = cache.get(src);
  if (!C) {
    const Comp = ({ className, style, size }: LucideProps) => (
      // eslint-disable-next-line @next/next/no-img-element -- icon-sized, often SVG
      <img src={src} alt="" aria-hidden width={size} height={size} className={`object-contain ${className ?? ""}`} style={style} />
    );
    Comp.displayName = "CmsIcon(upload)";
    C = Comp as ComponentType<LucideProps>;
    cache.set(src, C);
  }
  return C;
}

/** A component (like a Lucide icon) drawing the chosen icon; stable per icon so React keeps the DOM. */
export function iconFromValue(v: unknown): ComponentType<LucideProps> | null {
  const src = (v as IconValue | null)?.src;
  if (typeof src === "string" && /^(\/|https?:\/\/)\S+$/.test(src)) return uploadedIcon(src);
  const node = iconNode(v);
  if (!node) return null;
  const name = String((v as IconValue).name ?? "");
  const id = name + JSON.stringify(node);
  let C = cache.get(id);
  if (!C) {
    const Comp = forwardRef<SVGSVGElement, LucideProps>((props, ref) => (
      <Icon ref={ref} iconNode={node} {...(props as SVGProps<SVGSVGElement>)} {...{ "data-icon-name": name || undefined }} />
    ));
    Comp.displayName = `CmsIcon(${name || "custom"})`;
    C = Comp as ComponentType<LucideProps>;
    cache.set(id, C);
  }
  return C;
}

/** Is this value a React component (a coded icon), not data? */
export const isComponent = (v: unknown): boolean =>
  typeof v === "function" || (!!v && typeof v === "object" && "$$typeof" in (v as object) && !("props" in (v as object)));
