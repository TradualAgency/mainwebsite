// Copy van /services/predictive-layer (Engels), letterlijk uit Figma "Service — Predictive Layer" (70:1238).
// Uitzondering: Figma schrijft alleen het eerste FAQ-antwoord uit. De antwoorden op vraag 2 en 3
// zijn concepten die alleen steunen op wat deze pagina zelf zegt; ze moeten nog gereviewd worden.
// Hrefs en de geometrie van de illustratie staan in src/content/shared/service-pages/predictive-layer.ts.

import type { SubPageCopy, TwoCellCopy } from "../../service-pages/types";
import type { PredictiveNodeId } from "../../shared/service-pages/predictive-layer";

export const predictiveLayerCopy = {
  hero: {
    label: "Step 04 · alongside Performance Layer — Predictive Layer",
    title: "Know what your customers will do next.",
    lede: "Predictions on your own customer and order data: who buys again, who’s about to drop off, what they’ll buy next and what to stock. Retrained every month.",
    primaryCta: "Book an intro call",
    secondaryCta: "View the route",
  },

  whatYouGet: {
    label: "01 — What you get",
    title: "What you get",
    items: [
      "Repurchase and lifetime value predictions per customer",
      "Churn risk signals before customers drop off",
      "Product recommendations based on purchase behaviour",
      "Demand forecasts per product for purchasing and stock",
      "Monthly retraining, reported in euros",
    ],
  },

  // "What we predict" (Figma 71:1058). De kaart links bevat Figma's voorbeeldwaarden; de keys zijn
  // veldnamen en blijven in elke taal gelijk.
  twoCell: {
    label: "02 — What we predict",
    title: "A signal for every customer, and every product.",
    intro:
      "Trained on your own Shopify orders and customer data. Not a generic benchmark: your customers, your products, retrained every month.",
    left: {
      eyebrow: "Per customer",
      title: "What each customer does next",
      body: "Every customer gets a profile with predictions you can act on: in email, in ads, in your shop.",
      fields: [
        { key: "customer", value: "#10482" },
        { key: "orders", value: "3" },
        { key: "last_order", value: "41 days ago" },
        { key: "repurchase_window", value: "Next 14 days" },
        { key: "churn_risk", value: "Low" },
        { key: "next_product", value: "Linen shirt, sand" },
      ],
      footer: "→ Used in email flows, ad audiences and on-site recommendations",
    },
    right: {
      eyebrow: "What we predict",
      title: "Four predictions, one data set",
      body: "We start with the prediction that’s worth the most for your shop, and add the others from there.",
      rows: [
        {
          title: "Repurchase & lifetime value",
          body: "Who buys again, when, and what a customer is worth over a year.",
        },
        { title: "Churn risk", body: "Who is about to drop off, so you can act in time." },
        { title: "Product recommendations", body: "What each customer is most likely to buy next." },
        { title: "Demand & stock", body: "What to reorder, and when, per product." },
      ],
    },
  },

  qualifier: {
    label: "03 — Who it’s for",
    title: "Is this for you?",
    forYou: {
      label: "For you if",
      items: [
        "You have a solid order and customer history in Shopify",
        "Your tracking is reliable, after an audit or rebuild",
        "You want more revenue from existing customers, not only new traffic",
        "Purchasing and stock decisions now run on gut feeling",
      ],
    },
  },

  steps: {
    label: "04 — How it works",
    title: "How it works.",
    steps: [
      {
        title: "Connect data",
        body: "Shopify orders, customer data and email behaviour, brought together and cleaned.",
      },
      { title: "Train models", body: "Predictions trained on your own customer and order history." },
      {
        title: "Signals",
        body: "Who’s about to buy again, who might drop off, which products will move.",
      },
      {
        title: "Activate",
        body: "In email flows, ad audiences, on-site recommendations and purchasing.",
      },
      {
        title: "Measure & retrain",
        body: "Were the predictions right, and what did they deliver in euros?",
      },
    ],
    after: {
      label: "After this",
      text: "Ready for the next step? Agentic Readiness gets you ready for AI agents, as buyers and as colleagues.",
      cta: "Agentic Readiness",
    },
  },

  faq: {
    label: "05 — FAQ",
    title: "Questions about the Predictive Layer.",
    items: [
      {
        question: "How much data do you need?",
        answer:
          "Enough order and customer history to learn from. The data check in the audit shows whether you’re ready to start.",
      },
      {
        // CONCEPT (niet in Figma): steunt op het herolabel, "Who it's for" en de stappen.
        question: "How does this relate to the Performance Layer?",
        answer:
          "The Predictive Layer runs alongside the Performance Layer, not instead of it. It builds on reliable tracking and clean customer and order data, and turns that data into predictions you use in email flows, ad audiences, on-site recommendations and purchasing.",
      },
      {
        // CONCEPT (niet in Figma): noemt bewust geen tools die Figma niet noemt.
        question: "Which tools do you work with?",
        answer:
          "We start from your Shopify orders, customer data and email behaviour. The predictions then go where you already work: your email flows, ad audiences, on-site recommendations and purchasing. Which tools that involves depends on your own stack.",
      },
    ],
  },

  cta: {
    title: "See what your customers will do next.",
    intro: "Monthly predictions on your own customer and order data, reported in euros.",
    primaryCta: "Book an intro call",
    secondaryCta: "Start with an audit",
  },

  // Hero-illustratie (Figma 70:1261): aslabels van de grafiek en de drie knooppunten bovenaan.
  illustration: {
    history: "History",
    today: "Today",
    forecast: "Forecast",
    nodes: {
      repurchase: "Repurchase",
      churn: "Churn risk",
      demand: "Demand",
    },
  },
} satisfies SubPageCopy & {
  twoCell: TwoCellCopy;
  illustration: { history: string; today: string; forecast: string; nodes: Record<PredictiveNodeId, string> };
};
