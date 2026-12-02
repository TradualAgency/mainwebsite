// Copy van /nl/services/revenue-leak-audit (Nederlands). Zelfde vorm als de Engelse versie: het type
// komt van de EN-export, dus een ontbrekende of extra sleutel is een compileerfout. Waar de Engelse
// tekst gelijk is aan bestaande copy staat de bestaande vertaling uit src/content/nl/services.ts en
// src/content/nl/home.ts; de laagnamen komen uit src/content/nl/revenue-leak.ts.

import type { revenueLeakAuditCopy as en } from "../../en/service-pages/revenue-leak-audit";

export const revenueLeakAuditCopy: typeof en = {
  hero: {
    label: "Stap 01 — Revenue Leak Audit",
    title: "Weet binnen een paar weken hoeveel omzet je webshop laat liggen.",
    lede: "We scannen je shop over vijf lagen, van laadtijd tot checkout tot vindbaarheid voor AI, en vertalen elk technisch probleem naar een bedrag per maand en per jaar. Geen lijst met verbeterpunten: een businesscase.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
  },

  whatYouGet: {
    label: "01 — Wat je krijgt",
    title: "Wat je krijgt",
    items: [
      "Totaal omzetverlies per maand en per jaar",
      "Uitsplitsing over de vijf lagen van het Revenue Leak-model",
      "Per bevinding: geschatte euro-impact en prioriteit",
      "Core Web Vitals en Lighthouse-scores",
      "Analyse van tracking, consent mode en attributieverlies",
      "Checkout-walkthrough op mobiel",
      "Overzicht van app-kosten en besparingspotentieel",
      "Een roadmap gesorteerd op impact",
      "Een sessie van een uur om het rapport door te nemen",
    ],
  },

  qualifier: {
    label: "02 — Voor wie het is",
    title: "Is dit iets voor jou?",
    forYou: {
      label: "Voor jou als",
      items: [
        "Je investeert al serieus in verkeer en wilt weten of de fundering dat aankan",
        "Je vermoedt dat er omzet weglekt, maar hebt de cijfers niet om het aan te tonen",
        "Je wilt een onderbouwde businesscase voordat je in een rebuild investeert",
      ],
    },
    notForYou: {
      label: "Niet voor jou als",
      items: [
        "Je shop heeft nog nauwelijks verkeer. Waar niemand komt, valt niets te lekken",
        "Je zoekt alleen een nieuw design. Wij meten eerst, mooi komt daarna",
        "Je wilt horen dat alles goed gaat. Daarvoor bel je je moeder",
      ],
    },
  },

  steps: {
    label: "03 — Hoe het werkt",
    title: "Hoe het werkt.",
    steps: [
      {
        title: "Scannen",
        body: "We meten je shop van buitenaf: snelheid, architectuur, tracking, checkout, SEO en app-kosten. Dieper met toegang tot Shopify, analytics of advertenties.",
      },
      {
        title: "Vertalen",
        body: "Elke technische bevinding wordt een geschat omzetverlies per maand en per jaar, met de meting erbij.",
      },
      {
        title: "Prioriteren",
        body: "Bevindingen worden gerangschikt op euro-impact, niet op technisch gewicht, zodat je weet waar je moet beginnen.",
      },
      {
        title: "Doornemen",
        body: "In een sessie van een uur nemen we het rapport door en bepalen we samen de volgende stap.",
      },
    ],
    after: {
      label: "Hierna",
      text: "Jij kiest: zelf uitvoeren met de roadmap, een Stack Rebuild, of de Performance Layer.",
      cta: "Bekijk de route",
    },
  },

  faq: {
    label: "04 — FAQ",
    title: "Vragen over de audit.",
    items: [
      {
        question: "Hoe lang duurt een audit?",
        answer:
          "Reken op een paar weken, afhankelijk van de scandiepte en hoe snel we toegang krijgen tot de systemen die we nodig hebben.",
      },
      {
        question: "Wat als jullie niets vinden?",
        answer:
          "Dan ben je gezonder dan je dacht. Dat komt zelden voor bij merken met substantieel verkeer, maar als het gebeurt hoor je dat ook, inclusief waarom je fundering al goed in orde is.",
      },
      {
        question: "Moet ik daarna verder met Tradual?",
        answer:
          "Nee. Het rapport en de roadmap zijn van jou. Je kunt zelf uitvoeren, een ander bureau inschakelen of met ons verdergaan.",
      },
      {
        question: "Wat kost een audit?",
        answer:
          "Dat hangt af van de scandiepte en de omvang van je shop. In het audit-gesprek hoor je wat hij in jouw situatie kost. Daarna beslis je pas.",
      },
      {
        question: "Wat hebben jullie van mij nodig?",
        answer:
          "Voor de eerste scan niets: we meten je shop van buitenaf. Geef je toegang tot Shopify, analytics of je advertentieaccounts, dan gaan we dieper.",
      },
      {
        question: "Gaat het pijn doen?",
        answer: "De cijfers soms. De audit zelf niet: je shop blijft gewoon draaien terwijl wij meten.",
      },
    ],
  },

  cta: {
    title: "Weet wat je webshop laat liggen.",
    intro: "Over een paar weken, met een bedrag per laag en een roadmap gesorteerd op impact.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
  },

  illustration: {
    scan: "Scan",
    layers: {
      door: "De Deur",
      engine: "De Motor",
      leak: "Het Lek",
      efficiency: "Efficiëntie",
      future: "De Toekomst",
    },
  },
};
