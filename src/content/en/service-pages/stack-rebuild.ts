// Copy van /services/stack-rebuild (Engels), letterlijk uit Figma "Service — Stack Rebuild" (41:966).
// FAQ-antwoorden: Figma geeft alleen het eerste; alle drie komen uit servicesCopy["stack-rebuild"].faq.
// Hrefs en de niet-vertaalde illustratietokens staan in src/content/shared/service-pages/stack-rebuild.ts.

import type { SubPageCopy } from "../../service-pages/types";

export const stackRebuildCopy = {
  hero: {
    label: "Step 02 — Stack Rebuild",
    title: "When optimizing inside your current stack is no longer enough.",
    lede: "There’s a point where another month of tweaking yields nothing, because the problem sits in the foundation. That’s when we rebuild it, focused on structural recovery of speed and conversion.",
    primaryCta: "Start with an audit",
    secondaryCta: "Book an intro call",
  },

  whatYouGet: {
    label: "01 — What you get",
    title: "What you get",
    items: [
      "Substantiated architecture choice: monolith, hybrid or headless (not headless by default)",
      "Bloat cleanup: apps, scripts and processes that can go",
      "Rebuild of the technical foundation",
      "Migration without revenue loss",
      "Measurement afterwards: is the leak actually closed",
    ],
  },

  qualifier: {
    label: "02 — Who it’s for",
    title: "Is this for you?",
    forYou: {
      label: "For you if",
      items: [
        "Your load time no longer improves, despite optimization",
        "Your theme has been extended for years and nobody dares touch it",
        "Every new feature takes disproportionately long",
        "Mobile converts structurally much lower than desktop",
        "Your app stack costs more than it returns",
      ],
    },
    notForYou: {
      label: "Not for you if",
      items: [
        "Your stack is younger than two years and the leak sits mainly in layer 3 or 4: then the Performance Layer is cheaper and faster",
      ],
    },
  },

  steps: {
    label: "03 — How it works",
    title: "How it works.",
    steps: [
      {
        title: "Starting point",
        body: "We start from an audit, ours or an existing one, so the rebuild targets measurable problems.",
      },
      {
        title: "Architecture",
        body: "Monolith, hybrid or headless: whatever fits your scale and team. Never headless by default.",
      },
      {
        title: "Clean up",
        body: "Apps, scripts and processes that cost money without returning anything come out first.",
      },
      {
        title: "Rebuild",
        body: "Speed, checkout, mobile and tracking as the starting point, not afterthoughts.",
      },
      {
        title: "Migrate",
        body: "Transition without downtime or revenue loss, with a rollback scenario.",
      },
      {
        title: "Measure",
        body: "After go-live we measure again whether the leak is actually closed.",
      },
    ],
    after: {
      label: "After this",
      text: "After the rebuild you continue with the Performance Layer to keep the leak closed.",
      cta: "Performance Layer",
    },
  },

  faq: {
    label: "04 — FAQ",
    title: "Questions about a rebuild.",
    items: [
      {
        question: "Do I always need an audit first?",
        answer:
          "Not necessarily from us, but it has to come from somewhere: a rebuild without a substantiated problem statement is a guess at our cost and yours.",
      },
      {
        question: "Is it always headless?",
        answer:
          "No. We recommend the architecture that fits your scale and team: that’s often an improved monolith, not a headless migration.",
      },
      {
        question: "How do you prevent revenue loss during the migration?",
        answer:
          "Phased go-live with a rollback scenario, and we measure continuously during the transition so deviations show up immediately.",
      },
    ],
  },

  cta: {
    title: "Rebuild on numbers, not assumptions.",
    intro: "Every rebuild starts from an audit, so it targets problems you can measure.",
    primaryCta: "Start with an audit",
    secondaryCta: "Book an intro call",
  },

  // Hero-illustratie (Figma 41:997): kolomlabels en de drie schone blokken rechts. De rommelige
  // codeblokken links (theme.liquid, app, script …) zijn bestandsnamen en worden niet vertaald.
  illustration: {
    before: "Before",
    after: "After",
    blocks: {
      theme: "Theme",
      checkout: "Checkout",
      tracking: "Tracking",
    },
  },
} satisfies SubPageCopy & {
  illustration: { before: string; after: string; blocks: Record<"theme" | "checkout" | "tracking", string> };
};
