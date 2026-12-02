// Copy van /industries (Nederlands). Zelfde vorm als de Engelse copy (typeof), dus een ontbrekende
// key is een compileerfout. Waar het kon overgenomen uit de vroegere namespace IndustriesPage (verwijderd)
// (metadata ongewijzigd); de signalen zijn ingekorte versies van de NL-symptomen per sector
// (src/content/nl/industry-pages/<slug>.ts). Aanvraaglabel zoals op de NL-servicepagina's.

import type { industriesOverviewCopy as en } from "../../en/industry-pages/overview";

export const industriesOverviewCopy: typeof en = {
  metadata: {
    title: "Sectoren",
    description:
      "Auto & Onderdelen, B2B & Groothandel, Retail & Wonen en Food & Beverage. Hetzelfde vijflagenmodel, toegepast waar elke sector daadwerkelijk omzet lekt.",
  },

  hero: {
    label: "Sectoren",
    title: "Dezelfde vijf lagen. Andere plekken waar het geld weglekt.",
    lede: "Elke webshop lekt ergens tussen vraag en checkout omzet. Waar het het hardst lekt, hangt af van wat je verkoopt. Dit zijn de vier sectoren waarin we weten waar we eerst moeten kijken.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Bekijk alle diensten",
  },

  sectors: {
    label: "01 — Vier sectoren",
    title: "Waar we de diepte in gaan",
    intro: "Geen andere dienst per sector. Dezelfde route, gericht op de laag die jou het meeste kost.",
    signalsLabel: "Signalen die we zien",
    cta: "Bekijk {name}",
    signals: {
      "auto-parts": [
        "Zoeken geeft het verkeerde onderdeelnummer, of helemaal niets",
        "Retouren van niet-passende orders vreten de marge op",
      ],
      "b2b-wholesale": [
        "Kopers zien een seconde lang consumentenprijzen voordat hun staffel ingaat",
        "Je salesteam voert orders in die de shop had kunnen aannemen",
      ],
      "retail-homegoods": [
        "Productbeelden domineren je paginagewicht op mobiel",
        "Een configurator draait als extern script op elke pagina",
      ],
      "food-beverage": [
        "Opzeggingen gebeuren omdat pauzeren moeilijker is dan opzeggen",
        "Je ziet welk kanaal eerste orders oplevert, maar niet de tweede",
      ],
    },
  },

  route: {
    label: "02 — Zelfde route",
    title: "Dezelfde route. Een andere laag om mee te beginnen.",
    intro: "De audit komt altijd eerst. Wat daarna komt, hangt af van waar je sector meestal lekt.",
    sectorColumn: "Sector",
    included: "Hoort bij de route",
    excluded: "Hoort niet bij de route",
    services: {
      "revenue-leak-audit": "Audit",
      "stack-rebuild": "Rebuild",
      "performance-layer": "Performance Layer",
      "agentic-readiness": "Agentic Readiness",
    },
  },

  faq: {
    label: "03 — FAQ",
    title: "Wat mensen ons hierover vragen.",
  },

  cta: {
    title: "In welke sector je ook zit, je begint met meten.",
    intro: "De Revenue Leak Audit scant alle vijf de lagen en vertaalt elke bevinding naar een bedrag per maand en per jaar.",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Bekijk alle diensten",
  },
};
