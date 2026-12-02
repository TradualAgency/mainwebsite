// Content van /services/predictive-layer: de vaste subpagina-opbouw (mergeSubPage), de tweecellige
// band "What we predict" (mergeTwoCell) en de labels van de hero-illustratie. Importeer
// rechtstreeks: niet via src/content/index.ts.

import type { Locale } from "@/i18n/routing";
import type { SubPageContent, TwoCellContent } from "./types";
import { mergeSubPage, mergeTwoCell } from "./merge";
import { predictiveLayerCopy as en } from "../en/service-pages/predictive-layer";
import { predictiveLayerCopy as nl } from "../nl/service-pages/predictive-layer";
import {
  predictiveLayerIllustrationShared,
  predictiveLayerShared,
  type PredictiveNodeId,
} from "../shared/service-pages/predictive-layer";

const copy = { en, nl } as const;

export type PredictiveLayerIllustrationContent = {
  history: string;
  today: string;
  forecast: string;
  nodes: { id: PredictiveNodeId; label: string; x: number; highlight: boolean }[];
};

export type PredictiveLayerPage = SubPageContent & {
  twoCell: TwoCellContent;
  illustration: PredictiveLayerIllustrationContent;
};

export function getPredictiveLayerPage(locale: Locale): PredictiveLayerPage {
  const c = copy[locale] ?? copy.en;
  const { illustration, twoCell, ...page } = c;
  const where = `predictive-layer/${locale}`;

  return {
    ...mergeSubPage(page, predictiveLayerShared, where),
    twoCell: mergeTwoCell(twoCell, {}, `${where}: twoCell`),
    illustration: {
      history: illustration.history,
      today: illustration.today,
      forecast: illustration.forecast,
      nodes: predictiveLayerIllustrationShared.nodes.map((node) => ({
        ...node,
        label: illustration.nodes[node.id],
      })),
    },
  };
}
