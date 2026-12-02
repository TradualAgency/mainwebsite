// Copy van /services/revenue-leak-audit (Engels), letterlijk uit Figma "Service — Revenue Leak Audit"
// (41:742). Het meeste staat ook in servicesCopy["revenue-leak-audit"] (src/content/en/services.ts);
// Figma wijkt daarvan af in de stappen Scan en Translate (korter) en is hier leidend.
// FAQ-antwoorden: Figma geeft alleen het eerste; alle zes komen uit servicesCopy["revenue-leak-audit"].faq.
// Hrefs staan in src/content/shared/service-pages/revenue-leak-audit.ts.

import type { SubPageCopy } from "../../service-pages/types";
import type { LeakLayerId } from "../../shared/service-pages/revenue-leak-audit";

export const revenueLeakAuditCopy = {
  hero: {
    label: "Step 01 — Revenue Leak Audit",
    title: "Know within weeks how much revenue your store is leaving on the table.",
    lede: "We scan your shop across five layers, from load time to checkout to AI findability, and translate every technical problem into an amount per month and per year. Not a list of improvements: a business case.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
  },

  whatYouGet: {
    label: "01 — What you get",
    title: "What you get",
    items: [
      "Total revenue loss per month and per year",
      "Breakdown across the five layers of the Revenue Leak model",
      "Per finding: estimated euro impact and priority",
      "Core Web Vitals and Lighthouse scores",
      "Analysis of tracking, consent mode and attribution loss",
      "Checkout walkthrough on mobile",
      "Overview of app costs and savings potential",
      "A roadmap ordered by impact",
      "A one-hour session to walk through the report",
    ],
  },

  qualifier: {
    label: "02 — Who it’s for",
    title: "Is this for you?",
    forYou: {
      label: "For you if",
      items: [
        "You’re already investing seriously in traffic and want to know if the foundation can carry it",
        "You suspect revenue is leaking, but lack the numbers to prove it",
        "You want a substantiated business case before investing in a rebuild",
      ],
    },
    notForYou: {
      label: "Not for you if",
      items: [
        "Your store barely has traffic yet. Where nobody shows up, nothing can leak",
        "You only want a new design. We measure first, pretty comes after",
        "You want to hear everything is fine. Call your mom for that",
      ],
    },
  },

  steps: {
    label: "03 — How it works",
    title: "How it works.",
    steps: [
      {
        title: "Scan",
        body: "We measure your shop from the outside: speed, architecture, tracking, checkout, SEO and app costs. Deeper with Shopify, analytics or ad access.",
      },
      {
        title: "Translate",
        body: "Every technical finding becomes estimated revenue loss per month and per year, with the measurement attached.",
      },
      {
        title: "Prioritize",
        body: "Findings are ranked by euro impact, not technical weight, so you know where to start.",
      },
      {
        title: "Walkthrough",
        body: "In a one-hour session we walk through the report and decide the next step together.",
      },
    ],
    after: {
      label: "After this",
      text: "You choose: execute yourself with the roadmap, a Stack Rebuild, or the Performance Layer.",
      cta: "View the route",
    },
  },

  faq: {
    label: "04 — FAQ",
    title: "Questions about the audit.",
    items: [
      {
        question: "How long does an audit take?",
        answer:
          "Expect a few weeks, depending on scan depth and how quickly we get access to the systems we need.",
      },
      {
        question: "What if you find nothing?",
        answer:
          "Then you're healthier than you thought. That's rare for brands with substantial traffic, but if it happens you'll hear that too, including why your foundation is already in good shape.",
      },
      {
        question: "Do I have to continue with Tradual afterwards?",
        answer:
          "No. The report and roadmap are yours. You can execute yourself, bring in another agency, or continue with us.",
      },
      {
        question: "What does an audit cost?",
        answer:
          "That depends on the scan depth and the size of your store. In the audit call you'll hear what it costs in your situation. You decide after that.",
      },
      {
        question: "What do you need from me?",
        answer:
          "For the first scan, nothing: we measure your store from the outside. Give us access to Shopify, analytics, or your ad accounts and we go deeper.",
      },
      {
        question: "Will it hurt?",
        answer: "The numbers, sometimes. The audit itself won't: your store keeps running while we measure.",
      },
    ],
  },

  cta: {
    title: "Know what your store is leaving on the table.",
    intro: "In a few weeks, with an amount per layer and a roadmap ordered by impact.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
  },

  // Hero-illustratie (Figma 41:773): de vijf lagen van het Revenue Leak-model (namen zoals in
  // src/content/en/revenue-leak.ts) en het label bij de scankop.
  illustration: {
    scan: "Scan",
    layers: {
      door: "The Door",
      engine: "The Engine",
      leak: "The Leak",
      efficiency: "Efficiency",
      future: "The Future",
    },
  },
} satisfies SubPageCopy & {
  illustration: { scan: string; layers: Record<LeakLayerId, string> };
};
