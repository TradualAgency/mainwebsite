// Labels van de casepagina /our-work/[id] (Nederlands). Zelfde vorm als de Engelse copy (typeof).
// Waar het kon overgenomen uit messages/nl/work.json (CaseDetail, Work.caseHero, Work.relatedCases).

import type { casePageCopy as en } from "../../en/work-pages/case";

export const casePageCopy: typeof en = {
  hero: {
    labelPrefix: "Case",
    meta: {
      client: "Klant",
      services: "Diensten",
      platform: "Platform",
      live: "Live",
    },
  },

  results: {
    label: "Het resultaat",
  },

  // Knop op de showcasevideo; zelfde woorden als op de homepage (../home.ts).
  showcase: {
    playLabel: "Video afspelen",
    pauseLabel: "Video pauzeren",
  },

  // Voor/na-tabel (Figma 80:884).
  beforeAfter: {
    label: "In cijfers",
    title: "Voor en na, gemeten.",
    columns: {
      metric: "Meting",
      before: "Voor",
      after: "Na",
      change: "Verschil",
      meaning: "Wat het betekent",
    },
  },

  quote: {
    label: "In hun woorden",
  },

  otherCases: {
    label: "Meer werk",
    title: "Andere cases.",
    linkLabel: "Lees de case",
    allWork: {
      eyebrow: "Al ons werk",
      link: "Terug naar al ons werk",
    },
  },

  cta: {
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Bekijk al ons werk",
  },
};
