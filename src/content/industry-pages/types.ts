// Vormen voor de v3-sectorpagina's (/industries/<slug>) die de servicepagina's niet hebben. Hero,
// "Is this you?", "What we fix", FAQ en slot-CTA hergebruiken de types uit
// src/content/service-pages/types.ts; hier staan alleen de drie nieuwe banden en de illustratie.

import type { IndustryId } from "../types";
import type { PageLink } from "../service-pages/types";
import type { IllustrationCopy as AutoPartsIllustrationCopy } from "../en/industry-pages/auto-parts";
import type { IllustrationCopy as B2bWholesaleIllustrationCopy } from "../en/industry-pages/b2b-wholesale";
import type { IllustrationCopy as RetailHomegoodsIllustrationCopy } from "../en/industry-pages/retail-homegoods";
import type { IllustrationCopy as FoodBeverageIllustrationCopy } from "../en/industry-pages/food-beverage";

/** "01 — Familiar?" (Figma 46:838): zes genummerde signalen in een raster; de nummers 01… worden gegenereerd. */
export type SignalsContent = {
  label: string;
  title: string;
  signals: string[];
};

/** Tekstband op donker (Figma 46:894): gouden label met de sectornaam en een gecentreerde zin. */
export type StatementContent = {
  label: string;
  statement: string;
};

/** Eén dienstkaart in "Where to start" (Figma 46:939). */
export type ApproachCard = {
  /** "Step 01 · Start here" of "Step 02"; het nummer volgt funnelStep, niet Figma. */
  step: string;
  name: string;
  body: string;
  link: PageLink;
};

/** "04 — Where to start" (Figma 46:930): kop plus drie dienstkaarten. */
export type ApproachContent = {
  label: string;
  title: string;
  intro?: string;
  cards: ApproachCard[];
};

/**
 * Tekst van de hero-illustratie per sector. Het type komt uit de Engelse copy
 * (src/content/en/industry-pages/<slug>.ts, export `IllustrationCopy`); breid daar het object
 * `illustrationCopy` uit en dit type volgt vanzelf.
 */
export type IndustryIllustrationCopy = {
  "auto-parts": AutoPartsIllustrationCopy;
  "b2b-wholesale": B2bWholesaleIllustrationCopy;
  "retail-homegoods": RetailHomegoodsIllustrationCopy;
  "food-beverage": FoodBeverageIllustrationCopy;
};

/** Sector plus de bijbehorende illustratiecopy, als unie op `id` (zodat de switch in illustrations.tsx klopt). */
export type IndustryIllustrationSlot = {
  [K in IndustryId]: { id: K; content: IndustryIllustrationCopy[K] };
}[IndustryId];
