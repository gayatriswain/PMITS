/**
 * The Portfolio hero's 3D wall shows the projects marked "Featured" in Admin -> Portfolio.
 * Projects that already have a hand-drawn screen in the design keep it (matched by slug); any other
 * project is shown with its featured image. The wall needs a minimum number of cards to look full,
 * so a short list is repeated.
 */
export type HeroProject = { slug: string; name: string; image?: string; accent?: string };

/** project slug -> drawn screen id in PortfolioHero (2D) and PortfolioStage3D (3D) */
export const DRAWN_SCREENS: Record<string, { screen: string; slide: string }> = {
  "genuine-verification-services": { screen: "gvs", slide: "gvs" },
  "diasporaheart-social-platform": { screen: "diasporaheart", slide: "diaspora" },
  "lifestrong-custom-crm": { screen: "lifestrong", slide: "lifestrong" },
  "praxis-tracker-saas": { screen: "praxis", slide: "praxis" },
  "medidocx-patient-portal": { screen: "medidocx", slide: "medidocx" },
  "vertex-analytics-suite": { screen: "analytics", slide: "dashboard" },
  "velore-mobility-app": { screen: "velore", slide: "velore" },
};

/**
 * Cards to show: projects with something to draw. A short list is repeated as a whole until there
 * are at least `min` cards (7 projects -> 14 cards), so the same project never sits next to itself.
 */
export function wallProjects(projects: HeroProject[] | undefined, min: number): HeroProject[] {
  const usable = (projects ?? []).filter((p) => DRAWN_SCREENS[p.slug] || p.image);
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
