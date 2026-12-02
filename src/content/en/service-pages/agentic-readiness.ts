// Copy van /services/agentic-readiness (Engels), letterlijk uit Figma "Service — Agentic Readiness"
// (41:1348). Waar Figma gelijk is aan bestaande copy (servicesCopy["agentic-readiness"], de
// "Two sides"-cellen van de homepage) is dezelfde tekst gebruikt.
// FAQ-antwoorden: Figma geeft alleen het eerste; de andere vijf komen uit servicesCopy["agentic-readiness"].faq.
// Hrefs, code-tokens (@type, gtin13 …) en de namen van de AI-assistenten staan in
// src/content/shared/service-pages/agentic-readiness.ts.

import type { SubPageCopy } from "../../service-pages/types";
import type {
  AgenticReadinessIllustrationCopy,
  AgenticReadinessScanCopy,
  AgenticReadinessTwoCellCopy,
} from "../../service-pages/agentic-readiness";

export const agenticReadinessCopy = {
  hero: {
    label: "Step 05 · also on its own — Agentic Readiness",
    title: "Ready for agents: as buyer and as colleague.",
    lede: "AI agents search for products on behalf of buyers, and they can take work off your team. We make sure agents find you, understand you and choose you, and we build agents that handle customer questions, orders and product data.",
    primaryCta: "Start with the Agentic Readiness Scan",
    secondaryCta: "Book an intro call",
  },

  twoCell: {
    label: "01 — Two sides",
    title: "Found by agents, and agents on your team.",
    intro: "You can start with one side or both. The scan shows where you’re best off starting.",
    left: {
      eyebrow: "Agentic commerce",
      title: "Found by agents",
      body: "AI assistants don’t read your product page; they read your data. We make sure you’re found, understood and chosen.",
      sample: { productName: "Linen shirt, sand", brand: "Your brand" },
      readBy: "Read by",
      link: "View Agentic Commerce",
    },
    right: {
      eyebrow: "AI agents",
      title: "Agents on your team",
      body: "Custom agents inside Shopify, your helpdesk and inbox. It prepares, your team approves where it matters.",
      rows: [
        { title: "Customer service", body: "Orders, returns and product questions, via chat or email." },
        { title: "Inbox & orders", body: "Reads email and attachments: orders, quotes, invoices." },
        { title: "Product data", body: "Enriches and checks copy, attributes and feeds." },
        { title: "Sales & leads", body: "Follows up leads and prepares B2B quotes." },
      ],
      link: "View AI Agents",
    },
  },

  scan: {
    label: "02 — Start here",
    title: "Agentic Readiness Scan",
    intro:
      "The starting point of Agentic Readiness. We look at both sides: how agents read your store, and which work on your team an agent can take over.",
    cta: "Start with the scan",
    coversLabel: "What the scan covers",
    items: [
      "Where agents find you today and where they don’t, and why",
      "What AI assistants currently say about your brand and your category",
      "Which processes on your team are suitable for an agent",
      "A prioritized list of what to fix first",
    ],
  },

  qualifier: {
    label: "03 — Who it’s for",
    title: "Is this for you?",
    forYou: {
      label: "For you if",
      items: [
        "You notice AI answers name your competitors and not you",
        "Your product data was never built with machines as the reader",
        "You don’t want to be last in line when these channels mature",
        "Your team answers the same customer questions by hand every day",
        "Orders and requests arrive by email and get retyped",
      ],
    },
  },

  steps: {
    label: "04 — How it works",
    title: "How it works.",
    steps: [
      {
        title: "Analyze",
        body: "We map how agents read your store today, and which work on your team comes back every day.",
      },
      {
        title: "Show",
        body: "We ask AI assistants about your category and show you which brands they name.",
      },
      {
        title: "Choose",
        body: "You start with one process or one collection, not everything at once.",
      },
      {
        title: "Build",
        body: "A pilot on your data or your existing systems. A human stays in the loop.",
      },
      {
        title: "Manage",
        body: "We keep it up to date and expand to the next collection or process.",
      },
    ],
    after: {
      label: "After this",
      text: "Agentic Readiness works after the route, or on its own. Back to the overview of all services.",
      cta: "All services",
    },
  },

  faq: {
    label: "05 — FAQ",
    title: "Questions about Agentic Readiness.",
    items: [
      {
        question: "Do I need the other services first?",
        answer:
          "No. Agentic Readiness is step 5 of the route, but you can also start here with the Agentic Readiness Scan.",
      },
      {
        question: "What do you mean by Agentic Readiness?",
        answer:
          "Being ready for AI agents, on two sides. Outside agents need to be able to find, understand and buy your products. And agents inside your business can take work off your team. We help with both.",
      },
      {
        question: "Isn’t this too early?",
        answer:
          "The brands that get this right first become the default answers. That’s a position you can only take once. And the work your team does by hand every day is already there.",
      },
      {
        question: "Do I have to work on both sides?",
        answer:
          "No. You can start with getting found by agents, with an agent for your team, or with both. The scan shows where you’re best off starting.",
      },
      {
        question: "Does a human stay in the loop?",
        answer:
          "Yes. Everything starts as a pilot on one process or one collection, and your team approves what happens. What an agent may do on its own after that is up to you.",
      },
      {
        question: "Which systems do you work with?",
        answer:
          "With what you already have, such as Shopify, your helpdesk and your inbox. The scan shows which connections your situation needs.",
      },
    ],
  },

  cta: {
    title: "Start with the Agentic Readiness Scan.",
    intro: "See where agents find you, what AI assistants say about you, and which work an agent can take over.",
    primaryCta: "Start with the Agentic Readiness Scan",
    secondaryCta: "Book an intro call",
  },

  // Hero-illustratie (Figma 41:1379): kolomlabels, het middenvak en de vier agent-chips rechts.
  // De AI-assistenten links zijn productnamen en staan in de shared data.
  illustration: {
    buyersLabel: "Agents that buy",
    agentsLabel: "Agents that work",
    store: "Your store",
    agents: {
      customerService: "Customer service",
      inbox: "Inbox & orders",
      productData: "Product data",
      sales: "Sales & leads",
    },
  },
} satisfies SubPageCopy & {
  twoCell: AgenticReadinessTwoCellCopy;
  scan: AgenticReadinessScanCopy;
  illustration: AgenticReadinessIllustrationCopy;
};
