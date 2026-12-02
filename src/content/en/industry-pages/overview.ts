// Copy van /industries (Engels), letterlijk uit Figma "Industries — desktop" (45:733), met deze
// afwijkingen:
// - De titel van "Same route" noemt geen aantal diensten (besluit eigenaar; Figma: "Same four
//   services. A different starting layer."): de site heeft er inmiddels vijf, de tabel toont er vier.
// - Metadata komt ongewijzigd uit de oude next-intl-namespace IndustriesPage.metadata (verwijderd).
// Sectornamen, one-liners en paden komen uit het register (getIndustries), de laagnamen uit
// homeCopy.leakLayers en de FAQ-vragen uit industriesFaqs (src/content/en/faqs.ts). Hrefs staan in
// src/content/shared/industry-pages/overview.ts.

import type { IndustryId } from "../../types";
import type { CtaCopy, HeroCopy } from "../../service-pages/types";
import type { RouteTableServiceId } from "../../shared/industry-pages/overview";

export const industriesOverviewCopy = {
  metadata: {
    title: "Industries",
    description:
      "Auto & Parts, B2B & Wholesale, Retail & Homegoods, and Food & Beverage. The same five-layer model, applied where each sector actually leaks revenue.",
  },

  hero: {
    label: "Industries",
    title: "Same five layers. Different places the money leaks.",
    lede: "Every store leaks revenue somewhere between demand and checkout. Where it leaks hardest depends on what you sell. These are the four sectors where we know where to look first.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "View all services",
  },

  sectors: {
    label: "01 — Four sectors",
    title: "Where we go deep",
    intro: "Not a different service per sector. The same route, pointed at the layer that costs you the most.",
    signalsLabel: "Signals we see",
    // {name} = sectornaam uit het register.
    cta: "View {name}",
    // Twee ingekorte signalen per sector (Figma 45:787 e.v.); de volledige lijst staat op de sectorpagina.
    signals: {
      "auto-parts": [
        "Search returns the wrong part number, or nothing at all",
        "Returns from wrong-fit orders eat the margin on the order",
      ],
      "b2b-wholesale": [
        "Buyers see consumer prices for a second before their tier kicks in",
        "Your sales team re-enters orders the store could have taken",
      ],
      "retail-homegoods": [
        "Product imagery dominates your page weight on mobile",
        "A configurator runs as a third-party script on every page",
      ],
      "food-beverage": [
        "Cancellations happen because pausing is harder than cancelling",
        "You see which channel produces first orders, but not second ones",
      ],
    },
  },

  route: {
    label: "02 — Same route",
    // Harde spatie in "starting layer", zodat "layer." op desktop niet alleen op de tweede regel staat.
    title: "Same route. A different starting\u00a0layer.",
    intro: "The audit always comes first. What follows depends on where your sector usually leaks.",
    sectorColumn: "Sector",
    included: "Part of the route",
    excluded: "Not part of the route",
    // Kolomkoppen van de tabel en de stappen van de mobiele routeregel.
    services: {
      "revenue-leak-audit": "Audit",
      "stack-rebuild": "Rebuild",
      "performance-layer": "Performance Layer",
      "agentic-readiness": "Agentic Readiness",
    },
  },

  faq: {
    label: "03 — FAQ",
    title: "What people ask us about this.",
  },

  cta: {
    title: "Whichever sector you’re in, you start by measuring.",
    intro: "The Revenue Leak Audit scans all five layers and translates every finding into an amount per month and per year.",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "View all services",
  },
} satisfies {
  metadata: { title: string; description: string };
  hero: HeroCopy;
  sectors: {
    label: string;
    title: string;
    intro: string;
    signalsLabel: string;
    cta: string;
    signals: Record<IndustryId, [string, string]>;
  };
  route: {
    label: string;
    title: string;
    intro: string;
    sectorColumn: string;
    included: string;
    excluded: string;
    services: Record<RouteTableServiceId, string>;
  };
  faq: { label: string; title: string };
  cta: CtaCopy;
};
