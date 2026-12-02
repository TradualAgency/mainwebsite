// Copy van /services/performance-layer (Engels), letterlijk uit Figma "Service — Performance Layer"
// (41:1170). Figma geeft alleen het eerste FAQ-antwoord; het tweede komt uit
// servicesCopy["performance-layer"].faq. Hrefs en illustratiegeometrie staan in
// src/content/shared/service-pages/performance-layer.ts.

import type { SubPageCopy } from "../../service-pages/types";
import type { PerformanceLayerNodeId } from "../../shared/service-pages/performance-layer";

export const performanceLayerCopy = {
  hero: {
    label: "Step 03 — Performance Layer",
    title: "Every month, more revenue from the same traffic.",
    lede: "A rebuild closes the big leaks. The Performance Layer makes sure new ones don’t appear, and that every month more revenue comes from traffic you’re already paying for.",
    primaryCta: "Book an intro call",
    secondaryCta: "View the route",
  },

  whatYouGet: {
    label: "01 — What you get",
    title: "What you get",
    items: [
      "Monthly measurement: Core Web Vitals, tracking quality, checkout friction",
      "Prioritization by euro impact",
      "Ongoing building and testing of improvements",
      "Monthly reporting in revenue, not hours",
    ],
  },

  qualifier: {
    label: "02 — Who it’s for",
    title: "Is this for you?",
    forYou: {
      label: "For you if",
      items: [
        "Your foundation is in place, after audit or rebuild, and you want to keep it that way",
        "You regularly add apps, campaigns or theme changes that can introduce new leaks",
        "You want reporting in euros, not tickets",
      ],
    },
  },

  steps: {
    label: "03 — How it works",
    title: "How it works.",
    steps: [
      {
        title: "Measure",
        body: "Every month again: Core Web Vitals, tracking quality and checkout friction.",
      },
      {
        title: "Prioritize",
        body: "What costs the most goes first on the list.",
      },
      {
        title: "Build",
        body: "Improvements are built and shipped.",
      },
      {
        title: "Test",
        body: "Results are measured before anything counts as done.",
      },
      {
        title: "Report",
        body: "You get back what it delivered, in euros.",
      },
    ],
    after: {
      label: "After this",
      text: "Ready for the next step? Agentic Readiness gets you ready for AI agents, as buyers and as colleagues.",
      cta: "Agentic Readiness",
    },
  },

  faq: {
    label: "04 — FAQ",
    title: "Questions about the Performance Layer.",
    items: [
      {
        question: "Why a retainer and not a one-off project?",
        answer:
          "Performance isn’t a project with an end date. Every app, campaign and theme change can introduce a new leak: that requires ongoing measurement, not a one-time fix.",
      },
      {
        question: "What’s the minimum term?",
        answer: "Get in touch for current terms. We discuss this per situation.",
      },
    ],
  },

  cta: {
    title: "Keep the leak closed.",
    intro: "Monthly measuring, building and testing, reported in euros instead of hours.",
    primaryCta: "Book an intro call",
    secondaryCta: "Start with an audit",
  },

  // Hero-illustratie (Figma 41:1201): de twee regels in het midden van de lus en de namen van de
  // vijf knopen. De nummers 01–05 worden gegenereerd; alles wordt in hoofdletters gezet.
  illustration: {
    centre: ["Every", "month"],
    nodes: {
      measure: "Measure",
      prioritize: "Prioritize",
      build: "Build",
      test: "Test",
      report: "Report",
    },
  },
} satisfies SubPageCopy & {
  illustration: { centre: [string, string]; nodes: Record<PerformanceLayerNodeId, string> };
};
