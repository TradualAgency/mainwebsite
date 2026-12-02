// Vaste labels van de casepagina /our-work/[id] (Figma "Case — desktop" 75:1281). De case zelf
// (klant, diensten, platform, cijfers, voor/na-rijen, quote) komt uit Sanity, niet deze laag.
// Importeer rechtstreeks: niet via src/content/index.ts. Clientcomponenten importeren hier alleen
// types uit (`import type`), nooit waarden.
//
// Kop en intro van de slot-CTA en de titel van de kaart "All work" zijn dezelfde als op /our-work en
// komen uit src/content/{en,nl}/work-pages/overview.ts; de rest uit .../work-pages/case.ts. Hrefs
// staan in src/content/shared/work-pages/our-work.ts.

import type { Locale } from "@/i18n/routing";
import type { CtaContent, PageLink } from "../service-pages/types";
import { mergeCta, requiredLink } from "../service-pages/merge";
import { casePageCopy as en } from "../en/work-pages/case";
import { casePageCopy as nl } from "../nl/work-pages/case";
import { ourWorkPageCopy as enOverview } from "../en/work-pages/overview";
import { ourWorkPageCopy as nlOverview } from "../nl/work-pages/overview";
import { casePageShared } from "../shared/work-pages/our-work";

const copy = { en, nl } as const;
const overview = { en: enOverview, nl: nlOverview } as const;

/** Hero: mono-label "{labelPrefix} · {klant}" en de labels van de metaregels. */
export type CaseHeroLabels = {
  labelPrefix: string;
  meta: { client: string; services: string; platform: string; live: string };
};

/** Resultaatband onder de hero: alleen het label. De regel ernaast is per case (resultsNote in Sanity). */
export type CaseResultsLabels = { label: string };

/** Voor/na-tabel (Figma 80:884): sectielabel, kop en kolomkoppen. */
export type CaseBeforeAfterLabels = {
  label: string;
  title: string;
  columns: { metric: string; before: string; after: string; change: string; meaning: string };
};

export type CaseQuoteLabels = { label: string };

/** Knop op de showcasevideo; zelfde woorden als de video op de homepage (src/content/{en,nl}/home.ts). */
export type CaseShowcaseLabels = { playLabel: string; pauseLabel: string };

/** "Other cases": kop, linklabel per casekaart en de kaart terug naar het overzicht. */
export type CaseOtherCasesLabels = {
  label: string;
  title: string;
  linkLabel: string;
  allWork: { eyebrow: string; title: string; link: PageLink };
};

export type CasePageCopy = {
  hero: CaseHeroLabels;
  results: CaseResultsLabels;
  showcase: CaseShowcaseLabels;
  beforeAfter: CaseBeforeAfterLabels;
  quote: CaseQuoteLabels;
  otherCases: CaseOtherCasesLabels;
  cta: CtaContent;
};

export function getCasePageCopy(locale: Locale): CasePageCopy {
  const c = copy[locale] ?? copy.en;
  const o = overview[locale] ?? overview.en;
  const s = casePageShared;
  const where = `our-work/case/${locale}`;

  return {
    hero: c.hero,
    results: c.results,
    showcase: c.showcase,
    beforeAfter: c.beforeAfter,
    quote: c.quote,
    otherCases: {
      label: c.otherCases.label,
      title: c.otherCases.title,
      linkLabel: c.otherCases.linkLabel,
      allWork: {
        eyebrow: c.otherCases.allWork.eyebrow,
        title: o.hero.title,
        link: requiredLink(c.otherCases.allWork.link, s.allWorkHref, `${where}: otherCases.allWork.link`),
      },
    },
    cta: mergeCta(
      {
        title: o.cta.title,
        intro: o.cta.intro,
        primaryCta: c.cta.primaryCta,
        secondaryCta: c.cta.secondaryCta,
      },
      s.cta,
      `${where}: cta`,
    ),
  };
}
