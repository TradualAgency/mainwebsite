// Copy van /nl/services/performance-layer (Nederlands). Zelfde vorm als de Engelse versie: het type
// komt van de EN-export, dus een ontbrekende of extra sleutel is een compileerfout. Waar de Engelse
// tekst gelijk is aan bestaande copy staat de bestaande vertaling uit src/content/nl/services.ts.

import type { performanceLayerCopy as en } from "../../en/service-pages/performance-layer";

export const performanceLayerCopy: typeof en = {
  hero: {
    label: "Stap 03 — Performance Layer",
    title: "Elke maand meer omzet uit hetzelfde verkeer.",
    lede: "Een rebuild dicht de grote lekken. De Performance Layer zorgt dat er geen nieuwe ontstaan, en dat er elke maand meer omzet komt uit verkeer waar je al voor betaalt.",
    primaryCta: "Plan een gesprek",
    secondaryCta: "Bekijk de route",
  },

  whatYouGet: {
    label: "01 — Wat je krijgt",
    title: "Wat je krijgt",
    items: [
      "Maandelijkse meting: Core Web Vitals, trackingkwaliteit, checkout-frictie",
      "Prioritering op euro-impact",
      "Doorlopend bouwen en testen van verbeteringen",
      "Maandelijkse rapportage in omzet, niet in uren",
    ],
  },

  qualifier: {
    label: "02 — Voor wie het is",
    title: "Is dit iets voor jou?",
    forYou: {
      label: "Voor jou als",
      items: [
        "Je fundering staat, na audit of rebuild, en je wilt dat zo houden",
        "Je voegt regelmatig apps, campagnes of themawijzigingen toe die nieuwe lekken kunnen veroorzaken",
        "Je wilt rapportage in euro's, niet in tickets",
      ],
    },
  },

  steps: {
    label: "03 — Hoe het werkt",
    title: "Hoe het werkt.",
    steps: [
      {
        title: "Meten",
        body: "Elke maand opnieuw: Core Web Vitals, trackingkwaliteit en checkout-frictie.",
      },
      {
        title: "Prioriteren",
        body: "Wat het meeste kost, staat bovenaan de lijst.",
      },
      {
        title: "Bouwen",
        body: "Verbeteringen worden gebouwd en live gezet.",
      },
      {
        title: "Testen",
        body: "Resultaten worden gemeten voordat iets als klaar telt.",
      },
      {
        title: "Rapporteren",
        body: "Je krijgt terug wat het heeft opgeleverd, in euro's.",
      },
    ],
    after: {
      label: "Hierna",
      text: "Klaar voor de volgende stap? Agentic Readiness maakt je klaar voor AI-agents, als koper en als collega.",
      cta: "Agentic Readiness",
    },
  },

  faq: {
    label: "04 — FAQ",
    title: "Vragen over de Performance Layer.",
    items: [
      {
        question: "Waarom een retainer en geen eenmalig project?",
        answer:
          "Performance is geen project met een einddatum. Elke app, campagne en themawijziging kan een nieuw lek veroorzaken: dat vraagt om doorlopend meten, niet om een eenmalige fix.",
      },
      {
        question: "Wat is de minimale looptijd?",
        answer: "Neem contact op voor de actuele voorwaarden. Dat bespreken we per situatie.",
      },
    ],
  },

  cta: {
    title: "Houd het lek gedicht.",
    intro: "Maandelijks meten, bouwen en testen, gerapporteerd in euro's in plaats van uren.",
    primaryCta: "Plan een gesprek",
    secondaryCta: "Begin met een audit",
  },

  illustration: {
    centre: ["Elke", "maand"],
    nodes: {
      measure: "Meten",
      prioritize: "Prioriteren",
      build: "Bouwen",
      test: "Testen",
      report: "Rapporteren",
    },
  },
};
