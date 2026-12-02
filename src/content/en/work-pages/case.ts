// Labels van de casepagina /our-work/[id] (Engels), letterlijk uit Figma "Case — desktop" (75:1281).
// De case zelf (klant, diensten, cijfers, quote) komt uit Sanity. Kop en intro van de slot-CTA en de
// titel van de kaart "All work" zijn dezelfde als op /our-work en komen uit ./overview; hier staan
// alleen de knoplabels. Hrefs staan in src/content/shared/work-pages/our-work.ts.

export const casePageCopy = {
  // Hero: mono-label "Case · {klant}" plus de metaregels.
  hero: {
    labelPrefix: "Case",
    meta: {
      client: "Client",
      services: "Services",
      platform: "Platform",
      live: "Live",
    },
  },

  results: {
    label: "The result",
  },

  // Knop op de showcasevideo; zelfde woorden als op de homepage (../home.ts).
  showcase: {
    playLabel: "Play video",
    pauseLabel: "Pause video",
  },

  // Voor/na-tabel (Figma 80:884).
  beforeAfter: {
    label: "By the numbers",
    title: "Before and after, measured.",
    columns: {
      metric: "Metric",
      before: "Before",
      after: "After",
      change: "Change",
      meaning: "What it means",
    },
  },

  quote: {
    label: "In their words",
  },

  otherCases: {
    label: "More work",
    title: "Other cases.",
    linkLabel: "Read the case",
    allWork: {
      eyebrow: "All work",
      link: "Back to all work",
    },
  },

  cta: {
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "View all work",
  },
} satisfies {
  hero: { labelPrefix: string; meta: { client: string; services: string; platform: string; live: string } };
  results: { label: string };
  showcase: { playLabel: string; pauseLabel: string };
  beforeAfter: {
    label: string;
    title: string;
    columns: { metric: string; before: string; after: string; change: string; meaning: string };
  };
  quote: { label: string };
  otherCases: { label: string; title: string; linkLabel: string; allWork: { eyebrow: string; link: string } };
  cta: { primaryCta: string; secondaryCta: string };
};
