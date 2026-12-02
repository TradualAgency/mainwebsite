// Content van /services/agentic-readiness: de vaste subpagina-opbouw (mergeSubPage) plus de
// tweecellige "Two sides"-band (mergeTwoCell), de eigen scanband en de labels en geometrie van de
// hero-illustratie. Importeer rechtstreeks: niet via src/content/index.ts.

import type { Locale } from "@/i18n/routing";
import type {
  PageLink,
  SubPageContent,
  TwoCellContent,
  TwoCellCopy,
  TwoCellLeftCopy,
} from "./types";
import { mergeSubPage, mergeTwoCell, requiredLink } from "./merge";
import { agenticReadinessCopy as en } from "../en/service-pages/agentic-readiness";
import { agenticReadinessCopy as nl } from "../nl/service-pages/agentic-readiness";
import {
  AGENTIC_READINESS_AGENT_IDS,
  AGENTIC_READINESS_BUYERS,
  AGENTIC_READINESS_ROWS,
  AGENTIC_READINESS_SCAN_ID,
  agenticReadinessCardFields,
  agenticReadinessScanShared,
  agenticReadinessShared,
  agenticReadinessTwoCellShared,
  type AgenticReadinessAgentId,
  type AgenticReadinessSampleKey,
} from "../shared/service-pages/agentic-readiness";

const copy = { en, nl } as const;

// ---------- Copy-vormen die alleen deze pagina heeft ----------

/**
 * "Two sides" (Figma 41:1380). Als TwoCellCopy, maar de kaartregels links komen uit de shared data:
 * de copy levert alleen de vertaalde voorbeeldwaarden en het begin van de gouden regel ("Read by").
 */
export type AgenticReadinessTwoCellCopy = Omit<TwoCellCopy, "left"> & {
  left: Omit<TwoCellLeftCopy, "fields" | "footer"> & {
    sample: Record<AgenticReadinessSampleKey, string>;
    readBy: string;
  };
};

/** Scanband (Figma 41:1433): kop, tekst en knop links, "What the scan covers" rechts. */
export type AgenticReadinessScanCopy = {
  label: string;
  title: string;
  intro: string;
  cta: string;
  coversLabel: string;
  items: string[];
};

/** Labels van de hero-illustratie (Figma 41:1379). */
export type AgenticReadinessIllustrationCopy = {
  buyersLabel: string;
  agentsLabel: string;
  store: string;
  agents: Record<AgenticReadinessAgentId, string>;
};

// ---------- Samengevoegd, zoals de componenten het krijgen ----------

export type AgenticReadinessScanContent = Omit<AgenticReadinessScanCopy, "cta"> & {
  id: string;
  cta: PageLink;
};

export type AgenticReadinessIllustrationContent = {
  buyersLabel: string;
  agentsLabel: string;
  store: string;
  /** Vier rijen: links een AI-assistent, rechts een agent, op dezelfde middenlijn y. */
  rows: { y: number; buyer: string; agent: string }[];
};

export type AgenticReadinessPage = SubPageContent & {
  twoCell: TwoCellContent;
  scan: AgenticReadinessScanContent;
  illustration: AgenticReadinessIllustrationContent;
};

export function getAgenticReadinessPage(locale: Locale): AgenticReadinessPage {
  const c = copy[locale] ?? copy.en;
  const { twoCell, scan, illustration, ...page } = c;
  const where = `agentic-readiness/${locale}`;
  const { sample, readBy, ...left } = twoCell.left;

  return {
    ...mergeSubPage(page, agenticReadinessShared, where),
    twoCell: mergeTwoCell(
      {
        ...twoCell,
        left: {
          ...left,
          fields: agenticReadinessCardFields.map((field) =>
            "sample" in field ? { key: field.key, value: sample[field.sample] } : field,
          ),
          footer: `→ ${readBy} ${AGENTIC_READINESS_BUYERS.join(", ")}`,
        },
      },
      agenticReadinessTwoCellShared,
      `${where}: twoCell`,
    ),
    scan: {
      ...scan,
      id: AGENTIC_READINESS_SCAN_ID,
      cta: requiredLink(scan.cta, agenticReadinessScanShared.ctaHref, `${where}: scan.cta`),
    },
    illustration: {
      buyersLabel: illustration.buyersLabel,
      agentsLabel: illustration.agentsLabel,
      store: illustration.store,
      rows: AGENTIC_READINESS_ROWS.map((y, index) => ({
        y,
        buyer: AGENTIC_READINESS_BUYERS[index],
        agent: illustration.agents[AGENTIC_READINESS_AGENT_IDS[index]],
      })),
    },
  };
}
