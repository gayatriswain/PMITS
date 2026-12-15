"use client";

import { createElement, forwardRef, type ComponentType } from "react";
import type { LucideIcon, LucideProps } from "lucide-react";
import { useCmsSaved } from "./SectionContent";
import { iconFromValue } from "./iconValue";

/**
 * A coded icon that can be swapped in the CMS (Admin -> page -> section -> "Icon").
 *   <CmsIcon k="File__i3" icon={Puzzle} className="h-5 w-5" />
 * Renders the coded icon until another icon is picked for `k` in the admin.
 * With children (hand-drawn artwork) those are shown instead, until an icon is picked or uploaded.
 */
export function CmsIcon({ k, icon, children, ...props }: LucideProps & { k: string; icon: ComponentType<LucideProps> }) {
  const chosen = iconFromValue(useCmsSaved(k));
  if (!chosen && children) return <>{children}</>;
  return createElement(chosen ?? icon, { ...props, "data-cms-icon": k } as LucideProps);
}

/**
 * A list item's hand-drawn artwork: shown until an icon is picked or uploaded for that item in the admin.
 *   { Icon: Trophy, Art: TrophyArt, title: … }   <ArtIcon icon={r.Icon} art={<r.Art />} className="h-5 w-5" />
 * `Icon` is the admin field (a Lucide name close to the art); className/color only style the picked icon.
 */
export function ArtIcon({ icon: Chosen, art, ...props }: LucideProps & { icon: ComponentType<LucideProps>; art: React.ReactNode }) {
  return Chosen.displayName?.startsWith("CmsIcon(") ? <Chosen {...props} /> : <>{art}</>;
}

const refs = new Map<string, LucideIcon>();

/**
 * Same, for icons passed around as components (`icon: Puzzle` in a list, `Icon={Puzzle}`):
 *   icon: cmsIcon("File__i4", Puzzle)
 * Returns a stable icon component (same type as a Lucide icon) that reads the CMS when it renders.
 */
export function cmsIcon(k: string, icon: ComponentType<LucideProps>): LucideIcon {
  const id = `${k}|${(icon as { displayName?: string }).displayName ?? ""}`;
  let C = refs.get(id);
  if (!C) {
    C = forwardRef<SVGSVGElement, LucideProps>(function CmsIconRef(props, ref) {
      return createElement(CmsIcon, { ...props, ref, k, icon } as LucideProps & { k: string; icon: ComponentType<LucideProps> });
    }) as LucideIcon;
    refs.set(id, C);
  }
  return C;
}
