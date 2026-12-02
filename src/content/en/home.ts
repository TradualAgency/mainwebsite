// Homepage-copy (Engels), letterlijk uit de Figma "Homepage v3 — Desktop 1440 (hybrid)".
// Hrefs, beeldpaden en cijfers staan in src/content/shared/home.ts.

import type { HomeCopy } from "../home-types";

export const homeCopy: HomeCopy = {
  impactLabels: { high: "High", medium: "Medium", low: "Low" },

  leakLayers: [
    { name: "The Door", question: "How many visitors do you lose before they can do anything?" },
    { name: "The Engine", question: "What makes your stack slow, and what does that cost?" },
    { name: "The Leak", question: "Where does conversion leak through technical friction?" },
    { name: "Efficiency", question: "How much more revenue is sitting in your existing traffic?" },
    { name: "The Future", question: "How findable and buyable are you for AI agents?" },
  ],

  hero: {
    title: "More revenue from the traffic you already have.",
    intro:
      "Between the click and the payment, revenue leaks away. We find it in your speed, stack, checkout and tracking, price it in euros, and fix it.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
    audience: "For Dutch DTC brands on Shopify · €1–10M online revenue",
  },

  showcase: {
    video: {
      title: "Same traffic. A faster car.",
      caption: "Speed, stack and checkout tuned as one engine.",
      playLabel: "Play video",
      pauseLabel: "Pause video",
    },
    dashboard: {
      label: "Revenue Leak report",
      title: "Where it leaks",
      caption: "Your audit puts a euro amount on every layer.",
      footerLead: "Fix the biggest leak first.",
      footerNote: "The audit tells you which one.",
    },
  },

  proofStats: [
    "more revenue for Ciao Bella on the same ad budget",
    "extra ad spend: growth comes from traffic you already have",
    "measurable layers between click and payment",
    "roadmap, ordered by euro impact",
  ],

  whyTradual: {
    label: "01 — Why Tradual",
    title: "The best driver can’t win in the wrong car.",
    intro:
      "Most brands try to grow by buying more traffic. We fix the engine first: speed, stack, data and checkout, tuned as one system.",
    cells: [
      {
        title: "Same traffic. More revenue.",
        body: "Don’t buy more traffic. Recover the revenue already sitting in the demand you pay for.",
      },
      {
        title: "One performance engine.",
        body: "Tech, speed, data, UX and conversion, tuned as one system instead of five vendors.",
      },
      {
        title: "Performance you can prove.",
        body: "Every leak is mapped and priced in euros. We fix the biggest first.",
      },
    ],
  },

  fiveLayers: {
    label: "02 — The model",
    title: "Five layers between demand and revenue.",
    intro: "Every layer is measurable. Every layer has a price tag.",
    cta: "How we measure each layer",
    columns: { index: "#", layer: "Layer", question: "Question", leak: "Leak size", impact: "Impact" },
  },

  route: {
    label: "03 — The route",
    title: "Measure, repair, keep improving.",
    intro: "Four steps, one direction. Every next step is priced and prioritised by what it earns back.",
    stepLabel: "Step {n}",
    steps: [
      {
        title: "Revenue Leak Audit",
        body: "Map every leak, put a euro amount on it, and get a roadmap ordered by impact.",
      },
      {
        title: "Stack Rebuild",
        body: "Remove what slows you down: apps, scripts and theme debt. Rebuild what matters.",
      },
      {
        title: "Performance Layer",
        body: "Monthly monitoring and tuning, so speed and data stay sharp after launch.",
      },
      {
        title: "Agentic Readiness",
        body: "Make your store findable and buyable for AI shopping agents.",
      },
    ],
    linkLabel: "Learn more",
    positioning: {
      title: "We build the engine. You bring the direction.",
      body: "We’re not a CRO agency. We fix the technical foundation your CRO specialist builds on.",
      us: {
        label: "Tradual",
        items: [
          "Core Web Vitals & speed",
          "Plugin stack optimisation",
          "Tech stack architecture",
          "Tracking & data infrastructure",
          "Headless / Hydrogen",
        ],
      },
      them: {
        label: "Your CRO specialist",
        items: ["Copy & messaging", "A/B tests", "Funnel optimisation", "Customer research", "Conversion flows"],
      },
    },
  },

  aiAgents: {
    label: "04 — AI & agents",
    title: "Ready for agents: as buyer and as colleague.",
    intro:
      "AI assistants now search and buy for your customers. Agents take repetitive work off your team. And your own order data shows which customers you’re about to lose.",
    note: "Step 4 of the route, once the basics are solid. Also available on its own.",
    cta: "How the agents work",
    foundByAgents: {
      eyebrow: "Agentic commerce",
      title: "Found by agents",
      body: "AI assistants don’t read your product page; they read your data. We make sure you’re found, understood and chosen.",
      sampleProduct: { name: "Linen shirt, sand", brand: "Your brand" },
      readBy: "→ Read by ChatGPT, Gemini, Copilot, Perplexity",
    },
    agentsOnTeam: {
      eyebrow: "AI agents",
      title: "Agents on your team",
      body: "Custom agents inside Shopify, your helpdesk and inbox. It prepares, your team approves where it matters.",
      agents: [
        { name: "Customer service", does: "Orders, returns and product questions, via chat or email." },
        { name: "Inbox & orders", does: "Reads email and attachments: orders, quotes, invoices." },
        { name: "Product data", does: "Enriches and checks copy, attributes and feeds." },
        { name: "Sales & leads", does: "Follows up leads and prepares B2B quotes." },
      ],
    },
    whoIsLeaving: {
      eyebrow: "Machine learning",
      title: "Know who’s leaving",
      body: "A model on your own Shopify orders: who’s likely to buy again, who’s slipping, and how much revenue is at risk.",
      segments: ["Likely to buy again", "Slipping away", "Revenue at risk"],
      note: "Only shown once the model passes a holdout test on your data.",
    },
    bottom: {
      text: "Not sure where to start? The Agentic Readiness Scan looks at both sides: how agents read your store, and which work an agent can take over.",
      cta: "Start with the Agentic Readiness Scan",
    },
  },

  cases: {
    label: "05 — Proof",
    title: "What it delivers.",
    cta: "View all work",
    linkLabel: "Read the case",
    items: [
      { metric: "revenue on the same ad budget", title: "Paid clicks that finally convert." },
      { metric: "conversion on the product page", title: "Conversion gains without a rebuild." },
      // TODO(figures): placeholder — replace with verified figure before launch
      { metric: "headless page loads", title: "Headless Shopify, built for speed." },
    ],
  },

  selfTest: {
    label: "06 — Self-test",
    title: "Five questions you should be able to answer today.",
    intro: "Three or more blind spots? Then the Revenue Leak Audit is your starting point.",
    questions: [
      "Do you know your mobile LCP on product pages?",
      "Do you know what your apps and scripts cost you in speed?",
      "Can you trust the revenue numbers in GA4 and Meta?",
      "Do you know where checkout drop-off is technical, not UX?",
      "Can AI shopping agents find and buy your products?",
    ],
    yes: "Yes",
    no: "No",
    progress: "{answered} / {total} answered",
    cta: "Request a Revenue Leak Audit",
  },

  finalCta: {
    title: "Do you know where your revenue leaks?",
    intro: "In a few weeks you will. With amounts per layer and a roadmap ordered by impact.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
  },

  globe: { km: "{km} km" },
};
