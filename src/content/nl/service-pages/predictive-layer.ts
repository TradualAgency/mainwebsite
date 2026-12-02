// Copy van /nl/services/predictive-layer (Nederlands). Zelfde vorm als de Engelse versie: het type komt
// van de EN-export, dus een ontbrekende of extra sleutel is een compileerfout. Terminologie volgt
// servicesCopy["predictive-layer"] in src/content/nl/services.ts; de voorbeeldwaarde "Linnen overhemd,
// zand" staat ook zo op de homepage. FAQ-antwoord 2 en 3 zijn concepten (zie de Engelse copy).

import type { predictiveLayerCopy as en } from "../../en/service-pages/predictive-layer";

export const predictiveLayerCopy: typeof en = {
  hero: {
    label: "Stap 04 · naast Performance Layer — Predictive Layer",
    title: "Weet wat je klanten hierna gaan doen.",
    lede: "Voorspellingen op je eigen klant- en orderdata: wie opnieuw koopt, wie op het punt staat af te haken, wat ze hierna kopen en wat je op voorraad moet hebben. Elke maand opnieuw getraind.",
    primaryCta: "Plan een gesprek",
    secondaryCta: "Bekijk de route",
  },

  whatYouGet: {
    label: "01 — Wat je krijgt",
    title: "Wat je krijgt",
    items: [
      "Voorspellingen van herhaalaankopen en lifetime value per klant",
      "Signalen van churnrisico voordat klanten afhaken",
      "Productaanbevelingen op basis van koopgedrag",
      "Vraagvoorspellingen per product voor inkoop en voorraad",
      "Elke maand opnieuw getraind, gerapporteerd in euro's",
    ],
  },

  twoCell: {
    label: "02 — Wat we voorspellen",
    title: "Een signaal voor elke klant, en elk product.",
    intro:
      "Getraind op je eigen Shopify-orders en klantdata. Geen generieke benchmark: jouw klanten, jouw producten, elke maand opnieuw getraind.",
    left: {
      eyebrow: "Per klant",
      title: "Wat elke klant hierna doet",
      body: "Elke klant krijgt een profiel met voorspellingen waar je iets mee kunt: in e-mail, in advertenties, in je webshop.",
      fields: [
        { key: "customer", value: "#10482" },
        { key: "orders", value: "3" },
        { key: "last_order", value: "41 dagen geleden" },
        { key: "repurchase_window", value: "Komende 14 dagen" },
        { key: "churn_risk", value: "Laag" },
        { key: "next_product", value: "Linnen overhemd, zand" },
      ],
      footer: "→ Gebruikt in e-mailflows, advertentiedoelgroepen en aanbevelingen in je webshop",
    },
    right: {
      eyebrow: "Wat we voorspellen",
      title: "Vier voorspellingen, één dataset",
      body: "We beginnen met de voorspelling die voor jouw webshop het meest waard is, en vullen van daaruit aan met de rest.",
      rows: [
        {
          title: "Herhaalaankoop & lifetime value",
          body: "Wie opnieuw koopt, wanneer, en wat een klant over een jaar waard is.",
        },
        { title: "Churnrisico", body: "Wie op het punt staat af te haken, zodat je op tijd kunt ingrijpen." },
        { title: "Productaanbevelingen", body: "Wat elke klant hierna het waarschijnlijkst koopt." },
        { title: "Vraag & voorraad", body: "Wat je wanneer moet bijbestellen, per product." },
      ],
    },
  },

  qualifier: {
    label: "03 — Voor wie het is",
    title: "Is dit iets voor jou?",
    forYou: {
      label: "Voor jou als",
      items: [
        "Je hebt een stevige order- en klantgeschiedenis in Shopify",
        "Je tracking is betrouwbaar, na een audit of rebuild",
        "Je wilt meer omzet uit bestaande klanten, niet alleen uit nieuw verkeer",
        "Inkoop- en voorraadbeslissingen gaan nu op gevoel",
      ],
    },
  },

  steps: {
    label: "04 — Hoe het werkt",
    title: "Hoe het werkt.",
    steps: [
      {
        title: "Data koppelen",
        body: "Shopify-orders, klantdata en e-mailgedrag, samengebracht en opgeschoond.",
      },
      { title: "Modellen trainen", body: "Voorspellingen getraind op je eigen klant- en ordergeschiedenis." },
      {
        title: "Signalen",
        body: "Wie op het punt staat opnieuw te kopen, wie kan afhaken, welke producten gaan lopen.",
      },
      {
        title: "Activeren",
        body: "In e-mailflows, advertentiedoelgroepen, aanbevelingen in je webshop en inkoop.",
      },
      {
        title: "Meten & hertrainen",
        body: "Klopten de voorspellingen, en wat leverden ze op in euro's?",
      },
    ],
    after: {
      label: "Hierna",
      text: "Klaar voor de volgende stap? Agentic Readiness maakt je klaar voor AI-agents, als koper en als collega.",
      cta: "Agentic Readiness",
    },
  },

  faq: {
    label: "05 — FAQ",
    title: "Vragen over de Predictive Layer.",
    items: [
      {
        question: "Hoeveel data heb je nodig?",
        answer:
          "Genoeg order- en klantgeschiedenis om van te leren. De datacheck in de audit laat zien of je klaar bent om te beginnen.",
      },
      {
        // CONCEPT (niet in Figma), vertaling van het Engelse concept.
        question: "Hoe verhoudt dit zich tot de Performance Layer?",
        answer:
          "De Predictive Layer draait naast de Performance Layer, niet in plaats daarvan. Hij bouwt op betrouwbare tracking en schone klant- en orderdata, en maakt van die data voorspellingen die je inzet in e-mailflows, advertentiedoelgroepen, aanbevelingen in je webshop en inkoop.",
      },
      {
        // CONCEPT (niet in Figma), vertaling van het Engelse concept.
        question: "Met welke tools werken jullie?",
        answer:
          "We beginnen bij je Shopify-orders, klantdata en e-mailgedrag. De voorspellingen gaan daarna naar waar je al werkt: je e-mailflows, advertentiedoelgroepen, aanbevelingen in je webshop en je inkoop. Welke tools daarbij horen, hangt af van je eigen stack.",
      },
    ],
  },

  cta: {
    title: "Zie wat je klanten hierna gaan doen.",
    intro: "Elke maand voorspellingen op je eigen klant- en orderdata, gerapporteerd in euro's.",
    primaryCta: "Plan een gesprek",
    secondaryCta: "Begin met een audit",
  },

  illustration: {
    history: "Historie",
    today: "Vandaag",
    forecast: "Voorspelling",
    nodes: {
      // Korter dan "Herhaalaankoop": dat label liep in de illustratie tot ±10px tegen het volgende knooppunt.
      repurchase: "Herhaalkoop",
      churn: "Churnrisico",
      demand: "Vraag",
    },
  },
};
