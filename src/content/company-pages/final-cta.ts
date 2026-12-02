// Slot-CTA van de company pages: About, Insights en de artikelpagina eindigen met exact dezelfde
// band (Figma "Band · Final CTA", 98:960). Render met <CtaBand content={getCompanyFinalCta(locale)} />
// uit src/components/v3/cta-band.tsx. Importeer rechtstreeks: niet via src/content/index.ts.
//
// Waar de data vandaan komt:
// - tekst: src/content/{en,nl}/company-pages/final-cta.ts;
// - hrefs: src/content/shared/company-pages/final-cta.ts.

import type { Locale } from "@/i18n/routing";
import type { CtaContent } from "../service-pages/types";
import { mergeCta } from "../service-pages/merge";
import { companyFinalCtaCopy as en } from "../en/company-pages/final-cta";
import { companyFinalCtaCopy as nl } from "../nl/company-pages/final-cta";
import { companyFinalCtaShared } from "../shared/company-pages/final-cta";

const copy = { en, nl } as const;

export function getCompanyFinalCta(locale: Locale): CtaContent {
  const c = copy[locale] ?? copy.en;
  return mergeCta(c, companyFinalCtaShared, `company-pages/${locale}: final-cta`);
}
