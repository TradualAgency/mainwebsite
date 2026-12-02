// Homepage-content: voegt de gedeelde data (shared/home.ts) samen met de copy van de gevraagde
// taal ({en,nl}/home.ts) tot precies wat de secties in src/containers/home als props krijgen.
// Wordt via src/content/index.ts geëxporteerd; importeer getHomeCopy vanaf "@/content".

import type { Locale } from "@/i18n/routing";
import type { HomeContent, HomeFigure, HomeLeakLayer } from "./home-types";
import { fillTemplate } from "@/lib/fill-template";
import { homeShared } from "./shared/home";
import { homeCopy as en } from "./en/home";
import { homeCopy as nl } from "./nl/home";

const copy = { en, nl } as const;

function formatFigure(figure: HomeFigure, numbers: Intl.NumberFormat): string {
  const value = typeof figure.value === "number" ? numbers.format(figure.value) : figure.value;
  return `${figure.prefix ?? ""}${value}${figure.suffix ?? ""}`;
}

export function getHomeCopy(locale: Locale): HomeContent {
  const c = copy[locale] ?? copy.en;
  const s = homeShared;
  const numbers = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
  const km = new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 });

  const layers: HomeLeakLayer[] = s.leakLayers.map((layer, i) => ({
    ...layer,
    ...c.leakLayers[i],
    impactLabel: c.impactLabels[layer.impact],
  }));

  const { productSchema } = s.aiAgents;
  const { sampleProduct, ...foundByAgents } = c.aiAgents.foundByAgents;

  return {
    hero: {
      title: c.hero.title,
      intro: c.hero.intro,
      primaryCta: { label: c.hero.primaryCta, href: s.hero.primaryHref },
      secondaryCta: { label: c.hero.secondaryCta, href: s.hero.secondaryHref },
      audience: c.hero.audience,
      circuits: s.globeCircuits.map(({ km: length, ...circuit }) => ({
        ...circuit,
        kmLabel: fillTemplate(c.globe.km, { km: km.format(length) }),
      })),
    },

    showcase: {
      video: { src: s.showcase.videoSrc, poster: s.showcase.videoPoster, ...c.showcase.video },
      dashboard: c.showcase.dashboard,
      layers,
    },

    proofStats: s.proofStats.map((figure, i) => ({
      value: formatFigure(figure, numbers),
      label: c.proofStats[i],
    })),

    whyTradual: {
      ...c.whyTradual,
      cells: c.whyTradual.cells.map((cell, i) => ({ icon: s.whyTradual.icons[i], ...cell })),
    },

    fiveLayers: {
      ...c.fiveLayers,
      cta: { label: c.fiveLayers.cta, href: s.fiveLayers.ctaHref },
      layers,
    },

    route: {
      label: c.route.label,
      title: c.route.title,
      intro: c.route.intro,
      steps: s.route.steps.map((step, i) => ({
        step: fillTemplate(c.route.stepLabel, { n: step.number }),
        ...c.route.steps[i],
        href: step.href,
      })),
      linkLabel: c.route.linkLabel,
      checkIcon: s.route.checkIcon,
      dashIcon: s.route.dashIcon,
      positioning: c.route.positioning,
    },

    aiAgents: {
      ...c.aiAgents,
      cta: { label: c.aiAgents.cta, href: s.aiAgents.ctaHref },
      foundByAgents: {
        ...foundByAgents,
        fields: [
          { key: "@type", value: productSchema.type },
          { key: "name", value: sampleProduct.name },
          { key: "gtin13", value: productSchema.gtin13 },
          { key: "brand", value: sampleProduct.brand },
          { key: "offers.availability", value: productSchema.availability },
          { key: "offers.priceCurrency", value: productSchema.priceCurrency },
        ],
      },
      whoIsLeaving: {
        ...c.aiAgents.whoIsLeaving,
        segments: s.aiAgents.segments.map((segment, i) => ({
          label: c.aiAgents.whoIsLeaving.segments[i],
          ...segment,
        })),
      },
      bottom: {
        text: c.aiAgents.bottom.text,
        cta: { label: c.aiAgents.bottom.cta, href: s.aiAgents.bottomCtaHref },
      },
    },

    cases: {
      ...c.cases,
      cta: { label: c.cases.cta, href: s.cases.ctaHref },
      items: s.cases.items.map((item, i) => ({
        value: formatFigure(item.value, numbers),
        client: item.client,
        href: item.href,
        ...c.cases.items[i],
      })),
    },

    selfTest: {
      ...c.selfTest,
      blindSpotThreshold: s.selfTest.blindSpotThreshold,
      cta: { label: c.selfTest.cta, href: s.selfTest.ctaHref },
    },

    finalCta: {
      title: c.finalCta.title,
      intro: c.finalCta.intro,
      primaryCta: { label: c.finalCta.primaryCta, href: s.finalCta.primaryHref },
      secondaryCta: { label: c.finalCta.secondaryCta, href: s.finalCta.secondaryHref },
    },
  };
}
