// Content van /insights (overzicht, Figma "Insights — desktop" 101:845, mobiel 102:928) en de vaste
// teksten van /insights/[slug] (artikel, Figma 111:1338). Importeer rechtstreeks: niet via
// src/content/index.ts.
//
// Waar de data vandaan komt:
// - posts (titel, excerpt, datum, auteur, beeld, body, FAQ, serviceCta): Sanity, niet deze laag;
// - FAQ-vragen van het overzicht: insightsFaqs (src/content/{en,nl}/faqs.ts, via getFaqs);
// - slot-CTA: getCompanyFinalCta (gedeeld met About);
// - overige tekst: src/content/{en,nl}/company-pages/insights.ts;
// - hrefs: src/content/shared/company-pages/insights.ts.

import type { Locale } from "@/i18n/routing";
import { getFaqs } from "@/content";
import type { CtaContent, FaqContent, PageLink } from "../service-pages/types";
import { requiredLink } from "../service-pages/merge";
import { getCompanyFinalCta } from "./final-cta";
import { insightsPageCopy as en } from "../en/company-pages/insights";
import { insightsPageCopy as nl } from "../nl/company-pages/insights";
import { insightsShared } from "../shared/company-pages/insights";

const copy = { en, nl } as const;

// ---------- Samengevoegd, zoals de componenten het krijgen ----------

/** Hero van het overzicht (Figma 101:859): label, de enige <h1> en lede, zonder knoppen. */
export type InsightsHeroContent = { label: string; title: string; lede: string };

/** "Latest" (Figma 101:894). `byline` heeft {author} als plek voor de auteursnaam. */
export type InsightsLatestContent = { label: string; byline: string; linkLabel: string };

/** Cel "Request a topic" (Figma 101:1074): altijd de laatste cel van "All articles". */
export type InsightsRequestTopicContent = { eyebrow: string; title: string; body: string; link: PageLink };

/** "All articles" (Figma 101:889). `emptyState` alleen als er nog geen enkele post is. */
export type InsightsAllContent = {
  label: string;
  title: string;
  linkLabel: string;
  emptyState: string;
  requestTopic: InsightsRequestTopicContent;
};

export type InsightsPage = {
  metadata: { title: string; description: string };
  hero: InsightsHeroContent;
  latest: InsightsLatestContent;
  all: InsightsAllContent;
  faq: FaqContent;
  cta: CtaContent;
};

/**
 * Welke genummerde banden er staan. Zonder posts vervalt "Latest", met maar één post vervalt de kop
 * van "All articles"; de nummers schuiven dan op zodat de labels altijd 01, 02, … lopen.
 */
export type InsightsSections = { latest: boolean; all: boolean };

/** CTA-kaart naast het artikel (Figma 111:1505). */
export type ArticleCtaContent = { eyebrow: string; title: string; body: string; button: PageLink };

export type InsightArticleCopy = {
  notFound: string;
  heroLabel: string;
  byLabel: string;
  publishedLabel: string;
  tocLabel: string;
  writtenByLabel: string;
  /** Standaard als de post geen (volledige) serviceCta heeft. */
  cta: ArticleCtaContent;
  faqLabel: string;
  faqTitle: string;
  related: { label: string; title: string; linkLabel: string };
  finalCta: CtaContent;
};

function numbered(n: number, label: string) {
  return `${String(n).padStart(2, "0")} — ${label}`;
}

export function getInsightsPage(
  locale: Locale,
  sections: InsightsSections = { latest: true, all: true },
): InsightsPage {
  const c = copy[locale] ?? copy.en;
  const where = `insights/${locale}`;
  let n = 0;
  const next = (label: string) => numbered(++n, label);

  const latestLabel = sections.latest ? next(c.latest.label) : c.latest.label;
  const allLabel = sections.all ? next(c.all.label) : c.all.label;
  const faqLabel = next(c.faq.label);

  return {
    metadata: c.metadata,
    hero: c.hero,
    latest: { ...c.latest, label: latestLabel },
    all: {
      label: allLabel,
      title: c.all.title,
      linkLabel: c.all.linkLabel,
      emptyState: c.all.emptyState,
      requestTopic: {
        eyebrow: c.all.requestTopic.eyebrow,
        title: c.all.requestTopic.title,
        body: c.all.requestTopic.body,
        link: requiredLink(c.all.requestTopic.link, insightsShared.requestTopicHref, `${where}: all.requestTopic.link`),
      },
    },
    faq: { label: faqLabel, title: c.faq.title, items: getFaqs(locale).insights },
    cta: getCompanyFinalCta(locale),
  };
}

export function getInsightArticleCopy(locale: Locale): InsightArticleCopy {
  const c = (copy[locale] ?? copy.en).article;
  const where = `insights/${locale}: article`;

  return {
    notFound: c.notFound,
    heroLabel: c.heroLabel,
    byLabel: c.byLabel,
    publishedLabel: c.publishedLabel,
    tocLabel: c.tocLabel,
    writtenByLabel: c.writtenByLabel,
    cta: {
      eyebrow: c.cta.eyebrow,
      title: c.cta.title,
      body: c.cta.body,
      button: requiredLink(c.cta.button, insightsShared.articleCtaHref, `${where}.cta.button`),
    },
    faqLabel: c.faqLabel,
    faqTitle: c.faqTitle,
    related: c.related,
    finalCta: getCompanyFinalCta(locale),
  };
}
