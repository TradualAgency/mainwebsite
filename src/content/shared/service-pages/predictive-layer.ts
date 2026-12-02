// Taalonafhankelijke data van /services/predictive-layer: knopdoelen en de geometrie van de
// hero-illustratie (Figma 70:1261, viewBox 520×420). De labels staan in de copy per taal.

import type { SubPageShared } from "../../service-pages/types";
import { AUDIT_HREF, CALL_HREF, SERVICES_HREF } from "./links";

// Hero: "Book an intro call" + "View the route"; slot-CTA: "Book an intro call" + "Start with an audit".
export const predictiveLayerShared = {
  heroPrimaryHref: CALL_HREF,
  heroSecondaryHref: SERVICES_HREF,
  afterHref: "/services/agentic-readiness",
  ctaPrimaryHref: CALL_HREF,
  ctaSecondaryHref: AUDIT_HREF,
} satisfies SubPageShared;

export type PredictiveNodeId = "repurchase" | "churn" | "demand";

/** Eén knooppunt bovenin (56×56 op y=8); `highlight` = gouden rand en vulling (Repurchase). */
export type PredictiveNode = { id: PredictiveNodeId; x: number; highlight: boolean };

export const predictiveLayerIllustrationShared: { nodes: PredictiveNode[] } = {
  // Figma 71:1123, 71:1132, 71:1139.
  nodes: [
    { id: "repurchase", x: 0, highlight: true },
    { id: "churn", x: 187, highlight: false },
    { id: "demand", x: 374, highlight: false },
  ],
};
