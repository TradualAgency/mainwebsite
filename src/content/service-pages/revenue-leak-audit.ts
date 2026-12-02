// Content van /services/revenue-leak-audit: de vaste subpagina-opbouw (mergeSubPage) plus de labels
// en geometrie van de hero-illustratie. Importeer rechtstreeks: niet via src/content/index.ts.
// Let op: de advertentie-landingspagina /lp/revenue-leak-audit heeft eigen content en staat los hiervan.

import type { Locale } from "@/i18n/routing";
import type { SubPageContent } from "./types";
import { mergeSubPage } from "./merge";
import { revenueLeakAuditCopy as en } from "../en/service-pages/revenue-leak-audit";
import { revenueLeakAuditCopy as nl } from "../nl/service-pages/revenue-leak-audit";
import {
  revenueLeakAuditIllustrationShared,
  revenueLeakAuditShared,
  type LeakLayerBar,
} from "../shared/service-pages/revenue-leak-audit";

const copy = { en, nl } as const;

export type RevenueLeakAuditIllustrationContent = {
  scan: string;
  layers: (LeakLayerBar & { number: string; label: string })[];
};

export type RevenueLeakAuditPage = SubPageContent & { illustration: RevenueLeakAuditIllustrationContent };

export function getRevenueLeakAuditPage(locale: Locale): RevenueLeakAuditPage {
  const c = copy[locale] ?? copy.en;
  const { illustration, ...page } = c;

  return {
    ...mergeSubPage(page, revenueLeakAuditShared, `revenue-leak-audit/${locale}`),
    illustration: {
      scan: illustration.scan,
      layers: revenueLeakAuditIllustrationShared.layers.map((layer, index) => ({
        ...layer,
        number: String(index + 1).padStart(2, "0"),
        label: illustration.layers[layer.id],
      })),
    },
  };
}
