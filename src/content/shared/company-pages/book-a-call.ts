// Taalonafhankelijke data van /book-a-call (Figma "Book a call — desktop" 108:1109): de knopdoelen
// van de band "Prefer another way?" (108:1223) en de bron voor boekingen vanaf de auditpagina.

import type { CtaShared } from "../../service-pages/types";
import { site } from "../../site";

export const CONTACT_HREF = "/contact";

/**
 * Bron in de notificatiemail bij /book-a-call?for=audit (AUDIT_BOOKING_HREF). Zonder ?for=audit
 * valt de widget terug op zijn standaardbron "book-a-call".
 */
export const AUDIT_BOOKING_SOURCE = "revenue-leak-audit-site";

export const bookACallShared = {
  /** "Go to the contact form" (primair) en "Email us directly" (secundair, mailto). */
  fallback: { primaryHref: CONTACT_HREF, secondaryHref: `mailto:${site.email.general}` },
} satisfies { fallback: CtaShared };
