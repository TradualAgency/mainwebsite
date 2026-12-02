// Copy van /our-work (Nederlands). Zelfde vorm als de Engelse copy (typeof), dus een ontbrekende
// key is een compileerfout. Waar het kon overgenomen uit messages/nl/work.json (OurWorkPage,
// CaseDetail) en src/content/nl/home.ts; metadata ongewijzigd uit OurWorkPage.metadata.
// "Find", "Fix" en "Fine-tune" blijven Engels: de NL-cases gebruiken ze als hoofdstuknamen.

import type { ourWorkPageCopy as en } from "../../en/work-pages/overview";

export const ourWorkPageCopy: typeof en = {
  metadata: {
    title: "Ons werk",
    description:
      "Wat er gebeurt als de fundering klopt: trajecten waarin we een Revenue Leak blootlegden en dichtten.",
  },

  // Hero (Figma 75:818).
  hero: {
    label: "Ons werk",
    title: "Wat er gebeurt als de fundering klopt.",
    lede: "Trajecten waarin we blootlegden waar omzet weglekte, en de technische fundering herstelden. Elk resultaat gemeten, elke bevinding in euro's.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
  },

  // Bewijspaneel in de hero (Figma 75:818).
  proof: {
    title: "Gepubliceerde resultaten",
    countLabel: { one: "{n} case", other: "{n} cases" },
    footnote: "Gemeten tegen de nulmeting",
    anchor: "Lees de cases",
    rows: {
      "ciaobella-fashion": { eyebrow: "Ciao Bella Fashion · Stack Rebuild" },
      plumelle: { eyebrow: "Plumelle · Performance Layer" },
    },
  },

  // Uitgelichte case (Figma 75:867).
  featured: {
    label: "01 — Uitgelichte case",
    mobileLabel: "01 — Cases",
    title: "Hetzelfde verkeer. Hetzelfde budget. Meer omzet.",
    linkLabel: "Lees de case",
  },

  // "More work" plus de kaart "Your store next" (Figma 75:893).
  more: {
    label: "02 — Meer werk",
    title: "Elk traject begint met een meting.",
    linkLabel: "Lees de case",
    next: {
      eyebrow: "Volgende: jouw webshop",
      title: "Waar lekt jouw webshop omzet?",
      body: "De Revenue Leak Audit meet alle vijf de lagen van je webshop en vertaalt elke bevinding naar een bedrag per maand en per jaar.",
      amountPlaceholder: "€ —",
      link: "Vraag een Revenue Leak Audit aan",
    },
  },

  // "How every case runs" (Figma 75:953).
  route: {
    label: "03 — Zo verloopt elke case",
    mobileLabel: "02 — Zo verloopt elke case",
    title: "Find. Fix. Fine-tune.",
    intro:
      "Elke case volgt dezelfde route: meten waar omzet weglekt, herstellen wat aantoonbaar geld kost, en daarna maand na maand blijven verbeteren.",
    step: "Stap {n} · {stage}",
    stages: {
      "revenue-leak-audit": "Find",
      "stack-rebuild": "Fix",
      "performance-layer": "Fine-tune",
    },
    link: "Bekijk dienst",
  },

  // Quote (Figma 75:919).
  quote: {
    label: "In hun woorden",
  },

  // FAQ (Figma 75:981).
  faq: {
    label: "04 — FAQ",
    mobileLabel: "03 — FAQ",
    title: "Veelgestelde vragen.",
  },

  // Slot-CTA (Figma 75:999), tekst uit CaseDetail.cta.
  cta: {
    title: "Weet jij waar je omzet weglekt?",
    intro:
      "De Revenue Leak Audit meet alle vijf de lagen van je webshop en vertaalt elke bevinding naar een bedrag per maand en per jaar.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Plan een gesprek",
  },
};
