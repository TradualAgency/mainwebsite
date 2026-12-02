// Taalonafhankelijke data van /services: knopdoelen per band en de geometrie van de
// route-illustratie in de hero (Figma 39:1088, 520×420; mobiel 40:742, 326×340, hier met een
// vijfde trede voor de Predictive Layer). De labels
// staan in de copy per taal; paden van de dienstpagina's komen uit het register.

import type { ServiceId } from "../../types";
import type { CtaShared, HeroShared } from "../../service-pages/types";
import type { OverviewIllustrationNodeId } from "../../service-pages/overview";
import { AUDIT_BOOKING_HREF, AUDIT_HREF, CALL_HREF } from "./links";

/** Scanband op de Agentic Readiness-pagina (die geeft de band id="scan"). */
export const AGENTIC_SCAN_HREF = "/services/agentic-readiness#scan";

/**
 * Knoppen van een dienstkaart. Zonder primaryHref wijst de eerste knop ("View service") naar het
 * pad van de dienst uit het register. secondaryHref hoort bij secondaryCta in de copy.
 */
export type OverviewCardShared = { primaryHref?: string; secondaryHref?: string };

/** Doel van een rij in "Where to start": de dienst, of een vaste href die het pad vervangt. */
export type OverviewRowShared = { service: ServiceId; href?: string };

export const servicesOverviewShared = {
  hero: { primaryHref: AUDIT_HREF, secondaryHref: CALL_HREF },
  cards: {
    "revenue-leak-audit": { secondaryHref: AUDIT_BOOKING_HREF },
    "stack-rebuild": {},
    "performance-layer": {},
    "predictive-layer": {},
    "agentic-readiness": { primaryHref: AGENTIC_SCAN_HREF },
  },
  // Zelfde volgorde als whereToStart.rows in de copy.
  rows: [
    { service: "revenue-leak-audit" },
    { service: "stack-rebuild" },
    { service: "performance-layer" },
    { service: "agentic-readiness", href: AGENTIC_SCAN_HREF },
    { service: "agentic-readiness", href: AGENTIC_SCAN_HREF },
  ],
  cta: { primaryHref: AUDIT_HREF, secondaryHref: CALL_HREF },
} satisfies {
  hero: HeroShared;
  cards: Record<ServiceId, OverviewCardShared>;
  rows: [OverviewRowShared, OverviewRowShared, OverviewRowShared, OverviewRowShared, OverviewRowShared];
  cta: CtaShared;
};

/** Eén knooppunt van de trap: linkerbovenhoek van het vak en of het de gouden eindstap is. */
export type OverviewIllustrationNode = { id: OverviewIllustrationNodeId; x: number; y: number; highlight: boolean };

export const servicesOverviewIllustrationShared: {
  desktop: OverviewIllustrationNode[];
  mobile: OverviewIllustrationNode[];
} = {
  // Vakken van 72×72 zoals in Figma (39:1100–39:1115), maar met vijf treden: elke trede 104 naar
  // rechts en 66 omhoog (Figma: vier treden van 120 × 84, ongeveer dezelfde helling). Bovenste vak
  // blijft op y=48, zodat label en halo binnen het vak vallen.
  desktop: [
    { id: "audit", x: 16, y: 312, highlight: false },
    { id: "rebuild", x: 120, y: 246, highlight: false },
    { id: "performance", x: 224, y: 180, highlight: false },
    { id: "predictive", x: 328, y: 114, highlight: false },
    { id: "agentic", x: 432, y: 48, highlight: true },
  ],
  // Vakken van 52×52 zoals in Figma (40:750–40:764), vijf treden van 93 naar rechts en 67 omhoog
  // in een iets groter vak (440×355, zie route-illustration.tsx).
  mobile: [
    { id: "audit", x: 14, y: 296, highlight: false },
    { id: "rebuild", x: 107, y: 229, highlight: false },
    { id: "performance", x: 200, y: 162, highlight: false },
    { id: "predictive", x: 293, y: 95, highlight: false },
    { id: "agentic", x: 386, y: 28, highlight: true },
  ],
};
