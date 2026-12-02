// Copy van /about (Engels), letterlijk uit Figma "About — desktop" (98:776), met deze afwijkingen:
// - Metadata komt ongewijzigd uit de oude next-intl-namespace AboutPage.metadata.
// - De alt-teksten van de beelden komen uit AboutPage.origin/team.imageAlt (Figma heeft er geen).
// Het mobiele frame (99:810) kort in de hero-kaart twee waarden in en laat de rij "Company" weg;
// hier staat bewust één set tekst (de desktopversie), de rij verbergt de component op mobiel.
// FAQ-vragen staan in aboutFaqs (src/content/en/faqs.ts), de slot-CTA in company-pages/final-cta.ts,
// hrefs en beelden in src/content/shared/company-pages/about.ts.

import type { AboutPageCopy } from "../../company-pages/about";

export const aboutPageCopy = {
  metadata: {
    title: "About",
    description:
      "Tradual is The E-commerce Performance Company. We build the engine behind e-commerce brands: speed, infrastructure, and the right stack.",
  },

  // Hero (Figma 98:790).
  hero: {
    label: "About",
    title: "We build the engine behind e-commerce brands.",
    lede: "Tradual is The E-commerce Performance Company. We measure where your store leaks revenue, the Revenue Leak, and fix it through audit, rebuild, and an ongoing performance layer.",
    primaryCta: "Book an intro call",
    secondaryCta: "View our work",
  },

  // Key/value-kaart in de hero (Figma 98:1012).
  howWeWork: {
    title: "Tradual — how we work",
    rows: {
      company: { key: "Company", value: "The E-commerce Performance Company" },
      team: { key: "Team", value: "Senior only" },
      contact: { key: "Who you talk to", value: "The engineers on your stack" },
      engagements: { key: "Engagements", value: "Deliberately limited" },
      reporting: { key: "Reporting", value: "In euros, not dashboards" },
    },
    flow: ["Audit", "Rebuild", "Performance layer"],
  },

  // Missie (Figma 98:870).
  mission: {
    label: "01 — Our mission",
    text: "An e-commerce world where every brand captures the full revenue potential of the demand it has already earned. Where the foundation accelerates growth instead of holding it back.",
  },

  // Where it started (Figma 98:828).
  origin: {
    label: "02 — Where it started",
    title: "Where it started",
    lead: "Tradual is built on a simple conviction: most brands leave revenue on the table that they've already earned, simply because the technical foundation underneath can't keep up. Not for lack of traffic, but because of speed, checkout friction, or tracking that doesn't add up.",
    body: "We combine deep technical expertise with a sharp eye for measurable impact, so every technical choice translates into euros, not assumptions.",
    imageAlt: "Tradual story",
  },

  // The team (Figma 98:1040).
  team: {
    label: "03 — The team",
    title: "Small team, senior hands on the work",
    paragraphs: [
      "At Tradual you work directly with the people who also do the work. The engineer who analyses your stack is the same one who repairs it, no account manager in between.",
      "That's why we deliberately take on a limited number of engagements at a time. Better a few brands where we actually get the foundation right than a full calendar with half results.",
    ],
    points: [
      "Direct contact with the engineers working on your stack",
      "Senior only, no juniors learning on your store",
      "Deliberately a limited number of engagements at a time",
      "Reporting in euros, not dashboards",
    ],
    imageAlt: "Shopify storefront and code editor side by side on one screen",
  },

  // FAQ (Figma 98:930).
  faq: {
    label: "04 — FAQ",
    title: "Frequently asked questions.",
  },
} satisfies AboutPageCopy;
