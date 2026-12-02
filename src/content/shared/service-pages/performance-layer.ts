// Taalonafhankelijke data van /services/performance-layer: knopdoelen en de geometrie van de
// hero-illustratie (Figma 41:1201, viewBox 520×420). De labels staan in de copy per taal.

import type { SubPageShared } from "../../service-pages/types";
import { AUDIT_HREF, CALL_HREF, SERVICES_HREF } from "./links";

export const performanceLayerShared = {
  heroPrimaryHref: CALL_HREF,
  heroSecondaryHref: SERVICES_HREF,
  afterHref: "/services/agentic-readiness",
  ctaPrimaryHref: CALL_HREF,
  ctaSecondaryHref: AUDIT_HREF,
} satisfies SubPageShared;

export type PerformanceLayerNodeId = "measure" | "prioritize" | "build" | "test" | "report";

/**
 * Eén knoop op de lus: linkerbovenhoek van het 56×56-vak, aan welke kant het label staat
 * (boven, rechts of links van de knoop) en `highlight` = goud (Report).
 */
export type PerformanceLayerNode = {
  id: PerformanceLayerNodeId;
  x: number;
  y: number;
  side: "top" | "right" | "left";
  highlight: boolean;
};

export const performanceLayerIllustrationShared: { nodes: PerformanceLayerNode[] } = {
  // Figma 43:901–43:917: vijf knopen op een cirkel met middelpunt (250, 212) en straal 118,
  // om de 72° vanaf de bovenkant, met de klok mee.
  nodes: [
    { id: "measure", x: 222, y: 66, side: "top", highlight: false },
    { id: "prioritize", x: 334, y: 148, side: "right", highlight: false },
    { id: "build", x: 291, y: 279, side: "right", highlight: false },
    { id: "test", x: 153, y: 279, side: "left", highlight: false },
    { id: "report", x: 110, y: 148, side: "left", highlight: true },
  ],
};
