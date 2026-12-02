// Copy van de sectorpagina /nl/industries/b2b-wholesale (Nederlands). De IndustryCopy is letterlijk verhuisd
// uit src/content/nl/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy.

import type { IndustryCopy } from "../../types";
import type { IllustrationCopy } from "../../en/industry-pages/b2b-wholesale";

export const industryCopy: IndustryCopy = {
  name: "B2B & Groothandel",
  seoTitle: "Groothandel webshop op Shopify",
  navDescription: "Logins, prijsstaffels en bulkorders op een storefront die voor consumenten is gebouwd.",
  oneLiner:
    "Een B2B-koper plaatst een andere order dan een consument, op een storefront die voor consumenten is gebouwd.",
  heroTitle: "Je B2B-kopers bestellen anders. Je storefront weet dat niet.",
  heroLede:
    "Logins, klantspecifieke prijzen, staffelkortingen, herhaalorders, inkooporders. Elk daarvan loopt meestal via apps gestapeld op een checkout die is ontworpen voor één consument die één product koopt. In die laag lekt omzet weg, stilletjes.",
  symptoms: [
    "Klantspecifieke prijzen lopen via een app die moet laden voordat de prijzen kloppen",
    "Kopers zien een seconde lang consumentenprijzen voordat hun staffel ingaat",
    "Nabestellen betekent opnieuw de catalogus doorzoeken in plaats van een order herhalen",
    "Offerte- en inkooporderaanvragen verlaten de shop en belanden in een inbox",
    "Je salesteam voert handmatig orders in die de shop had kunnen aannemen",
    "Het accountgedeelte is een platformstandaard die geen koper twee keer wil gebruiken",
  ],
  forWho: [
    "Een wezenlijk deel van je omzet komt van terugkerende accounts, niet van eerste kopers",
    "Je werkt met staffel- of klantspecifieke prijzen en dat hangt aan elkaar van apps",
    "Je salesteam besteedt uren aan orders die de storefront had kunnen afhandelen",
  ],
  notForWho: [
    "Je verkoopt B2B volledig offline en de shop is een brochure: fix eerst het salesproces, dan de stack",
  ],
  whatWeDo: [
    "Prijslogica uit het render-pad halen, zodat kopers nooit de verkeerde prijs zien",
    "Nabestellen en bulkinvoer herbouwen rond hoe je accounts daadwerkelijk kopen",
    "Offertes en inkooporders de shop in brengen in plaats van een inbox",
    "Meten wat handmatige orderinvoer je per maand kost",
    "De app-stack snoeien die is gekocht om B2B op een consumentencheckout te plakken",
    "Tracking die accountomzet scheidt van anoniem verkeer",
  ],
  band: {
    alt: "Rijen in folie verpakte pallets in een distributiecentrum voor groothandel",
    statement: "De prijslaag waar je kopers op wachten, is de laag die je orders kost.",
  },
  faq: [
    {
      question: "Hebben we hiervoor een hoger platformabonnement nodig?",
      answer:
        "Niet altijd. Native B2B-functionaliteit lost een deel op en is goedkoper in onderhoud dan een stapel apps. Welke delen je nodig hebt, hangt af van je prijs- en goedkeuringsflows: dat beantwoordt de audit.",
    },
    {
      question: "Ons salesteam zegt dat de shop onze prijzen niet aankan.",
      answer:
        "Dat klopt meestal voor de huidige inrichting en niet voor het platform. De interessante vraag is welke prijsregels echt complex zijn, en welke alleen historisch ingewikkeld.",
    },
    {
      question: "Kunnen jullie ons ERP gesynchroniseerd houden?",
      answer:
        "We kijken hoe orders en prijzen tussen ERP en shop bewegen, en waar die sync stilletjes faalt. Een feed die geruisloos stukgaat is een van de duurste lekken die we vinden.",
    },
  ],
  cta: {
    heading: "Zie wat je B2B-laag werkelijk kost.",
    body: "De Revenue Leak Audit meet prijzen, checkout en nabestellen in je shop, en vertaalt de frictie naar een bedrag per maand.",
  },
};

// Getypeerd met de vorm van de Engelse illustratiecopy: een ontbrekende NL-key is een compileerfout.
export const illustrationCopy: IllustrationCopy = {
  account: "Account · Staffel B",
  product: "Stretchfolie, 23 µm",
  consumerPrice: "Consumentenprijs",
  tierPrice: "Jouw staffelprijs",
  priceCaption: "In de eerste render, niet nadat een app laadt",
  reorder: "Opnieuw bestellen",
  quote: "Offerte aanvragen",
  actionsCaption: "In de shop, niet in een inbox",
};
