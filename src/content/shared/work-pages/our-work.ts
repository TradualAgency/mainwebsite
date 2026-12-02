// Taalonafhankelijke data van /our-work (overzicht, Figma 75:804) en /our-work/[id] (case, Figma
// 75:1281): knopdoelen, welke case uitgelicht is, de volgorde van het bewijspaneel en de drie
// diensten van "How every case runs". De cases zelf (namen, cijfers, beelden) komen uit Sanity;
// hier staan alleen slugs, nooit cijfers.

import type { ServiceId } from "../../types";
import type { CtaShared, HeroShared } from "../../service-pages/types";
import { AUDIT_HREF, CALL_HREF } from "../service-pages/links";

export const OUR_WORK_HREF = "/our-work";

/** Anker van de caselijst op /our-work; de knop "Read the cases" in het bewijspaneel wijst hierheen. */
export const CASES_ANCHOR = "#cases";

/** Uitgelichte case (Figma 75:867): Sanity-slug. */
export const FEATURED_CASE_SLUG = "ciaobella-fashion";

/**
 * Rijen van het bewijspaneel in de hero (Figma 75:818), in deze volgorde. Het cijfer per rij komt
 * uit Sanity; een case zonder cijfer valt weg en telt niet mee in "{n} cases".
 */
export const PROOF_CASE_SLUGS = ["ciaobella-fashion", "plumelle"] as const;

export type ProofCaseSlug = (typeof PROOF_CASE_SLUGS)[number];

/**
 * Dienstkaarten van "How every case runs" (Figma 75:953), in deze volgorde. Naam, one-liner, pad
 * en stapnummer (funnelStep) komen uit het register (getServiceSummary).
 */
export const ROUTE_SERVICES = [
  "revenue-leak-audit",
  "stack-rebuild",
  "performance-layer",
] as const satisfies readonly ServiceId[];

export type RouteServiceId = (typeof ROUTE_SERVICES)[number];

export const ourWorkShared = {
  hero: { primaryHref: AUDIT_HREF, secondaryHref: CALL_HREF },
  /** Knop op de kaart "Your store next" (Figma 75:893). */
  nextHref: AUDIT_HREF,
  cta: { primaryHref: AUDIT_HREF, secondaryHref: CALL_HREF },
} satisfies { hero: HeroShared; nextHref: string; cta: CtaShared };

export const casePageShared = {
  /** Kaart "All work" naast de andere cases. */
  allWorkHref: OUR_WORK_HREF,
  /** Slot-CTA (Figma 75:1281): audit plus "View all work". */
  cta: { primaryHref: AUDIT_HREF, secondaryHref: OUR_WORK_HREF },
} satisfies { allWorkHref: string; cta: CtaShared };
