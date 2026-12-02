// Copy van /insights en de vaste teksten van /insights/[slug] (Engels), letterlijk uit Figma
// "Insights — desktop" (101:845) en "Article — desktop" (111:1338), met deze afwijkingen:
// - Metadata komt ongewijzigd uit de oude next-intl-namespace InsightsPage.metadata.
// - Sectielabels staan hier zonder nummer ("Latest"); het nummer ("01 — Latest") zet de accessor
//   ervoor, omdat de nummering opschuift als er te weinig posts zijn voor "Latest" of "All articles".
// - emptyState, faqLabel, faqTitle en notFound staan niet in Figma: emptyState en notFound komen uit
//   Work.postGrid.empty en InsightDetail.notFound, faqTitle uit InsightDetail.faqTitle.
// Posts, datums, auteurs en beelden komen uit Sanity; FAQ-vragen uit insightsFaqs
// (src/content/en/faqs.ts). Hrefs staan in src/content/shared/company-pages/insights.ts.

import type { HeroCopy } from "../../service-pages/types";

export const insightsPageCopy = {
  metadata: {
    title: "Insights",
    description:
      "Notes from real Revenue Leak Audits and Stack Rebuilds: speed, tracking, checkout, and stack architecture, written by the people doing the work.",
  },

  // Hero (Figma 101:859): geen knoppen.
  hero: {
    label: "Insights",
    title: "Notes from the work itself",
    lede: "What we learn from real audits and rebuilds, written up so you can check the basics yourself before you ever talk to us.",
  },

  // Uitgelichte nieuwste post (Figma 101:894). {author} = naam uit Sanity.
  latest: {
    label: "Latest",
    byline: "By {author}",
    linkLabel: "Read the article",
  },

  // Overige posts plus de cel "Request a topic" (Figma 101:889).
  all: {
    label: "All articles",
    title: "All articles",
    linkLabel: "Read the article",
    emptyState: "The first articles are on their way.",
    requestTopic: {
      eyebrow: "Request a topic",
      title: "Can I request a topic?",
      body: "Yes, send us what you're stuck on via the contact page. If it's a pattern we see across brands, it's likely useful to write up.",
      link: "Send a message",
    },
  },

  // FAQ (Figma 101:929).
  faq: {
    label: "FAQ",
    title: "About the Insights hub",
  },

  // Vaste teksten van de artikelpagina (Figma 111:1338).
  article: {
    notFound: "Article not found",
    // Hero (111:1352).
    heroLabel: "Insights  /  Article",
    byLabel: "By",
    publishedLabel: "Published",
    // Inhoudsopgave (111:1466) en auteursregel onder de tekst (111:1501).
    tocLabel: "On this page",
    writtenByLabel: "Written by",
    // Standaard CTA-kaart (111:1505) als de post geen eigen serviceCta heeft.
    cta: {
      eyebrow: "Revenue Leak Audit",
      title: "Know what your store is leaving on the table.",
      body: "In a few weeks, with an amount per layer and a roadmap ordered by impact.",
      button: "Request audit",
    },
    // FAQ van de post zelf (Sanity post.faq): niet in Figma, dus zonder nummer.
    faqLabel: "FAQ",
    faqTitle: "Frequently asked questions",
    // "Keep reading" (111:1368).
    related: {
      label: "03 — Keep reading",
      title: "More from Insights",
      linkLabel: "Read the article",
    },
  },
} satisfies {
  metadata: { title: string; description: string };
  hero: Omit<HeroCopy, "primaryCta" | "secondaryCta">;
  latest: { label: string; byline: string; linkLabel: string };
  all: {
    label: string;
    title: string;
    linkLabel: string;
    emptyState: string;
    requestTopic: { eyebrow: string; title: string; body: string; link: string };
  };
  faq: { label: string; title: string };
  article: {
    notFound: string;
    heroLabel: string;
    byLabel: string;
    publishedLabel: string;
    tocLabel: string;
    writtenByLabel: string;
    cta: { eyebrow: string; title: string; body: string; button: string };
    faqLabel: string;
    faqTitle: string;
    related: { label: string; title: string; linkLabel: string };
  };
};
