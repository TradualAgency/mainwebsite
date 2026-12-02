// Slot-CTA van de company pages (Nederlands). Zelfde vorm als de Engelse copy (typeof), dus een
// ontbrekende key is een compileerfout. Kop en knoppen letterlijk zoals elders op de site
// (homeCopy.finalCta, /our-work); de intro is nieuw vertaald naar de Figma-tekst van 98:960 en
// volgt de bewoording van homeCopy.finalCta.intro.

import type { companyFinalCtaCopy as en } from "../../en/company-pages/final-cta";

export const companyFinalCtaCopy: typeof en = {
  title: "Weet jij waar je omzet weglekt?",
  intro: "Over een paar weken weet je het. Met bedragen erbij, per laag, en een roadmap gesorteerd op impact.",
  primaryCta: "Vraag een Revenue Leak Audit aan",
  secondaryCta: "Plan een gesprek",
};
