// Copy van de sectorpagina /nl/industries/auto-parts (Nederlands). De IndustryCopy is letterlijk verhuisd
// uit src/content/nl/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy.

import type { IndustryCopy } from "../../types";
import type { IllustrationCopy } from "../../en/industry-pages/auto-parts";

export const industryCopy: IndustryCopy = {
  name: "Auto & Onderdelen",
  seoTitle: "Shopify voor auto-onderdelen webshops",
  navDescription: "Fitment-data, enorme catalogi en onderdeelnummers die precies moeten kloppen.",
  oneLiner:
    "Diepe catalogi, fitment-data en zoekgedrag maken auto-onderdelen tot een van de technisch meest veeleisende webshops die je kunt runnen.",
  heroTitle: "Bij auto-onderdelen kost het verkeerde resultaat je twee keer.",
  heroLede:
    "Een koper die een onderdeel bestelt dat niet past, kost je de order, de retour, de verzending en het vertrouwen. Catalogusdiepte, fitment-data en zoekgedrag maken dit tot een van de technisch meest veeleisende webshops die je kunt runnen.",
  symptoms: [
    "Zoeken geeft het verkeerde onderdeelnummer, of helemaal niets",
    "Retouren van niet-passende orders vreten de marge op de order op",
    "Gefilterde categoriepagina's met duizenden varianten kruipen op mobiel",
    "De fitment- of merk/model/bouwjaar-tool is een externe app die de pagina blokkeert",
    "Productdata komt uit een leveranciersfeed die niemand volledig vertrouwt",
    "AI-assistenten noemen onderdeelnummers van concurrenten in plaats van die van jou",
  ],
  forWho: [
    "Je hebt tienduizenden SKU's met echte fitment-data erachter",
    "Je koopt al verkeer in op onderdeelnummers en wilt dat het landt op een pagina die laadt",
    "Retouren van niet-passende orders zijn een regel op je resultatenrekening, geen incident",
  ],
  notForWho: [
    "Je verkoopt een handvol universele accessoires: je lek zit vrijwel zeker niet in de catalogusarchitectuur",
  ],
  whatWeDo: [
    "Snelheid op diepe categorie-, filter- en zoekpagina's, niet alleen op de homepage",
    "Fitment- en zoektooling die draait zonder de pagina te blokkeren",
    "Catalogus- en variantarchitectuur die het aantal SKU's aankan",
    "Feedverwerking van leveranciers die hardop faalt in plaats van stilletjes",
    "Onderdeelnummers, OEM-referenties en fitment-attributen gestructureerd voor zoeken en AI-assistenten",
    "Checkout gemeten op mobiel, op het apparaat dat je koper daadwerkelijk gebruikt",
  ],
  band: {
    alt: "Gangpad in een magazijn voor auto-onderdelen, stellingen vol dozen met componenten",
    statement: "Een catalogus zo diep verdient alleen geld als zoeken het juiste onderdeel vindt.",
  },
  faq: [
    {
      question: "Bouwen jullie zelf fitment- of merk/model/bouwjaar-systemen?",
      answer:
        "We beoordelen wat je hebt en herbouwen het deel dat lekt. Soms betekent dat een zware externe widget vervangen, soms fitment-data naar je eigen catalogusstructuur verplaatsen.",
    },
    {
      question: "Onze catalogus komt uit een leveranciersfeed. Kunnen jullie daarmee werken?",
      answer:
        "Ja, en die feed is meestal onderdeel van het probleem. We kijken hoe hij de shop binnenkomt, wat hij overschrijft en wat er gebeurt als hij stukgaat, want een stille feedstoring is een lek dat weken doorloopt voordat iemand het merkt.",
    },
    {
      question: "Hoe verschilt dit van een gewone Revenue Leak Audit?",
      answer:
        "Het model is dezelfde vijf lagen. Wat verandert is waar we het scherpst kijken. Bij auto-onderdelen zit het gewicht in catalogusarchitectuur, zoeken en fitment-data, dus daar gaat de audit de diepte in.",
    },
  ],
  cta: {
    heading: "Ontdek wat niet-passend verkeer je kost.",
    body: "De Revenue Leak Audit meet alle vijf de lagen op je catalogus en vertaalt ze naar een bedrag per maand en per jaar.",
  },
};

// Getypeerd met de vorm van de Engelse illustratiecopy: een ontbrekende NL-key is een compileerfout.
export const illustrationCopy: IllustrationCopy = {
  search: { part: "remschijf", vehicle: "golf 2019" },
  resultsLabel: "Resultaten",
  fits: "Past",
  noFit: "Past niet",
  results: [
    { name: "Remschijf, voor", note: "Past op je auto", fits: true },
    { name: "Remschijf, voor", note: "Vorig model", fits: false },
    { name: "Remschijf, achter", note: "Universeel", fits: false },
  ],
  cost: { result: "Verkeerd onderdeel", parts: ["Order", "Retour", "Verzending"] },
};
