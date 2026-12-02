// Labels die op alle vier v3-sectorpagina's gelijk zijn (Nederlands). Waar het kon overgenomen uit
// de vroegere next-intl-namespaces IndustryDetail en Marketing.industryHero (inmiddels verwijderd); het aanvraaglabel is
// hetzelfde als op de NL-servicepagina's (src/content/nl/service-pages/).

import type { industryPageCommon as en } from "../../en/industry-pages/common";

export const industryPageCommon: typeof en = {
  hero: {
    label: "Sectoren — {name}",
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Alle sectoren",
  },
  signals: {
    label: "Herkenbaar?",
    title: "Signalen die we zien in {name}.",
  },
  qualifier: {
    label: "Voor wie dit is",
    title: "Ben jij dit?",
    forYouLabel: "Dit ben jij als",
    notForYouLabel: "Niet voor jou als",
  },
  fix: {
    label: "Wat we herstellen",
    title: "Waar we als eerste op jagen",
  },
  approach: {
    label: "Waar te beginnen",
    title: "Hoe we het zouden aanpakken.",
    intro: "Dezelfde route als altijd: eerst meten, dan herstellen wat aantoonbaar het meeste kost.",
    step: "Stap {n}",
    startHere: "Begin hier",
    link: "Bekijk dienst",
  },
  faq: {
    label: "FAQ",
    title: "Wat mensen in deze sector ons vragen.",
  },
  cta: {
    primaryCta: "Vraag een Revenue Leak Audit aan",
    secondaryCta: "Alle sectoren",
  },
};
