// Copy van /about (Nederlands). Zelfde vorm als de Engelse copy (typeof), dus een ontbrekende key
// is een compileerfout. Waar het kon overgenomen uit messages/nl/about.json (AboutPage), metadata
// ongewijzigd uit AboutPage.metadata. Nieuw vertaald: het hero-label, de knop "View our work",
// de hero-kaart en de sectielabels. "Audit", "Rebuild" en "Performance layer" blijven Engels, zoals
// in de NL-hero ("een audit, een rebuild en een doorlopende performance layer").

import type { aboutPageCopy as en } from "../../en/company-pages/about";

export const aboutPageCopy: typeof en = {
  metadata: {
    title: "Over ons",
    description:
      "Tradual is The E-commerce Performance Company. Wij bouwen de motor achter e-commercemerken: snelheid, infrastructuur en de juiste stack.",
  },

  // Hero (Figma 98:790).
  hero: {
    label: "Over ons",
    title: "Wij bouwen de motor achter e-commercemerken.",
    lede: "Tradual is The E-commerce Performance Company. We meten waar je webshop omzet lekt, de Revenue Leak, en herstellen dat met een audit, een rebuild en een doorlopende performance layer.",
    primaryCta: "Plan een gesprek",
    secondaryCta: "Bekijk ons werk",
  },

  // Key/value-kaart in de hero (Figma 98:1012).
  howWeWork: {
    title: "Tradual — zo werken we",
    rows: {
      company: { key: "Bedrijf", value: "The E-commerce Performance Company" },
      team: { key: "Team", value: "Alleen senior" },
      contact: { key: "Aanspreekpunt", value: "De engineers op je stack" },
      engagements: { key: "Trajecten", value: "Bewust beperkt" },
      reporting: { key: "Rapportage", value: "In euro's, niet in dashboards" },
    },
    flow: ["Audit", "Rebuild", "Performance layer"],
  },

  // Missie (Figma 98:870).
  mission: {
    label: "01 — Onze missie",
    text: "Een e-commercewereld waarin elk merk het volledige omzetpotentieel benut van de vraag die het al heeft verdiend. Waar de fundering groei versnelt in plaats van afremt.",
  },

  // Waar het begon (Figma 98:828).
  origin: {
    label: "02 — Waar het begon",
    title: "Waar het begon",
    lead: "Tradual is gebouwd op een simpele overtuiging: de meeste merken laten omzet liggen die ze al hebben verdiend, simpelweg omdat de technische fundering eronder het niet bijhoudt. Niet door een gebrek aan verkeer, maar door snelheid, checkout-frictie of tracking die niet klopt.",
    body: "We combineren diepe technische expertise met een scherp oog voor meetbare impact, zodat elke technische keuze zich vertaalt naar euro's, niet naar aannames.",
    imageAlt: "Het verhaal van Tradual",
  },

  // Het team (Figma 98:1040).
  team: {
    label: "03 — Het team",
    title: "Klein team, senior handen aan het werk",
    paragraphs: [
      "Bij Tradual werk je direct met de mensen die ook het werk doen. De engineer die je stack analyseert, is dezelfde die hem herstelt, zonder accountmanager ertussen.",
      "Daarom nemen we bewust een beperkt aantal trajecten tegelijk aan. Liever een paar merken waar we de fundering echt goed krijgen dan een volle agenda met halve resultaten.",
    ],
    points: [
      "Direct contact met de engineers die aan je stack werken",
      "Alleen senior, geen juniors die leren op jouw webshop",
      "Bewust een beperkt aantal trajecten tegelijk",
      "Rapportage in euro's, niet in dashboards",
    ],
    imageAlt: "Shopify-storefront en code-editor naast elkaar op één scherm",
  },

  // FAQ (Figma 98:930).
  faq: {
    label: "04 — FAQ",
    title: "Veelgestelde vragen.",
  },
};
