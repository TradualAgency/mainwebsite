// Copy van de sectorpagina /nl/industries/food-beverage (Nederlands). De IndustryCopy is letterlijk verhuisd
// uit src/content/nl/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy.

import type { IndustryCopy } from "../../types";
import type { IllustrationCopy } from "../../en/industry-pages/food-beverage";

export const industryCopy: IndustryCopy = {
  name: "Food & Beverage",
  seoTitle: "Shopify voor food & beverage webshops",
  navDescription: "Abonnementen, herhaalaankopen en mobiel verkeer, waar elke extra seconde nabestellingen kost.",
  oneLiner:
    "Herhaalaankoop is het hele model, en dat loopt via een checkout, een abonnementslaag en een dataspoor die allemaal elke keer moeten werken.",
  heroTitle: "In food en beverage is de tweede bestelling de business.",
  heroLede:
    "Je marge zit in herhaalaankopen, en herhaalaankopen zitten in een checkout, een abonnementslaag en een e-mailflow die elke keer moeten werken. Als een daarvan een procent inlevert, stapelt dat zich elke maand op.",
  symptoms: [
    "Abonnementsbeheer loopt via een app die je klanten vermijden",
    "Opzeggingen gebeuren omdat pauzeren moeilijker is dan opzeggen",
    "Mobiele checkout haakt veel harder af dan desktop, op impulsgedreven verkeer",
    "Je ziet welk kanaal eerste orders oplevert, maar niet de tweede",
    "Bundels en mix-and-match zijn gebouwd met apps die elkaar in de weg zitten",
    "Verzendkosten voor gekoelde of zware orders verrassen kopers bij de laatste stap",
  ],
  forWho: [
    "Herhaalaankoop of abonnement is een echt deel van je omzet, geen experiment",
    "Het grootste deel van je verkeer is mobiel en impulsgedreven",
    "Je koopt verkeer in zonder te weten welk deel ervan terugkomt",
  ],
  notForWho: [
    "Je verkoopt eenmalige cadeaupakketten zonder herhaalbeweging: de abonnementslaag is niet waar je geld zit",
  ],
  whatWeDo: [
    "Pauzeren, overslaan en wijzigen van een abonnement makkelijker maken dan opzeggen",
    "Churn door frictie scheiden van churn die er toch zou zijn geweest",
    "Mobiele checkout herbouwen voor impulsverkeer, inclusief wallets en one-tap-paden",
    "Verzend- en bezorgrealiteit vroeg tonen in plaats van bij de laatste stap",
    "Bundel- en mix-and-match-apps ontwarren die door de jaren heen zijn gestapeld",
    "Tracking die een acquisitiekanaal koppelt aan een tweede en derde order",
  ],
  band: {
    alt: "Glazen flessen op een roestvrijstalen bottellijn",
    statement: "Churn die begint met een onvindbare pauzeknop is geen churn. Het is frictie.",
  },
  faq: [
    {
      question: "We gebruiken een abonnementsapp. Moeten we die vervangen?",
      answer:
        "Niet standaard. Het grootste deel van de frictie zit in de klantgerichte flows eromheen, niet in de app zelf. We meten waar abonnees afhaken voordat we een migratie adviseren.",
    },
    {
      question: "Onze churn is hoog. Is dat een techniekprobleem?",
      answer:
        "Deels. Een deel van de churn is echt en geen enkele interface lost dat op. Wat we kunnen meten is het aandeel dat vertrekt omdat pauzeren moeilijker was dan opzeggen, en dat aandeel is meestal groter dan mensen verwachten.",
    },
    {
      question: "Waarom zou vindbaarheid voor AI ertoe doen voor food en beverage?",
      answer:
        "Omdat een vraag als \"welk havermelkabonnement moet ik nemen\" nu net zo vaak aan een assistent wordt gesteld als aan een zoekmachine. Als je productdata die vraag niet kan beantwoorden, noemt de assistent iemand anders.",
    },
  ],
  cta: {
    heading: "Zie wat je tweede bestelling waard is.",
    body: "De Revenue Leak Audit meet checkout, abonnementsflows en tracking, en vertaalt de frictie naar een bedrag per maand en per jaar.",
  },
};

// Getypeerd met de vorm van de Engelse illustratiecopy: een ontbrekende NL-key is een compileerfout.
export const illustrationCopy: IllustrationCopy = {
  label: "Herhaalbestellingen",
  orders: ["Bestelling 1", "Bestelling 2", "Bestelling 3"],
  options: "Pauzeren · Overslaan · Wijzigen",
  cancel: "Opzeggen",
  caption: "Maak pauzeren makkelijker dan opzeggen",
};
