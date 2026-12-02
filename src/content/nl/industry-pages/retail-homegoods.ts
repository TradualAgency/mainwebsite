// Copy van de sectorpagina /nl/industries/retail-homegoods (Nederlands). De IndustryCopy is letterlijk verhuisd
// uit src/content/nl/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy.

import type { IndustryCopy } from "../../types";
import type { IllustrationCopy } from "../../en/industry-pages/retail-homegoods";

export const industryCopy: IndustryCopy = {
  name: "Retail & Wonen",
  seoTitle: "Shopify voor retail- en woonwebshops",
  navDescription: "Grote catalogi, varianten en configurators, snel genoeg geserveerd om kijkers kopers te laten worden.",
  oneLiner:
    "Brede catalogi, zware beelden en een langere overwegingscyclus, allemaal gedragen door een mobiele pagina die snel moet blijven.",
  heroTitle: "Het beeld dat het product verkoopt, is hetzelfde beeld dat de verkoop kost.",
  heroLede:
    "Wonen verkoopt op beeld, en beeld is het zwaarste onderdeel van je pagina. Tel daar een brede catalogus, variantrijke producten, configurators en een overwegingscyclus van weken bij op, en het gat tussen wat verkeer zou moeten opleveren en wat er binnenkomt wordt groot.",
  symptoms: [
    "Productbeelden en galerijen domineren je paginagewicht op mobiel",
    "Collectiepagina's met veel varianten en stalen zijn traag bruikbaar",
    "Een configurator of kamerplanner draait als extern script op elke pagina",
    "Kopers komen meerdere keren terug voordat ze bestellen, en je ziet het niet in je data",
    "Bezorgopties voor grote artikelen worden te laat in de checkout bepaald",
    "Verlanglijst-, vergelijk- en review-apps zijn allemaal toegevoegd en nooit verwijderd",
  ],
  forWho: [
    "Je catalogus is breed, variantrijk en groeit nog steeds",
    "Mobiel is het grootste deel van je verkeer en het kleinste deel van je omzet",
    "Je geeft echt geld uit aan verkeer dat landt op zware categoriepagina's",
  ],
  notForWho: [
    "Je verkoopt een klein, samengesteld assortiment en je pagina's laden al snel: je lek zit waarschijnlijk in checkout of tracking",
  ],
  whatWeDo: [
    "Beelden bij de browser krijgen in het formaat en de grootte die hij echt nodig heeft",
    "Collectie-, filter- en stalenpagina's herbouwen zodat brede catalogi bruikbaar blijven",
    "Configurators en planners uit het blokkerende render-pad halen",
    "De bezorgrealiteit voor grote artikelen tonen vóór de laatste checkoutstap",
    "De verlanglijst-, vergelijk- en review-apps opruimen die allemaal tegelijk laden",
    "Tracking die een overwegingscyclus over meerdere bezoeken overleeft",
  ],
  band: {
    alt: "Interieur van een showroom voor meubels en woonaccessoires in laag avondlicht",
    statement: "Een koper die vier keer terugkomt, betaalt vier keer de laadtijdbelasting.",
  },
  faq: [
    {
      question: "We kunnen niet inleveren op beeldkwaliteit. Is dat onderhandelbaar?",
      answer:
        "Nee, en dat hoeft ook niet. De meeste woonwinkels versturen beelden die meerdere keren groter zijn dan de ruimte waarin ze worden getoond. Dat oplossen is onzichtbaar voor de koper en heel zichtbaar in de laadtijd.",
    },
    {
      question: "Onze configurator is de kern van het product. Kan die blijven?",
      answer:
        "Meestal wel. De vraag is of hij moet laden op pagina's waar niemand hem gebruikt, want daar zit het grootste deel van zijn kosten.",
    },
    {
      question: "Kopers doen er weken over om te beslissen. Doet snelheid er dan nog toe?",
      answer:
        "Juist meer, niet minder. Een lange overwegingscyclus betekent meer bezoeken per order, en elk bezoek betaalt opnieuw de laadtijdbelasting.",
    },
  ],
  cta: {
    heading: "Ontdek wat je pagina's je kosten.",
    body: "De Revenue Leak Audit meet snelheid, catalogusarchitectuur en checkout in je shop, en zet er een maandelijks bedrag op.",
  },
};

// Getypeerd met de vorm van de Engelse illustratiecopy: een ontbrekende NL-key is een compileerfout.
export const illustrationCopy: IllustrationCopy = {
  title: "Paginagewicht op mobiel",
  before: "Voor",
  after: "Na",
  legend: {
    images: "Beelden",
    scripts: "Scripts",
    apps: "Apps",
  },
  caption: "Hetzelfde beeld, juiste maat",
};
