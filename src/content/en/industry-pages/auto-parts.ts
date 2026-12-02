// Copy van de sectorpagina /industries/auto-parts (Engels). De IndustryCopy is letterlijk verhuisd uit
// src/content/en/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy (nav, footer,
// sitemap en overzicht lezen die). Labels die op alle sectorpagina's gelijk zijn staan in ./common.ts.

import type { IndustryCopy } from "../../types";

export const industryCopy: IndustryCopy = {
  name: "Auto & Parts",
  seoTitle: "Shopify for Auto Parts Stores",
  navDescription: "Fitment data, huge catalogs and part numbers that have to be exactly right.",
  oneLiner:
    "Deep catalogs, fitment data and search behaviour make auto parts one of the most technically demanding stores you can run.",
  heroTitle: "In auto parts, the wrong result costs you twice.",
  heroLede:
    "A buyer who orders a part that doesn’t fit costs you the order, the return, the shipping and the trust. Catalog depth, fitment data and search behaviour make this one of the most technically demanding stores you can run.",
  symptoms: [
    "Search returns the wrong part number, or nothing at all",
    "Returns from wrong-fit orders eat the margin on the order",
    "Filtered category pages with thousands of variants crawl on mobile",
    "The fitment or year/make/model tool is a third-party app that blocks the page",
    "Product data arrives from a supplier feed nobody fully trusts",
    "AI assistants name competitors' part numbers instead of yours",
  ],
  forWho: [
    "You run tens of thousands of SKUs with real fitment data behind them",
    "You already buy traffic on part numbers and want it to land on a page that loads",
    "Returns from wrong-fit orders are a line on your P&L, not an incident",
  ],
  notForWho: [
    "You sell a handful of universal accessories: your leak almost certainly doesn’t sit in catalog architecture",
  ],
  whatWeDo: [
    "Speed on deep category, filter and search pages, not just the homepage",
    "Fitment and search tooling that runs without blocking the page",
    "Catalog and variant architecture that can carry the SKU count",
    "Supplier feed handling that fails loudly instead of silently",
    "Part numbers, OEM references and fitment attributes structured for search and AI assistants",
    "Checkout measured on mobile, on the device your buyer actually uses",
  ],
  band: {
    alt: "Aisle in an auto parts warehouse, shelves stacked with boxed components",
    statement: "A catalog this deep only earns money if search can find the right part.",
  },
  faq: [
    {
      question: "Do you build fitment or year/make/model systems yourselves?",
      answer:
        "We assess what you have and rebuild the part that leaks. Sometimes that means replacing a heavy third-party widget, sometimes moving fitment data into your own catalog structure.",
    },
    {
      question: "Our catalog comes from a supplier feed. Can you work with that?",
      answer:
        "Yes, and that feed is usually part of the problem. We look at how it enters the store, what it overwrites, and what happens when it breaks, because a silent feed failure is a leak that runs for weeks before anyone notices.",
    },
    {
      question: "How is this different from a regular Revenue Leak Audit?",
      answer:
        "The model is the same five layers. What changes is where we look hardest. In auto parts the weight sits in catalog architecture, search and fitment data, so that’s where the audit goes deep.",
    },
  ],
  cta: {
    heading: "Find out what wrong-fit traffic costs you.",
    body: "The Revenue Leak Audit measures all five layers on your catalog and translates them into an amount per month and per year.",
  },
};

// Tekst in de hero-illustratie (src/containers/industries/auto-parts/illustration.tsx, Figma 46:837): een
// zoekopdracht naar een onderdeel, drie resultaten waarvan er één past, en de rekensom eronder. Labels in
// gewone hoofdletters; de illustratie zet ze zelf in kapitalen. Het type volgt automatisch (zie hieronder)
// en de NL-versie moet dezelfde vorm hebben, anders faalt de typecheck.
export const illustrationCopy = {
  /** Zoekveld: onderdeel en voertuig, in de illustratie gescheiden door een punt. */
  search: { part: "brake disc", vehicle: "golf 2019" },
  resultsLabel: "Results",
  fits: "Fits",
  noFit: "No fit",
  /** Precies één resultaat heeft fits: true; dat krijgt de gouden rand en het vinkje. */
  results: [
    { name: "Brake disc, front", note: "Fits your vehicle", fits: true },
    { name: "Brake disc, front", note: "Previous model", fits: false },
    { name: "Brake disc, rear", note: "Universal", fits: false },
  ],
  /** Rekensom onderaan: "WRONG FIT = ORDER + RETURN + SHIPPING". */
  cost: { result: "Wrong fit", parts: ["Order", "Return", "Shipping"] },
};

export type IllustrationCopy = typeof illustrationCopy;
