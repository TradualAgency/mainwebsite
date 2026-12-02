// Copy van /nl/services/stack-rebuild (Nederlands). Zelfde vorm als de Engelse versie: het type komt
// van de EN-export, dus een ontbrekende of extra sleutel is een compileerfout. Waar de Engelse tekst
// gelijk is aan bestaande copy staat de bestaande vertaling uit src/content/nl/services.ts.

import type { stackRebuildCopy as en } from "../../en/service-pages/stack-rebuild";

export const stackRebuildCopy: typeof en = {
  hero: {
    label: "Stap 02 — Stack Rebuild",
    title: "Wanneer optimaliseren binnen je huidige stack niet meer genoeg is.",
    lede: "Er is een punt waarop nog een maand sleutelen niets meer oplevert, omdat het probleem in de fundering zit. Dan bouwen we die opnieuw, gericht op structureel herstel van snelheid en conversie.",
    primaryCta: "Begin met een audit",
    secondaryCta: "Plan een gesprek",
  },

  whatYouGet: {
    label: "01 — Wat je krijgt",
    title: "Wat je krijgt",
    items: [
      "Onderbouwde architectuurkeuze: monoliet, hybride of headless (niet standaard headless)",
      "Opruimen van bloat: apps, scripts en processen die weg kunnen",
      "Herbouw van de technische fundering",
      "Migratie zonder omzetverlies",
      "Nameting: is het lek daadwerkelijk gedicht",
    ],
  },

  qualifier: {
    label: "02 — Voor wie het is",
    title: "Is dit iets voor jou?",
    forYou: {
      label: "Voor jou als",
      items: [
        "Je laadtijd verbetert niet meer, ondanks optimalisatie",
        "Je thema is jarenlang uitgebreid en niemand durft er nog aan te komen",
        "Elke nieuwe feature kost onevenredig veel tijd",
        "Mobiel converteert structureel veel lager dan desktop",
        "Je app-stack kost meer dan hij oplevert",
      ],
    },
    notForYou: {
      label: "Niet voor jou als",
      items: [
        "Je stack is jonger dan twee jaar en het lek zit vooral in laag 3 of 4: dan is de Performance Layer goedkoper en sneller",
      ],
    },
  },

  steps: {
    label: "03 — Hoe het werkt",
    title: "Hoe het werkt.",
    steps: [
      {
        title: "Startpunt",
        body: "We beginnen vanuit een audit, van ons of een bestaande, zodat de rebuild meetbare problemen aanpakt.",
      },
      {
        title: "Architectuur",
        body: "Monoliet, hybride of headless: wat past bij je schaal en team. Nooit standaard headless.",
      },
      {
        title: "Opruimen",
        body: "Apps, scripts en processen die geld kosten zonder iets op te leveren gaan er als eerste uit.",
      },
      {
        title: "Herbouwen",
        body: "Snelheid, checkout, mobiel en tracking als uitgangspunt, niet als bijzaak.",
      },
      {
        title: "Migreren",
        body: "Overgang zonder downtime of omzetverlies, met een rollback-scenario.",
      },
      {
        title: "Meten",
        body: "Na de livegang meten we opnieuw of het lek daadwerkelijk gedicht is.",
      },
    ],
    after: {
      label: "Hierna",
      text: "Na de rebuild ga je verder met de Performance Layer om het lek gedicht te houden.",
      cta: "Performance Layer",
    },
  },

  faq: {
    label: "04 — FAQ",
    title: "Vragen over een rebuild.",
    items: [
      {
        question: "Heb ik altijd eerst een audit nodig?",
        answer:
          "Niet per se van ons, maar hij moet ergens vandaan komen: een rebuild zonder onderbouwde probleemstelling is gokken op onze en jouw kosten.",
      },
      {
        question: "Is het altijd headless?",
        answer:
          "Nee. We adviseren de architectuur die past bij je schaal en team: dat is vaak een verbeterde monoliet, geen headless-migratie.",
      },
      {
        question: "Hoe voorkomen jullie omzetverlies tijdens de migratie?",
        answer:
          "Gefaseerde livegang met een rollback-scenario, en we meten continu tijdens de overgang, zodat afwijkingen direct zichtbaar worden.",
      },
    ],
  },

  cta: {
    title: "Herbouw op cijfers, niet op aannames.",
    intro: "Elke rebuild begint bij een audit, zodat hij problemen aanpakt die je kunt meten.",
    primaryCta: "Begin met een audit",
    secondaryCta: "Plan een gesprek",
  },

  illustration: {
    before: "Voor",
    after: "Na",
    blocks: {
      theme: "Thema",
      checkout: "Checkout",
      tracking: "Tracking",
    },
  },
};
