// Copy van /our-work (Engels), letterlijk uit Figma "Our work — desktop" (75:804), met deze
// afwijkingen:
// - De one-liners op de dienstkaarten komen uit het register (getServiceSummary), niet uit Figma.
// - Metadata komt ongewijzigd uit de oude next-intl-namespace OurWorkPage.metadata.
// Cijfers staan hier nooit: die komen per case uit Sanity. Laagnamen komen uit homeCopy.leakLayers,
// FAQ-vragen uit ourWorkFaqs (src/content/en/faqs.ts). Hrefs en slugs staan in
// src/content/shared/work-pages/our-work.ts.
//
// Sectielabels verschillen tussen desktop en mobiel: op mobiel zijn de uitgelichte case en "More
// work" één lijst, dus schuiven de nummers op. Alleen die labels verschillen; de rest is gelijk.

import type { CtaCopy, HeroCopy } from "../../service-pages/types";
import type { ProofCaseSlug, RouteServiceId } from "../../shared/work-pages/our-work";

export const ourWorkPageCopy = {
  metadata: {
    title: "Our Work",
    description:
      "What happens when the foundation is right: engagements where we uncovered a Revenue Leak and closed it.",
  },

  // Hero (Figma 75:818).
  hero: {
    label: "Our work",
    title: "What happens when the foundation is right.",
    lede: "Engagements where we uncovered where revenue was leaking, and restored the technical foundation. Every result measured, every finding in euros.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
  },

  // Bewijspaneel in de hero (Figma 75:818). {n} = aantal cases met een cijfer.
  proof: {
    title: "Published results",
    countLabel: { one: "{n} case", other: "{n} cases" },
    footnote: "Measured against the baseline",
    anchor: "Read the cases",
    rows: {
      "ciaobella-fashion": { eyebrow: "Ciao Bella Fashion · Stack Rebuild" },
      plumelle: { eyebrow: "Plumelle · Performance Layer" },
    },
  },

  // Uitgelichte case (Figma 75:867).
  featured: {
    label: "01 — Featured case",
    mobileLabel: "01 — Cases",
    title: "Same traffic. Same budget. More revenue.",
    linkLabel: "Read the case",
  },

  // "More work" plus de kaart "Your store next" (Figma 75:893).
  more: {
    label: "02 — More work",
    title: "Every engagement starts with a measurement.",
    linkLabel: "Read the case",
    next: {
      eyebrow: "Your store next",
      title: "Where does your store leak revenue?",
      body: "The Revenue Leak Audit measures all five layers on your store and translates every finding into an amount per month and per year.",
      amountPlaceholder: "€ —",
      link: "Request a Revenue Leak Audit",
    },
  },

  // "How every case runs" (Figma 75:953). {n} = funnelStep ("01"), {stage} = naam van de fase.
  route: {
    label: "03 — How every case runs",
    mobileLabel: "02 — How every case runs",
    title: "Find. Fix. Fine-tune.",
    intro:
      "Every case follows the same route: measure where revenue leaks, fix what demonstrably costs money, then keep improving month after month.",
    step: "Step {n} · {stage}",
    stages: {
      "revenue-leak-audit": "Find",
      "stack-rebuild": "Fix",
      "performance-layer": "Fine-tune",
    },
    link: "View service",
  },

  // Quote (Figma 75:919): alleen het label, de quote zelf komt uit Sanity.
  quote: {
    label: "In their words",
  },

  // FAQ (Figma 75:981).
  faq: {
    label: "04 — FAQ",
    mobileLabel: "03 — FAQ",
    title: "Frequently asked questions.",
  },

  // Slot-CTA (Figma 75:999).
  cta: {
    title: "Do you know where your revenue leaks?",
    intro:
      "The Revenue Leak Audit measures all five layers on your store and translates every finding into an amount per month and per year.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "Book an intro call",
  },
} satisfies {
  metadata: { title: string; description: string };
  hero: HeroCopy;
  proof: {
    title: string;
    countLabel: { one: string; other: string };
    footnote: string;
    anchor: string;
    rows: Record<ProofCaseSlug, { eyebrow: string }>;
  };
  featured: { label: string; mobileLabel: string; title: string; linkLabel: string };
  more: {
    label: string;
    title: string;
    linkLabel: string;
    next: { eyebrow: string; title: string; body: string; amountPlaceholder: string; link: string };
  };
  route: {
    label: string;
    mobileLabel: string;
    title: string;
    intro: string;
    step: string;
    stages: Record<RouteServiceId, string>;
    link: string;
  };
  quote: { label: string };
  faq: { label: string; mobileLabel: string; title: string };
  cta: CtaCopy;
};
