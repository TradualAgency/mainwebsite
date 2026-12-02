// Copy van de sectorpagina /industries/b2b-wholesale (Engels). De IndustryCopy is letterlijk verhuisd uit
// src/content/en/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy (nav, footer,
// sitemap en overzicht lezen die). Labels die op alle sectorpagina's gelijk zijn staan in ./common.ts.

import type { IndustryCopy } from "../../types";

export const industryCopy: IndustryCopy = {
  name: "B2B & Wholesale",
  seoTitle: "Wholesale Ecommerce on Shopify",
  navDescription: "Logins, price tiers and bulk orders on a storefront built for consumers.",
  oneLiner:
    "A B2B buyer places a different order than a consumer, on a storefront that was built for consumers.",
  heroTitle: "Your B2B buyers order differently. Your storefront doesn’t know that.",
  heroLede:
    "Logins, customer-specific pricing, quantity breaks, repeat orders, purchase orders. Every one of those usually runs through apps stacked on a checkout designed for one consumer buying one item. That layer is where revenue leaks, quietly.",
  symptoms: [
    "Customer-specific pricing runs through an app that has to load before prices are correct",
    "Buyers see consumer prices for a second before their tier kicks in",
    "Reordering means searching the catalog again instead of repeating an order",
    "Quote and purchase-order requests leave the store and land in an inbox",
    "Your sales team re-enters orders by hand that the store could have taken",
    "The account area is a platform default no buyer wants to use twice",
  ],
  forWho: [
    "A meaningful share of your revenue comes from returning accounts, not first-time buyers",
    "You run tiered or customer-specific pricing and it’s held together with apps",
    "Your sales team spends hours on orders the storefront could have handled",
  ],
  notForWho: [
    "You sell B2B entirely offline and the store is a brochure: fix the sales process before the stack",
  ],
  whatWeDo: [
    "Move pricing logic out of the render path so buyers never see the wrong price",
    "Rebuild reordering and bulk entry around how your accounts actually buy",
    "Bring quotes and purchase orders into the store instead of into an inbox",
    "Measure what manual order entry costs you per month",
    "Cut the app stack that was bought to patch B2B onto a consumer checkout",
    "Tracking that separates account revenue from anonymous traffic",
  ],
  band: {
    alt: "Rows of shrink-wrapped pallets in a wholesale distribution centre",
    statement: "The pricing layer your buyers wait for is the layer that costs you orders.",
  },
  faq: [
    {
      question: "Do we need a higher platform tier for this?",
      answer:
        "Not always. Native B2B functionality solves part of it and costs less to maintain than a stack of apps. Which parts you need depends on your pricing and approval flows: that’s what the audit answers.",
    },
    {
      question: "Our sales team says the store can’t handle our pricing.",
      answer:
        "That’s usually true of the current setup and untrue of the platform. The interesting question is which pricing rules are genuinely complex, and which are only historically complicated.",
    },
    {
      question: "Can you keep our ERP in sync?",
      answer:
        "We look at how orders and pricing move between ERP and store, and where that sync silently fails. A feed that breaks quietly is one of the most expensive leaks we find.",
    },
  ],
  cta: {
    heading: "See what your B2B layer actually costs.",
    body: "The Revenue Leak Audit measures pricing, checkout and reordering on your store, and translates the friction into an amount per month.",
  },
};

// Tekst in de hero-illustratie (src/containers/industries/b2b-wholesale/illustration.tsx, Figma 46:1070).
// Het type volgt automatisch (zie hieronder) en de NL-versie moet dezelfde vorm hebben, anders faalt de
// typecheck. De twee prijslabels en beide bijschriften staan in gewone schrijfwijze; de illustratie zet
// ze in hoofdletters, zoals Figma ze toont.
export const illustrationCopy = {
  /** Accountkop boven de productkaart. */
  account: "Account · Tier B",
  /** Productnaam in de kaart. */
  product: "Pallet wrap, 23 µm",
  /** Label boven de doorgestreepte consumentenprijs. */
  consumerPrice: "Consumer price",
  /** Label boven de gouden staffelprijs. */
  tierPrice: "Your tier price",
  /** Bijschrift onder de productkaart (goud). */
  priceCaption: "In the first render, not after an app loads",
  /** Knop links: herhaalorder. */
  reorder: "Reorder last order",
  /** Knop rechts: offerte. */
  quote: "Request a quote",
  /** Bijschrift onder de knoppen. */
  actionsCaption: "In the store, not in an inbox",
};

export type IllustrationCopy = typeof illustrationCopy;
