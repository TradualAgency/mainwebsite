// Taalonafhankelijke data van /contact (Figma "Contact — desktop" 105:1009): knopdoelen en het
// e-mailadres. Het adres komt uit site.email.general, nooit hardcoded.

import type { CtaShared } from "../../service-pages/types";
import { site } from "../../site";
import { CALL_HREF, SERVICES_HREF } from "../service-pages/links";

export const CONTACT_EMAIL = site.email.general;
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export const contactShared = {
  /** "Book an intro call" in de boekingsbanner van de hero (105:1179). */
  bookingHref: CALL_HREF,
  /** Slot-CTA "Next step" (105:1123): mailen is primair, de diensten secundair. */
  cta: { primaryHref: CONTACT_MAILTO, secondaryHref: SERVICES_HREF },
} satisfies { bookingHref: string; cta: CtaShared };
