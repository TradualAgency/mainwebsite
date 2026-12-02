// Slot-CTA van de company pages (About, Insights en de artikelpagina), letterlijk uit Figma
// "Band · Final CTA" (98:960). Eén keer vastgelegd zodat die pagina's exact dezelfde band tonen.
// Hrefs staan in src/content/shared/company-pages/final-cta.ts; samenvoegen via
// getCompanyFinalCta (src/content/company-pages/final-cta.ts).

import type { CtaCopy } from "../../service-pages/types";

export const companyFinalCtaCopy = {
  title: "Do you know where your revenue leaks?",
  intro: "In a few weeks you'll know. With amounts attached, per layer, and a roadmap ordered by impact.",
  primaryCta: "Request a Revenue Leak Audit",
  secondaryCta: "Book an intro call",
} satisfies CtaCopy;
