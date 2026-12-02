// Content van /services/performance-layer: de vaste subpagina-opbouw (mergeSubPage) plus de labels
// en geometrie van de hero-illustratie. Importeer rechtstreeks: niet via src/content/index.ts.

import type { Locale } from "@/i18n/routing";
import type { SubPageContent } from "./types";
import { mergeSubPage } from "./merge";
import { performanceLayerCopy as en } from "../en/service-pages/performance-layer";
import { performanceLayerCopy as nl } from "../nl/service-pages/performance-layer";
import {
  performanceLayerIllustrationShared,
  performanceLayerShared,
  type PerformanceLayerNode,
} from "../shared/service-pages/performance-layer";

const copy = { en, nl } as const;

export type PerformanceLayerIllustrationContent = {
  /** Twee regels in het midden van de lus ("Every" / "month"). */
  centre: [string, string];
  nodes: (PerformanceLayerNode & { label: string })[];
};

export type PerformanceLayerPage = SubPageContent & { illustration: PerformanceLayerIllustrationContent };

export function getPerformanceLayerPage(locale: Locale): PerformanceLayerPage {
  const c = copy[locale] ?? copy.en;
  const { illustration, ...page } = c;

  return {
    ...mergeSubPage(page, performanceLayerShared, `performance-layer/${locale}`),
    illustration: {
      centre: illustration.centre,
      nodes: performanceLayerIllustrationShared.nodes.map((node) => ({
        ...node,
        label: illustration.nodes[node.id],
      })),
    },
  };
}
