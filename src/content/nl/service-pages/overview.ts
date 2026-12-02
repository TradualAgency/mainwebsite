// Copy van /nl/services (Nederlands). Zelfde vorm als de Engelse versie: het type komt van de
// EN-export, dus een ontbrekende of extra sleutel is een compileerfout. Waar de Engelse tekst
// gelijk is aan bestaande copy staat de bestaande vertaling (messages/nl/services.json
// ServicesPage, src/content/nl/services.ts, home.ts, faqs.ts en revenue-leak.ts). Dienstnamen
// blijven Engels.

import type { servicesOverviewCopy as en } from "../../en/service-pages/overview";

export const servicesOverviewCopy: typeof en = {
  metadata: {
    title: "Diensten",
    description:
      "Vijf diensten, één route: Revenue Leak Audit, Stack Rebuild, Performance Layer, Predictive Layer en Agentic Readiness. Je begint met meten, daarna herstel je wat het meeste kost.",
  },

  hero: {
    label: "Diensten",
    title: "Vijf diensten. Eén route naar meer omzet uit hetzelfde verkeer.",
    lede: "Je begint met meten. Daarna herstel je wat aantoonbaar het meeste kost. Daarna houd je het zo.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
  },

  illustration: {
    audit: "Audit",
    rebuild: "Rebuild",
    performance: "Performance",
    predictive: "Predictive",
    agentic: "Agentic",
  },

  services: {
    label: "01 — De route",
    title: "Kies je startpunt",
    intro: "De meeste merken beginnen met de audit: die levert de onderbouwing voor alles wat daarna komt.",
    forYouLabel: "Voor jou als",
    cards: {
      "revenue-leak-audit": {
        step: "Stap 01",
        note: "Waar de meeste merken beginnen",
        body: "We meten waar je omzet weglekt, over alle vijf de lagen, en vertalen dat naar euro's per maand en per jaar.",
        forYou: [
          "Je investeert serieus in verkeer en wilt weten of de fundering dat aankan",
          "Je vermoedt dat er omzet weglekt, maar hebt de cijfers niet om het aan te tonen",
          "Je wilt een businesscase voordat je in een rebuild investeert",
        ],
        primaryCta: "Bekijk dienst",
        secondaryCta: "Vraag de audit aan",
      },
      "stack-rebuild": {
        step: "Stap 02",
        note: "Na de audit",
        body: "Wanneer optimaliseren binnen je huidige stack niet meer genoeg is. Structureel herstel van performance en conversie.",
        forYou: [
          "Je laadtijd verbetert niet meer, ondanks optimalisatie",
          "Je thema is jarenlang uitgebreid en niemand durft er nog aan te komen",
          "Mobiel converteert structureel lager dan desktop",
        ],
        primaryCta: "Bekijk dienst",
      },
      "performance-layer": {
        step: "Stap 03",
        note: "Na audit of rebuild",
        body: "Doorlopende optimalisatie na audit of rebuild: meten, prioriteren, bouwen, testen en verbeteren, elke maand.",
        forYou: [
          "Je fundering staat en je wilt dat zo houden",
          "Je voegt regelmatig apps, campagnes of themawijzigingen toe",
          "Je wilt rapportage in euro's, niet in tickets",
        ],
        primaryCta: "Bekijk dienst",
      },
      "predictive-layer": {
        step: "Stap 04",
        note: "Naast de Performance Layer",
        body: "Voorspellingen op je eigen klant- en orderdata: wie opnieuw koopt, wie afhaakt, wat hierna verkoopt. Elke maand opnieuw getraind.",
        forYou: [
          "Je hebt een stevige order- en klanthistorie",
          "Je wilt meer omzet uit bestaande klanten",
          "Voorraadbeslissingen gaan nu op gevoel",
        ],
        primaryCta: "Bekijk dienst",
      },
      "agentic-readiness": {
        step: "Stap 05",
        note: "Ook los af te nemen",
        body: "Je webshop klaarmaken voor AI-agents, aan twee kanten: gevonden en gekocht worden door agents van buitenaf, en agents die werk van je team overnemen.",
        forYou: [
          "AI-antwoorden noemen je concurrenten en jou niet",
          "Je productdata is nooit gebouwd met machines als lezer",
          "Je team beantwoordt elke dag met de hand dezelfde vragen",
        ],
        primaryCta: "Begin met de scan",
      },
    },
  },

  whereToStart: {
    label: "02 — Waar begin je",
    title: "Herken je jezelf? Begin hier.",
    rows: [
      {
        symptom: "Je vermoedt dat er omzet weglekt, maar hebt de cijfers niet om het aan te tonen.",
        target: "Revenue Leak Audit",
        note: "Begin hier",
      },
      {
        symptom: "Je thema is jarenlang uitgebreid en niemand durft er nog aan te komen.",
        target: "Stack Rebuild",
        note: "Na de audit",
      },
      {
        symptom: "Je fundering staat en je wilt dat zo houden.",
        target: "Performance Layer",
        note: "Na audit of rebuild",
      },
      {
        symptom: "AI-antwoorden noemen je concurrenten en jou niet.",
        target: "Agentic Readiness Scan",
        note: "Los af te nemen",
      },
      {
        symptom: "Orders en aanvragen komen per mail binnen en worden met de hand overgetypt.",
        target: "Agentic Readiness Scan",
        note: "Los af te nemen",
      },
    ],
  },

  positioning: {
    title: "Wij bouwen de motor. Jij bepaalt de richting.",
    body: "We zijn geen CRO-bureau. Wij herstellen de technische fundering waarop je CRO-specialist bouwt.",
    us: {
      label: "Tradual",
      items: [
        "Core Web Vitals & snelheid",
        "Optimalisatie van de plugin-stack",
        "Techstack-architectuur",
        "Tracking & data-infrastructuur",
        "Headless / Hydrogen",
      ],
    },
    them: {
      label: "Jouw CRO-specialist",
      items: ["Copy & messaging", "A/B-tests", "Funneloptimalisatie", "Klantonderzoek", "Conversieflows"],
    },
  },

  faq: {
    label: "03 — FAQ",
    title: "Voordat je begint.",
    items: [
      {
        question: "Moet ik altijd met een audit beginnen?",
        answer:
          "Voor een Stack Rebuild of Performance Layer wel: zonder onderbouwde probleemstelling is dat werk gokken op jouw kosten. De audit levert die onderbouwing in euro's. Agentic Readiness kan los starten, met de Agentic Readiness Scan.",
      },
      {
        question: "Zijn jullie een CRO-bureau?",
        answer:
          "Nee. Wij herstellen de technische fundering: snelheid, infrastructuur, tracking en de juiste stack. Copy, A/B-tests en funneloptimalisatie blijven bij je CRO-specialist.",
      },
      {
        question: "Werken jullie alleen met Shopify?",
        answer:
          "Shopify is meestal de basis, maar ons werk omvat de volledige infrastructuur rond je webshop: performance, tracking, conversie, data en schaalbaarheid.",
      },
      {
        question: "Wat als de audit geen grote Revenue Leak vindt?",
        answer:
          "Dat komt zelden voor bij merken met substantieel verkeer. Vinden we het niet, dan hoor je dat ook, inclusief waarom je fundering al goed in orde is.",
      },
    ],
  },

  cta: {
    title: "Begin met de Revenue Leak Audit.",
    intro: "Dat is de dienst die de rest van de route onderbouwt, met cijfers, niet met aannames.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
  },
};
