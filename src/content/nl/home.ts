// Homepage-copy (Nederlands). Zelfde vorm als src/content/en/home.ts.
// Hrefs, beeldpaden en cijfers staan in src/content/shared/home.ts.

import type { HomeCopy } from "../home-types";

export const homeCopy: HomeCopy = {
  impactLabels: { high: "Hoog", medium: "Gemiddeld", low: "Laag" },

  // Namen en vragen zoals in src/content/nl/revenue-leak.ts.
  leakLayers: [
    { name: "De Deur", question: "Hoeveel bezoekers verlies je voordat ze iets kunnen doen?" },
    { name: "De Motor", question: "Wat maakt je stack traag, en wat kost dat?" },
    { name: "Het Lek", question: "Waar lekt conversie weg door technische frictie?" },
    { name: "Efficiëntie", question: "Hoeveel extra omzet zit er in je bestaande verkeer?" },
    { name: "De Toekomst", question: "Hoe vindbaar en koopbaar ben je voor AI-agents?" },
  ],

  hero: {
    title: "Meer omzet uit het verkeer dat je al hebt.",
    intro:
      "Tussen de klik en de betaling lekt omzet weg. Wij vinden dat lek in je snelheid, stack, checkout en tracking, rekenen het om naar euro's en dichten het.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
    audience: "Voor Nederlandse DTC-merken op Shopify · €1–10M online omzet",
  },

  showcase: {
    video: {
      title: "Hetzelfde verkeer. Een snellere auto.",
      caption: "Snelheid, stack en checkout afgesteld als één motor.",
      playLabel: "Video afspelen",
      pauseLabel: "Video pauzeren",
    },
    dashboard: {
      label: "Revenue Leak-rapport",
      title: "Waar het lekt",
      caption: "Je audit zet op elke laag een bedrag in euro's.",
      footerLead: "Dicht eerst het grootste lek.",
      footerNote: "De audit laat zien welk dat is.",
    },
  },

  proofStats: [
    "meer omzet voor Ciao Bella met hetzelfde advertentiebudget",
    "extra advertentiebudget: de groei komt uit verkeer dat je al hebt",
    "meetbare lagen tussen klik en betaling",
    "roadmap, gesorteerd op euro-impact",
  ],

  whyTradual: {
    label: "01 — Waarom Tradual",
    title: "De beste coureur wint niet in de verkeerde auto.",
    intro:
      "De meeste merken proberen te groeien door meer verkeer in te kopen. Wij pakken eerst de motor aan: snelheid, stack, data en checkout, afgesteld als één systeem.",
    cells: [
      {
        title: "Hetzelfde verkeer. Meer omzet.",
        body: "Koop niet meer verkeer in. Haal de omzet terug die al in de vraag zit waar je voor betaalt.",
      },
      {
        title: "Eén performance-motor.",
        body: "Techniek, snelheid, data, UX en conversie, afgesteld als één systeem in plaats van vijf losse leveranciers.",
      },
      {
        title: "Performance die je kunt bewijzen.",
        body: "Elk lek brengen we in kaart en drukken we uit in euro's. Het grootste pakken we eerst aan.",
      },
    ],
  },

  fiveLayers: {
    label: "02 — Het model",
    title: "Vijf lagen tussen vraag en omzet.",
    intro: "Elke laag is meetbaar. Elke laag heeft een prijskaartje.",
    cta: "Hoe we elke laag meten",
    columns: { index: "#", layer: "Laag", question: "Vraag", leak: "Omvang lek", impact: "Impact" },
  },

  route: {
    label: "03 — De route",
    title: "Meten, herstellen, blijven verbeteren.",
    intro:
      "Vier stappen, één richting. Elke volgende stap heeft een prijskaartje en krijgt voorrang op basis van wat hij terugverdient.",
    stepLabel: "Stap {n}",
    steps: [
      {
        title: "Revenue Leak Audit",
        body: "Breng elk lek in kaart, zet er een bedrag in euro's op en krijg een roadmap gesorteerd op impact.",
      },
      {
        title: "Stack Rebuild",
        body: "Haal weg wat je vertraagt: apps, scripts en technische schuld in je theme. Bouw opnieuw wat ertoe doet.",
      },
      {
        title: "Performance Layer",
        body: "Elke maand monitoren en bijstellen, zodat snelheid en data ook na de livegang scherp blijven.",
      },
      {
        title: "Agentic Readiness",
        body: "Maak je webshop vindbaar en koopbaar voor AI-shoppingagents.",
      },
    ],
    linkLabel: "Meer weten",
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
  },

  aiAgents: {
    label: "04 — AI & agents",
    title: "Klaar voor agents: als koper en als collega.",
    intro:
      "AI-assistenten zoeken en kopen al voor je klanten. Agents nemen repetitief werk over van je team. En je eigen orderdata laat zien welke klanten je op het punt staat kwijt te raken.",
    note: "Stap 4 van de route, zodra de basis staat. Ook los af te nemen.",
    cta: "Zo werken de agents",
    foundByAgents: {
      eyebrow: "Agentic commerce",
      title: "Gevonden door agents",
      body: "AI-assistenten lezen je productpagina niet, ze lezen je data. Wij zorgen dat je gevonden, begrepen en gekozen wordt.",
      sampleProduct: { name: "Linnen overhemd, zand", brand: "Jouw merk" },
      readBy: "→ Gelezen door ChatGPT, Gemini, Copilot, Perplexity",
    },
    agentsOnTeam: {
      eyebrow: "AI-agents",
      title: "Agents in je team",
      body: "Agents op maat in Shopify, je helpdesk en je inbox. De agent bereidt voor, je team keurt goed waar het ertoe doet.",
      agents: [
        { name: "Klantenservice", does: "Orders, retouren en productvragen, via chat of mail." },
        { name: "Inbox & orders", does: "Leest mail en bijlagen: orders, offerteaanvragen, facturen." },
        { name: "Productdata", does: "Vult teksten, kenmerken en feeds aan en controleert ze." },
        { name: "Sales & leads", does: "Volgt leads op en bereidt B2B-offertes voor." },
      ],
    },
    whoIsLeaving: {
      eyebrow: "Machine learning",
      title: "Weet wie er afhaakt",
      body: "Een model op je eigen Shopify-orders: wie waarschijnlijk opnieuw koopt, wie wegglipt en hoeveel omzet er op het spel staat.",
      segments: ["Koopt waarschijnlijk opnieuw", "Glipt weg", "Omzet in gevaar"],
      note: "Pas zichtbaar als het model een holdout-test op jouw data doorstaat.",
    },
    bottom: {
      text: "Weet je niet waar je moet beginnen? De Agentic Readiness Scan kijkt naar twee kanten: hoe agents je webshop lezen, en welk werk een agent kan overnemen.",
      cta: "Begin met de Agentic Readiness Scan",
    },
  },

  cases: {
    label: "05 — Bewijs",
    title: "Wat het oplevert.",
    cta: "Bekijk al ons werk",
    linkLabel: "Lees de case",
    items: [
      { metric: "omzet met hetzelfde advertentiebudget", title: "Betaalde kliks die eindelijk converteren." },
      { metric: "conversie op de productpagina", title: "Meer conversie zonder herbouw." },
      // TODO(figures): placeholder — replace with verified figure before launch
      { metric: "laadtijd per pagina, headless", title: "Headless Shopify, gebouwd op snelheid." },
    ],
  },

  selfTest: {
    label: "06 — Zelftest",
    title: "Vijf vragen die je vandaag moet kunnen beantwoorden.",
    intro: "Drie of meer blinde vlekken? Dan is de Revenue Leak Audit je startpunt.",
    questions: [
      "Ken je de mobiele LCP van je productpagina's?",
      "Weet je wat je apps en scripts je aan snelheid kosten?",
      "Kun je de omzetcijfers in GA4 en Meta vertrouwen?",
      "Weet je waar uitval in de checkout technisch is, en geen UX-probleem?",
      "Kunnen AI-shoppingagents je producten vinden en kopen?",
    ],
    yes: "Ja",
    no: "Nee",
    progress: "{answered} / {total} beantwoord",
    cta: "Vraag een Revenue Leak Audit aan",
  },

  finalCta: {
    title: "Weet jij waar je omzet weglekt?",
    intro: "Over een paar weken wel. Met bedragen per laag en een roadmap gesorteerd op impact.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
  },

  globe: { km: "{km} km" },
};
