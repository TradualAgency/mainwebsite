// Taalonafhankelijke data van /insights (overzicht, Figma 101:845) en /insights/[slug] (artikel,
// Figma 111:1338): knopdoelen. Posts, titels, datums, auteurs en beelden komen uit Sanity.

import { AUDIT_HREF } from "../service-pages/links";

export const INSIGHTS_HREF = "/insights";

export const insightsShared = {
  /** Cel "Request a topic" als laatste cel van "All articles" (Figma 101:1074): "Send a message". */
  requestTopicHref: "/contact",
  /**
   * Standaard CTA-kaart naast het artikel (Figma 111:1505, "Revenue Leak Audit" / "Request audit")
   * als de post geen eigen serviceCta heeft: naar de auditpagina, net als de header-knop.
   */
  articleCtaHref: AUDIT_HREF,
} satisfies { requestTopicHref: string; articleCtaHref: string };
