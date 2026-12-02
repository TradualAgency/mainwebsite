// Taalonafhankelijke data van /services/agentic-readiness: knopdoelen, de linkjes naar de twee
// pijlerpagina's, de code-tokens van de schema.org-kaart en de geometrie van de hero-illustratie
// (Figma 41:1379, viewBox 520×420). Alle zichtbare tekst die vertaald wordt staat in de copy per taal.

import type { SubPageShared, TwoCellShared } from "../../service-pages/types";
import { CALL_HREF, SERVICES_HREF } from "./links";

// De scanband heeft id="scan"; andere pagina's linken naar /services/agentic-readiness#scan.
export const AGENTIC_READINESS_SCAN_ID = "scan";

// De aanvraagknop ín de scanband wijst naar /book-a-call, net als de scanknop op de vorige versie
// van deze pagina: de scan heeft (nog) geen eigen aanvraagpagina. De primaire knoppen in hero en
// slot-CTA scrollen naar de scanband.
const SCAN_REQUEST_HREF = CALL_HREF;
const SCAN_ANCHOR_HREF = `#${AGENTIC_READINESS_SCAN_ID}`;

export const agenticReadinessShared = {
  heroPrimaryHref: SCAN_ANCHOR_HREF,
  heroSecondaryHref: CALL_HREF,
  afterHref: SERVICES_HREF,
  ctaPrimaryHref: SCAN_ANCHOR_HREF,
  ctaSecondaryHref: CALL_HREF,
} satisfies SubPageShared;

/** "Two sides": elke cel linkt door naar zijn pijlerpagina. */
export const agenticReadinessTwoCellShared = {
  leftHref: "/services/agentic-readiness/agentic-commerce",
  rightHref: "/services/agentic-readiness/ai-agents",
} satisfies TwoCellShared;

export const agenticReadinessScanShared = { ctaHref: SCAN_REQUEST_HREF };

/** AI-assistenten als tekstchips (geen logo's): in de illustratie en in de gouden regel van de kaart. */
export const AGENTIC_READINESS_BUYERS = ["ChatGPT", "Gemini", "Copilot", "Perplexity"] as const;

/** Waarden in de kaart die uit de copy komen (voorbeeldproduct en merk worden vertaald). */
export type AgenticReadinessSampleKey = "productName" | "brand";

/**
 * Regels van de schema.org Product-kaart (Figma 41:1394). Sleutels en technische waarden zijn
 * code en blijven letterlijk; `sample` verwijst naar een vertaalde voorbeeldwaarde in de copy.
 */
export const agenticReadinessCardFields: (
  | { key: string; value: string }
  | { key: string; sample: AgenticReadinessSampleKey }
)[] = [
  { key: "@type", value: "Product" },
  { key: "name", sample: "productName" },
  { key: "gtin13", value: "87·········" },
  { key: "brand", sample: "brand" },
  { key: "offers.availability", value: "InStock" },
  { key: "offers.priceCurrency", value: "EUR" },
];

export type AgenticReadinessAgentId = "customerService" | "inbox" | "productData" | "sales";

/** Volgorde van de agent-chips rechts in de illustratie (42:989 … 42:1007). */
export const AGENTIC_READINESS_AGENT_IDS: AgenticReadinessAgentId[] = [
  "customerService",
  "inbox",
  "productData",
  "sales",
];

/** Middenlijn (y) van de vier chiprijen in de illustratie (Figma: chips op 102/162/222/282, 36 hoog). */
export const AGENTIC_READINESS_ROWS = [120, 180, 240, 300] as const;
