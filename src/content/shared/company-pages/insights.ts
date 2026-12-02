// Taalonafhankelijke data van /insights (overzicht, Figma 101:845) en /insights/[slug] (artikel,
// Figma 111:1338): knopdoelen. Posts, titels, datums, auteurs en beelden komen uit Sanity.

export const INSIGHTS_HREF = "/insights";

export const insightsShared = {
  /** Cel "Request a topic" als laatste cel van "All articles" (Figma 101:1074): "Send a message". */
  requestTopicHref: "/contact",
  /**
   * Standaard CTA-kaart naast het artikel (Figma 111:1505) als de post geen eigen serviceCta heeft.
   * Zelfde doel als de vorige standaard (InsightDetail.serviceCta → /revenue-leak).
   */
  articleCtaHref: "/revenue-leak",
} satisfies { requestTopicHref: string; articleCtaHref: string };
