// Taalonafhankelijke data van de slot-CTA op de company pages (Figma 98:960): de knopdoelen.

import type { CtaShared } from "../../service-pages/types";
import { AUDIT_HREF, CALL_HREF } from "../service-pages/links";

export const companyFinalCtaShared = {
  primaryHref: AUDIT_HREF,
  secondaryHref: CALL_HREF,
} satisfies CtaShared;
