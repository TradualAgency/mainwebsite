// Taalonafhankelijke data van /industries (overzicht, Figma "Industries — desktop" 45:733, mobiel
// 45:1030): knopdoelen, de vier dienstkolommen van de "Same route"-tabel en welke cellen in de
// matrix-illustratie van de hero "heet" zijn. Sectornamen, iconen, paden en welke diensten bij een
// sector horen komen uit het register (getIndustries / industryMeta.relatedServices).

import type { IndustryId, ServiceId } from "../../types";
import type { CtaShared, HeroShared } from "../../service-pages/types";
import { AUDIT_HREF, SERVICES_HREF } from "../service-pages/links";

export const industriesOverviewShared = {
  hero: { primaryHref: AUDIT_HREF, secondaryHref: SERVICES_HREF },
  cta: { primaryHref: AUDIT_HREF, secondaryHref: SERVICES_HREF },
} satisfies { hero: HeroShared; cta: CtaShared };

/**
 * Kolommen van de "Same route"-tabel (Figma 45:872), in deze volgorde. Bewust een vaste lijst van
 * vier: de Predictive Layer kwam na dit ontwerp en staat (besluit eigenaar) niet in de tabel. Of
 * een sector een vinkje krijgt, volgt uit industryMeta.relatedServices; de mobiele routeregel
 * ("Audit → Rebuild → …") toont dezelfde diensten in dezelfde volgorde.
 */
export const ROUTE_TABLE_SERVICES = [
  "revenue-leak-audit",
  "stack-rebuild",
  "performance-layer",
  "agentic-readiness",
] as const satisfies readonly ServiceId[];

export type RouteTableServiceId = (typeof ROUTE_TABLE_SERVICES)[number];

/**
 * Hete cellen in de matrix van de hero (Figma 45:764 / 45:1054): per laag, in de volgorde van de
 * vijf lagen (The Door, The Engine, The Leak, Efficiency, The Future), de sectoren waar die laag
 * het vaakst lekt. Overgenomen uit Figma.
 */
export const industriesMatrixHot: [IndustryId[], IndustryId[], IndustryId[], IndustryId[], IndustryId[]] = [
  ["retail-homegoods"],
  ["auto-parts", "b2b-wholesale", "retail-homegoods"],
  ["b2b-wholesale", "food-beverage"],
  ["food-beverage"],
  ["auto-parts"],
];
