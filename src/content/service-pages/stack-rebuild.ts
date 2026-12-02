// Content van /services/stack-rebuild: de vaste subpagina-opbouw (mergeSubPage) plus de labels en
// geometrie van de hero-illustratie. Importeer rechtstreeks: niet via src/content/index.ts.

import type { Locale } from "@/i18n/routing";
import type { SubPageContent } from "./types";
import { mergeSubPage } from "./merge";
import { stackRebuildCopy as en } from "../en/service-pages/stack-rebuild";
import { stackRebuildCopy as nl } from "../nl/service-pages/stack-rebuild";
import {
  stackRebuildIllustrationShared,
  stackRebuildShared,
  type StackRebuildCleanBlockId,
  type StackRebuildMessyBlock,
} from "../shared/service-pages/stack-rebuild";

const copy = { en, nl } as const;

export type StackRebuildIllustrationContent = {
  before: string;
  after: string;
  messy: StackRebuildMessyBlock[];
  clean: { id: StackRebuildCleanBlockId; label: string; y: number; highlight: boolean }[];
};

export type StackRebuildPage = SubPageContent & { illustration: StackRebuildIllustrationContent };

export function getStackRebuildPage(locale: Locale): StackRebuildPage {
  const c = copy[locale] ?? copy.en;
  const { illustration, ...page } = c;
  const s = stackRebuildIllustrationShared;

  return {
    ...mergeSubPage(page, stackRebuildShared, `stack-rebuild/${locale}`),
    illustration: {
      before: illustration.before,
      after: illustration.after,
      messy: s.messy,
      clean: s.clean.map((block) => ({ ...block, label: illustration.blocks[block.id] })),
    },
  };
}
