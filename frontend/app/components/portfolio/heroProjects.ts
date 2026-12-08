/**
 * The Portfolio hero's 3D wall shows project cards (image, name, category) from Admin -> Portfolio:
 * the ones marked "Featured", or every published project when none is marked. The wall needs a
 * minimum number of cards to look full, so a short list is repeated.
 */
export type HeroProject = { slug: string; name: string; category?: string; image?: string; accent?: string };

/**
 * Cards to show: projects with something to draw. A short list is repeated as a whole until there
 * are at least `min` cards (7 projects -> 14 cards), so the same project never sits next to itself.
 */
export function wallProjects(projects: HeroProject[] | undefined, min: number): HeroProject[] {
  const usable = (projects ?? []).filter((p) => p.image);
  if (!usable.length) return [];
  const rounds = Math.max(1, Math.ceil(min / usable.length));
  return Array.from({ length: rounds }, () => usable).flat();
}

/** "#0d7f6c" -> "rgba(13,127,108,0.18)" (card glow / reflection tint) */
export function tintOf(hex: string | undefined, alpha = 0.18) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex ?? "");
  if (!m) return `rgba(13,148,136,${alpha})`;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}
