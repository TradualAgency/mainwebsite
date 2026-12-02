// Copy van /insights en de vaste teksten van /insights/[slug] (Nederlands). Zelfde vorm als de
// Engelse copy (typeof), dus een ontbrekende key is een compileerfout. Waar het kon overgenomen uit
// messages/nl/work.json (InsightsPage, InsightDetail, Work.postGrid/postCard), de NL-insightsFaqs
// ("Can I request a topic?") en src/content/nl/nav.ts ("Audit aanvragen"); metadata ongewijzigd uit
// InsightsPage.metadata. De rest is nieuw vertaald in de toon van src/content/nl/work-pages.

import type { insightsPageCopy as en } from "../../en/company-pages/insights";

export const insightsPageCopy: typeof en = {
  metadata: {
    title: "Insights",
    description:
      "Notities uit echte Revenue Leak Audits en Stack Rebuilds: snelheid, tracking, checkout en stackarchitectuur, geschreven door de mensen die het werk doen.",
  },

  hero: {
    label: "Insights",
    title: "Notities uit het werk zelf",
    lede: "Wat we leren van echte audits en rebuilds, uitgeschreven zodat je de basis zelf kunt checken voordat je ooit met ons praat.",
  },

  latest: {
    label: "Nieuwste",
    byline: "Door {author}",
    linkLabel: "Lees het artikel",
  },

  all: {
    label: "Alle artikelen",
    title: "Alle artikelen",
    linkLabel: "Lees het artikel",
    emptyState: "De eerste artikelen zijn onderweg.",
    requestTopic: {
      eyebrow: "Onderwerp aandragen",
      title: "Kan ik een onderwerp aandragen?",
      body: "Ja, stuur ons via de contactpagina waar je op vastloopt. Als het een patroon is dat we bij meerdere merken zien, is het waarschijnlijk de moeite waard om uit te schrijven.",
      link: "Stuur een bericht",
    },
  },

  faq: {
    label: "FAQ",
    title: "Over de Insights-hub",
  },

  article: {
    notFound: "Artikel niet gevonden",
    heroLabel: "Insights  /  Artikel",
    byLabel: "Door",
    publishedLabel: "Gepubliceerd",
    tocLabel: "Op deze pagina",
    writtenByLabel: "Geschreven door",
    cta: {
      eyebrow: "Revenue Leak Audit",
      title: "Weet wat je webshop laat liggen.",
      body: "Over een paar weken, met een bedrag per laag en een roadmap gesorteerd op impact.",
      button: "Audit aanvragen",
    },
    faqLabel: "FAQ",
    faqTitle: "Veelgestelde vragen",
    related: {
      label: "03 — Verder lezen",
      title: "Meer uit Insights",
      linkLabel: "Lees het artikel",
    },
  },
};
