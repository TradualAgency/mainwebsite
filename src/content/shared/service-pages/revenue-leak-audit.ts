// Taalonafhankelijke data van /services/revenue-leak-audit: knopdoelen en de geometrie van de
// hero-illustratie (Figma 41:773, viewBox 520×420). De labels staan in de copy per taal.

import type { SubPageShared } from "../../service-pages/types";
import { AUDIT_BOOKING_HREF, CALL_HREF, SERVICES_HREF } from "./links";

export const revenueLeakAuditShared = {
  heroPrimaryHref: AUDIT_BOOKING_HREF,
  heroSecondaryHref: CALL_HREF,
  afterHref: SERVICES_HREF,
  ctaPrimaryHref: AUDIT_BOOKING_HREF,
  ctaSecondaryHref: CALL_HREF,
} satisfies SubPageShared;

export type LeakLayerId = "door" | "engine" | "leak" | "efficiency" | "future";

/**
 * Eén laagbalk (340×48): linkerrand `x`, bovenrand `y` en de vulling van het spoortje (van 130px)
 * zoals getekend in Figma. Dat is een diagram, geen meetwaarde. `highlight` = goud (Het Lek).
 */
export type LeakLayerBar = { id: LeakLayerId; x: number; y: number; level: number; highlight: boolean };

// Figma 42:900, 42:904, 42:908, 42:912, 42:916: trapsgewijs 22px ingesprongen, 70px uit elkaar.
export const revenueLeakAuditIllustrationShared: { layers: LeakLayerBar[] } = {
  layers: [
    { id: "door", x: 40, y: 46, level: 78, highlight: false },
    { id: "engine", x: 62, y: 116, level: 49, highlight: false },
    { id: "leak", x: 84, y: 186, level: 101, highlight: true },
    { id: "efficiency", x: 106, y: 256, level: 23, highlight: false },
    { id: "future", x: 128, y: 326, level: 10, highlight: false },
  ],
};
