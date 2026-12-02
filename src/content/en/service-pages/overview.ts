// Copy van /services (Engels), letterlijk uit Figma "Services — desktop" (37:595), met deze
// afwijkingen:
// - H1 zegt "Five services" (besluit gebruiker; Figma heeft nog "Four services").
// - Spelling genormaliseerd naar de Amerikaanse conventie van de site: "Recognize" en
//   "optimization" (Figma: "Recognise", "optimisation").
// - FAQ-antwoorden 2–4 staan niet in Figma en komen uit homepageFaqs (src/content/en/faqs.ts);
//   het eerste antwoord is de nieuwe Figma-tekst.
// - Metadata komt uit de oude ServicesPage.metadata, met "five" en de Predictive Layer erbij.
// Dienstnamen en paden komen uit het register (getServiceSummary); hrefs staan in
// src/content/shared/service-pages/overview.ts.

import type { ServiceId } from "../../types";
import type { CtaCopy, FaqCopy, HeroCopy } from "../../service-pages/types";
import type {
  OverviewCardCopy,
  OverviewIllustrationNodeId,
  OverviewPositioningCopy,
  OverviewRowCopy,
} from "../../service-pages/overview";

export const servicesOverviewCopy = {
  metadata: {
    title: "Services",
    description:
      "Five services, one route: Revenue Leak Audit, Stack Rebuild, Performance Layer, Predictive Layer and Agentic Readiness. You start by measuring, then you fix what costs the most.",
  },

  hero: {
    label: "Services",
    title: "Five services. One route to more revenue from the same traffic.",
    lede: "You start by measuring. Then you fix what demonstrably costs the most. Then you keep it that way.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
  },

  // Labels van de vijf knooppunten in de route-illustratie (39:1088, uitgebreid met de Predictive
  // Layer); de nummers 01–05 worden gegenereerd en lopen gelijk met de dienstkaarten.
  illustration: {
    audit: "Audit",
    rebuild: "Rebuild",
    performance: "Performance",
    predictive: "Predictive",
    agentic: "Agentic",
  },

  services: {
    label: "01 — The route",
    title: "Choose your starting point",
    intro: "Most brands start with the audit: it delivers the case for everything that comes after.",
    forYouLabel: "For you if",
    cards: {
      "revenue-leak-audit": {
        step: "Step 01",
        note: "Where most brands start",
        body: "We measure where your revenue leaks, across all five layers, and translate it into euros per month and per year.",
        forYou: [
          "You invest seriously in traffic and want to know if the foundation can carry it",
          "You suspect revenue is leaking, but lack the numbers to prove it",
          "You want a business case before investing in a rebuild",
        ],
        primaryCta: "View service",
        secondaryCta: "Request the audit",
      },
      "stack-rebuild": {
        step: "Step 02",
        note: "After the audit",
        body: "When optimizing inside your current stack is no longer enough. Structural recovery of performance and conversion.",
        forYou: [
          "Your load time no longer improves, despite optimization",
          "Your theme has been extended for years and nobody dares touch it",
          "Mobile converts structurally lower than desktop",
        ],
        primaryCta: "View service",
      },
      "performance-layer": {
        step: "Step 03",
        note: "After audit or rebuild",
        body: "Ongoing optimization after audit or rebuild: measure, prioritize, build, test and improve, every month.",
        forYou: [
          "Your foundation is in place and you want to keep it that way",
          "You regularly add apps, campaigns or theme changes",
          "You want reporting in euros, not tickets",
        ],
        primaryCta: "View service",
      },
      // Figma (72:1109) geeft de Predictive Layer hetzelfde stapnummer als de Performance Layer;
      // de diensten zijn nu doorlopend 01–05 genummerd, zoals in het megamenu.
      "predictive-layer": {
        step: "Step 04",
        note: "Alongside the Performance Layer",
        body: "Predictions on your own customer and order data: who buys again, who drops off, what sells next. Retrained every month.",
        forYou: [
          "You have a solid order and customer history",
          "You want more revenue from existing customers",
          "Stock decisions now run on gut feeling",
        ],
        primaryCta: "View service",
      },
      "agentic-readiness": {
        step: "Step 05",
        note: "Also available on its own",
        body: "Getting your store ready for AI agents, on two sides: found and bought by outside agents, and agents that take work off your team.",
        forYou: [
          "AI answers name your competitors and not you",
          "Your product data was never built with machines as the reader",
          "Your team answers the same questions by hand every day",
        ],
        primaryCta: "Start with the scan",
      },
    },
  },

  // "Where to start" (37:732): vijf rijen, zoals ontworpen (geen rij voor de Predictive Layer).
  whereToStart: {
    label: "02 — Where to start",
    title: "Recognize yourself? Start here.",
    rows: [
      {
        symptom: "You suspect revenue is leaking, but lack the numbers to prove it.",
        target: "Revenue Leak Audit",
        note: "Start here",
      },
      {
        symptom: "Your theme has been extended for years and nobody dares touch it.",
        target: "Stack Rebuild",
        note: "After the audit",
      },
      {
        symptom: "Your foundation is in place and you want to keep it that way.",
        target: "Performance Layer",
        note: "After audit or rebuild",
      },
      {
        symptom: "AI answers name your competitors and not you.",
        target: "Agentic Readiness Scan",
        note: "On its own",
      },
      {
        symptom: "Orders and requests arrive by email and get retyped by hand.",
        target: "Agentic Readiness Scan",
        note: "On its own",
      },
    ],
  },

  // Positionering (37:775): zelfde tekst als op de homepage (src/content/en/home.ts), maar met
  // Amerikaanse spelling.
  positioning: {
    title: "We build the engine. You bring the direction.",
    body: "We’re not a CRO agency. We fix the technical foundation your CRO specialist builds on.",
    us: {
      label: "Tradual",
      items: [
        "Core Web Vitals & speed",
        "Plugin stack optimization",
        "Tech stack architecture",
        "Tracking & data infrastructure",
        "Headless / Hydrogen",
      ],
    },
    them: {
      label: "Your CRO specialist",
      items: ["Copy & messaging", "A/B tests", "Funnel optimization", "Customer research", "Conversion flows"],
    },
  },

  faq: {
    label: "03 — FAQ",
    title: "Before you start.",
    items: [
      {
        question: "Do I always have to start with an audit?",
        answer:
          "For a Stack Rebuild or Performance Layer, yes: without a substantiated problem statement that work is a guess at your expense. The audit delivers that case in euros. Agentic Readiness can start on its own, with the Agentic Readiness Scan.",
      },
      {
        question: "Are you a CRO agency?",
        answer:
          "No. We repair the technical foundation: speed, infrastructure, tracking, and the right stack. Copy, A/B tests, and funnel optimization stay with your CRO specialist.",
      },
      {
        question: "Do you only work with Shopify?",
        answer:
          "Shopify is usually the base, but our work covers the full infrastructure around your e-commerce store: performance, tracking, conversion, data, and scalability.",
      },
      {
        question: "What if the audit doesn’t find a major Revenue Leak?",
        answer:
          "That’s rare for brands with substantial traffic. If we don’t find it, you’ll hear that too, including why your foundation is already in good shape.",
      },
    ],
  },

  cta: {
    title: "Start with the Revenue Leak Audit.",
    intro: "That’s the service that underpins the rest of the route, with numbers, not assumptions.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
  },
} satisfies {
  metadata: { title: string; description: string };
  hero: HeroCopy;
  illustration: Record<OverviewIllustrationNodeId, string>;
  services: {
    label: string;
    title: string;
    intro: string;
    forYouLabel: string;
    cards: Record<ServiceId, OverviewCardCopy>;
  };
  whereToStart: {
    label: string;
    title: string;
    rows: [OverviewRowCopy, OverviewRowCopy, OverviewRowCopy, OverviewRowCopy, OverviewRowCopy];
  };
  positioning: OverviewPositioningCopy;
  faq: FaqCopy;
  cta: CtaCopy;
};
