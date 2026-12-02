// Copy van /contact (Nederlands). Zelfde vorm als de Engelse copy (typeof), dus een ontbrekende
// key is een compileerfout. Waar het kon overgenomen uit messages/nl/about.json (ContactPage,
// ContactSwiper); metadata ongewijzigd uit ContactPage.metadata. "Book an intro call" is
// "Plan een gesprek".

import type { contactPageCopy as en } from "../../en/company-pages/contact";

export const contactPageCopy: typeof en = {
  metadata: {
    title: "Contact",
    description: "Neem contact op met Tradual. Vertel ons over je webshop en we reageren binnen één werkdag.",
  },

  // Hero met formulierkaart (Figma 105:1023).
  hero: {
    label: "Contact",
    title: "Laten we uitzoeken waar je omzet weglekt.",
    lede: "Een vraag of een briefing? Stuur een bericht en we reageren binnen één werkdag.",
    booking: {
      text: "Liever meteen een moment kiezen? Je krijgt direct een bevestiging, zonder te wachten op antwoord. De Google Meet-link volgt vóór het gesprek.",
      link: "Plan een gesprek",
    },
    direct: {
      emailLabel: "E-mail",
      responseLabel: "Reactie",
      responseValue: "Binnen één werkdag",
    },
    formLabel: "Stuur een bericht",
  },

  // "01 — Waar we naar kijken" (Figma 105:1053).
  lookAt: {
    label: "01 — Waar we naar kijken",
    title: "Waar we naar kijken",
    cells: [
      {
        eyebrow: "Performance",
        statement:
          "Snellere laadtijden, betere tracking en een stabielere Shopify-basis leveren direct meer op uit hetzelfde verkeer.",
        source: "Tradual-infrastructuur",
      },
      {
        eyebrow: "Shopify",
        statement:
          "We kijken naar de hele webshop: checkout, data, apps, performance en de technische keuzes die groei mogelijk maken.",
        source: "E-commerce stack",
      },
    ],
  },

  // "Volgende stap" (Figma 105:1123).
  cta: {
    title: "Liever eerst zien wat we doen?",
    intro: "Bekijk de diensten en hoe ze werken, of mail ons direct.",
    primaryCta: "Mail ons direct",
    secondaryCta: "Bekijk diensten",
  },
};
