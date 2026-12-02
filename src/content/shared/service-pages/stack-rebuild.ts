// Taalonafhankelijke data van /services/stack-rebuild: knopdoelen en de geometrie van de
// hero-illustratie (Figma 41:997, viewBox 520×420). De labels staan in de copy per taal.

import type { SubPageShared } from "../../service-pages/types";
import { AUDIT_HREF, CALL_HREF } from "./links";

export const stackRebuildShared = {
  heroPrimaryHref: AUDIT_HREF,
  heroSecondaryHref: CALL_HREF,
  afterHref: "/services/performance-layer",
  ctaPrimaryHref: AUDIT_HREF,
  ctaSecondaryHref: CALL_HREF,
} satisfies SubPageShared;

/** Eén rommelig codeblok links: bestandsnaam, positie en breedte; `loose` = gestippeld (los hangend). */
export type StackRebuildMessyBlock = { token: string; x: number; y: number; width: number; loose: boolean };

export type StackRebuildCleanBlockId = "theme" | "checkout" | "tracking";

/** Eén schoon blok rechts; `highlight` = gouden rand (Checkout). */
export type StackRebuildCleanBlock = { id: StackRebuildCleanBlockId; y: number; highlight: boolean };

export const stackRebuildIllustrationShared: {
  messy: StackRebuildMessyBlock[];
  clean: StackRebuildCleanBlock[];
} = {
  // Figma 42:927–42:941: blokken van 28px hoog, om en om ingesprongen.
  messy: [
    { token: "theme.liquid", x: 30, y: 76, width: 190, loose: false },
    { token: "app", x: 44, y: 110, width: 150, loose: true },
    { token: "script", x: 30, y: 144, width: 130, loose: false },
    { token: "app", x: 44, y: 178, width: 170, loose: false },
    { token: "pixel", x: 30, y: 212, width: 120, loose: true },
    { token: "widget", x: 44, y: 246, width: 160, loose: false },
    { token: "app", x: 30, y: 280, width: 140, loose: true },
    { token: "script", x: 44, y: 314, width: 180, loose: false },
  ],
  // Figma 42:944, 42:948, 42:952: 170×72 op x=330.
  clean: [
    { id: "theme", y: 92, highlight: false },
    { id: "checkout", y: 184, highlight: true },
    { id: "tracking", y: 276, highlight: false },
  ],
};
