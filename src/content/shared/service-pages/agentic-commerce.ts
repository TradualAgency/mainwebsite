// Taalonafhankelijke data van /services/agentic-readiness/agentic-commerce: knopdoelen. Het pad
// van de bovenliggende dienst komt uit het dienstenregister, zodat er maar één bron is.

import { pillarMeta, serviceMeta } from "../services";
import { CALL_HREF } from "./links";

/** Agentic Readiness, de dienst waar deze pijler onder valt. */
const PARENT_HREF = serviceMeta[pillarMeta["agentic-commerce"].parent].slug;

export const agenticCommerceShared = {
  heroPrimaryHref: CALL_HREF,
  heroSecondaryHref: PARENT_HREF,
  ctaPrimaryHref: CALL_HREF,
  ctaSecondaryHref: PARENT_HREF,
} as const;
