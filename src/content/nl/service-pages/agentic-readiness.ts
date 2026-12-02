// Copy van /nl/services/agentic-readiness (Nederlands). Zelfde vorm als de Engelse versie: het type
// komt van de EN-export, dus een ontbrekende of extra sleutel is een compileerfout. Waar de Engelse
// tekst gelijk is aan bestaande copy staat de bestaande vertaling uit src/content/nl/services.ts en
// src/content/nl/home.ts ("Two sides"-cellen).

import type { agenticReadinessCopy as en } from "../../en/service-pages/agentic-readiness";

export const agenticReadinessCopy: typeof en = {
  hero: {
    label: "Stap 05 · ook los — Agentic Readiness",
    title: "Klaar voor agents: als koper én als collega.",
    lede: "AI-agents zoeken producten namens kopers, en ze kunnen werk van je team overnemen. Wij zorgen dat agents je vinden, begrijpen en kiezen, en we bouwen agents die klantvragen, orders en productdata afhandelen.",
    primaryCta: "Begin met de Agentic Readiness Scan",
    secondaryCta: "Plan een gesprek",
  },

  twoCell: {
    label: "01 — Twee kanten",
    title: "Gevonden door agents, en agents in je team.",
    intro: "Je kunt beginnen met één kant of met allebei. De scan laat zien waar je het beste kunt beginnen.",
    left: {
      eyebrow: "Agentic commerce",
      title: "Gevonden door agents",
      body: "AI-assistenten lezen je productpagina niet, ze lezen je data. Wij zorgen dat je gevonden, begrepen en gekozen wordt.",
      sample: { productName: "Linnen overhemd, zand", brand: "Jouw merk" },
      readBy: "Gelezen door",
      link: "Bekijk Agentic Commerce",
    },
    right: {
      eyebrow: "AI-agents",
      title: "Agents in je team",
      body: "Agents op maat in Shopify, je helpdesk en je inbox. De agent bereidt voor, je team keurt goed waar het ertoe doet.",
      rows: [
        { title: "Klantenservice", body: "Orders, retouren en productvragen, via chat of mail." },
        { title: "Inbox & orders", body: "Leest mail en bijlagen: orders, offerteaanvragen, facturen." },
        { title: "Productdata", body: "Vult teksten, kenmerken en feeds aan en controleert ze." },
        { title: "Sales & leads", body: "Volgt leads op en bereidt B2B-offertes voor." },
      ],
      link: "Bekijk AI Agents",
    },
  },

  scan: {
    label: "02 — Begin hier",
    title: "Agentic Readiness Scan",
    intro:
      "Het startpunt van Agentic Readiness. We kijken naar beide kanten: hoe agents je shop lezen, en welk werk in je team een agent kan overnemen.",
    cta: "Begin met de scan",
    coversLabel: "Wat de scan bekijkt",
    items: [
      "Waar agents je nu wel en niet vinden, en waarom",
      "Wat AI-assistenten nu antwoorden over je merk en je categorie",
      "Welke processen in je team geschikt zijn voor een agent",
      "Een geprioriteerde lijst met wat je als eerste oplost",
    ],
  },

  qualifier: {
    label: "03 — Voor wie het is",
    title: "Is dit iets voor jou?",
    forYou: {
      label: "Voor jou als",
      items: [
        "Je merkt dat AI-antwoorden je concurrenten noemen en jou niet",
        "Je productdata is nooit gebouwd met machines als lezer",
        "Je wilt niet achteraan staan als deze kanalen volwassen worden",
        "Je team beantwoordt elke dag met de hand dezelfde klantvragen",
        "Orders en aanvragen komen per mail binnen en worden overgetypt",
      ],
    },
  },

  steps: {
    label: "04 — Hoe het werkt",
    title: "Hoe het werkt.",
    steps: [
      {
        title: "Analyseren",
        body: "We brengen in kaart hoe agents je shop nu lezen, en welk werk in je team elke dag terugkomt.",
      },
      {
        title: "Laten zien",
        body: "We vragen AI-assistenten naar je categorie en laten zien welke merken ze noemen.",
      },
      {
        title: "Kiezen",
        body: "Je begint met één proces of één collectie, niet met alles tegelijk.",
      },
      {
        title: "Bouwen",
        body: "Een pilot op je data of je bestaande systemen. Een mens blijft meekijken.",
      },
      {
        title: "Beheren",
        body: "We houden het bij en breiden uit naar de volgende collectie of het volgende proces.",
      },
    ],
    after: {
      label: "Hierna",
      text: "Agentic Readiness werkt na de route, of los. Terug naar het overzicht van alle diensten.",
      cta: "Alle diensten",
    },
  },

  faq: {
    label: "05 — FAQ",
    title: "Vragen over Agentic Readiness.",
    items: [
      {
        question: "Heb ik eerst de andere diensten nodig?",
        answer:
          "Nee. Agentic Readiness is stap 5 van de route, maar je kunt ook hier beginnen met de Agentic Readiness Scan.",
      },
      {
        question: "Wat bedoelen jullie met Agentic Readiness?",
        answer:
          "Klaar zijn voor AI-agents, aan twee kanten. Agents van buitenaf moeten je producten kunnen vinden, begrijpen en kopen. En agents binnen je bedrijf kunnen werk van je team overnemen. We helpen met allebei.",
      },
      {
        question: "Is dit niet te vroeg?",
        answer:
          "De merken die dit als eerste goed doen, worden de standaardantwoorden. Die positie kun je maar één keer innemen. En het werk dat je team elke dag met de hand doet, ligt er nu al.",
      },
      {
        question: "Moet ik met beide kanten aan de slag?",
        answer:
          "Nee. Je kunt beginnen met gevonden worden door agents, met een agent voor je team, of met allebei. De scan laat zien waar je het beste kunt beginnen.",
      },
      {
        question: "Blijft er een mens meekijken?",
        answer:
          "Ja. Alles begint als pilot op één proces of één collectie, en je team keurt goed wat er gebeurt. Wat een agent daarna zelfstandig mag, bepaal jij.",
      },
      {
        question: "Met welke systemen werken jullie?",
        answer:
          "Met wat je al hebt, zoals Shopify, je helpdesk en je mailbox. Welke koppelingen jouw situatie nodig heeft, zie je in de scan.",
      },
    ],
  },

  cta: {
    title: "Begin met de Agentic Readiness Scan.",
    intro: "Zie waar agents je vinden, wat AI-assistenten over je zeggen en welk werk een agent kan overnemen.",
    primaryCta: "Begin met de Agentic Readiness Scan",
    secondaryCta: "Plan een gesprek",
  },

  illustration: {
    buyersLabel: "Agents die kopen",
    agentsLabel: "Agents die werken",
    store: "Jouw shop",
    agents: {
      customerService: "Klantenservice",
      inbox: "Inbox & orders",
      productData: "Productdata",
      sales: "Sales & leads",
    },
  },
};
