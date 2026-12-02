// Copy van de sectorpagina /industries/food-beverage (Engels). De IndustryCopy is letterlijk verhuisd uit
// src/content/en/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy (nav, footer,
// sitemap en overzicht lezen die). Labels die op alle sectorpagina's gelijk zijn staan in ./common.ts.

import type { IndustryCopy } from "../../types";

export const industryCopy: IndustryCopy = {
  name: "Food & Beverage",
  seoTitle: "Shopify for Food & Beverage Brands",
  navDescription: "Subscriptions, repeat purchase and mobile traffic, where every extra second costs reorders.",
  oneLiner:
    "Repeat purchase is the whole model, and it runs through a checkout, a subscription layer and a data trail that all have to work every time.",
  heroTitle: "In food and beverage, the second order is the business.",
  heroLede:
    "Your margin lives in repeat purchase, and repeat purchase lives in a checkout, a subscription layer and an email flow that have to work every single time. When one of them drops a percent, it compounds every month.",
  symptoms: [
    "Subscription management runs through an app your customers avoid",
    "Cancellations happen because pausing is harder than cancelling",
    "Mobile checkout drops off far harder than desktop, on impulse-driven traffic",
    "You can see which channel produces first orders, but not second ones",
    "Bundles and mix-and-match were built with apps that fight each other",
    "Shipping cost for chilled or heavy orders surprises buyers at the last step",
  ],
  forWho: [
    "Repeat purchase or subscription is a real part of your revenue, not an experiment",
    "Most of your traffic is mobile and impulse-driven",
    "You’re buying traffic without knowing which of it comes back",
  ],
  notForWho: [
    "You sell one-off gift boxes with no repeat motion: the subscription layer isn’t where your money is",
  ],
  whatWeDo: [
    "Make pausing, skipping and changing a subscription easier than cancelling it",
    "Separate churn caused by friction from churn that was always going to happen",
    "Rebuild mobile checkout for impulse traffic, including wallets and one-tap paths",
    "Show shipping and delivery reality early instead of at the last step",
    "Untangle bundle and mix-and-match apps that were stacked over the years",
    "Tracking that connects an acquisition channel to a second and third order",
  ],
  band: {
    alt: "Glass bottles moving along a stainless steel bottling line",
    statement: "Churn that starts with a hard-to-find pause button isn’t churn. It’s friction.",
  },
  faq: [
    {
      question: "We use a subscription app. Do we have to replace it?",
      answer:
        "Not by default. Most of the friction sits in the customer-facing flows around it, not in the app itself. We measure where subscribers drop out before recommending a migration.",
    },
    {
      question: "Our churn is high. Is that a tech problem?",
      answer:
        "Partly. Some churn is genuine and no interface fixes it. What we can measure is the share that leaves because pausing was harder than cancelling, and that share is usually bigger than people expect.",
    },
    {
      question: "Why would AI findability matter for food and beverage?",
      answer:
        "Because a question like \"which oat milk subscription should I get\" is now asked of an assistant as often as a search engine. If your product data can’t answer it, the assistant names someone else.",
    },
  ],
  cta: {
    heading: "See what your second order is worth.",
    body: "The Revenue Leak Audit measures checkout, subscription flows and tracking, and translates the friction into an amount per month and per year.",
  },
};

// Tekst in de hero-illustratie (src/containers/industries/food-beverage/illustration.tsx, Figma 46:1536).
// Het type volgt automatisch (zie hieronder) en de NL-versie moet dezelfde vorm hebben, anders faalt de
// typecheck. De illustratie zet alles in hoofdletters; hier staat gewone zinsopbouw.
export const illustrationCopy = {
  /** Label linksboven (47:5482). */
  label: "Repeat orders",
  /** Labels onder de drie bestelknopen op de tijdlijn (47:5487, 47:5491, 47:5495). */
  orders: ["Order 1", "Order 2", "Order 3"] as [string, string, string],
  /** Gouden label boven het beslispunt (47:5500). */
  options: "Pause · Skip · Change",
  /** Label naast het gestippelde opzegvak (47:5505). */
  cancel: "Cancel",
  /** Onderschrift onderaan (47:5506). */
  caption: "Make pausing easier than cancelling",
};

export type IllustrationCopy = typeof illustrationCopy;
