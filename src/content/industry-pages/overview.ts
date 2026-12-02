// Content van /industries (overzicht van de sectoren, Figma "Industries — desktop" 45:733, mobiel
// 45:1030): hero met matrix-illustratie, sectorkaarten, "Same route"-tabel, FAQ en slot-CTA.
// Importeer rechtstreeks: niet via src/content/index.ts.
//
// Waar de data vandaan komt:
// - sectornamen, one-liners, iconen, paden en gerelateerde diensten: het register (getIndustries);
// - laagnamen in de illustratie: homeCopy.leakLayers (src/content/{en,nl}/home.ts);
// - FAQ-vragen: industriesFaqs (src/content/{en,nl}/faqs.ts, via getFaqs);
// - overige tekst: src/content/{en,nl}/industry-pages/overview.ts;
// - hrefs, de vier tabelkolommen en de hete cellen: src/content/shared/industry-pages/overview.ts.

import type { LucideIcon } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { fillTemplate } from "@/lib/fill-template";
import { getFaqs, getIndustries } from "@/content";
import type { IndustryId } from "../types";
import type { CtaContent, FaqContent, HeroContent, PageLink } from "../service-pages/types";
import { mergeCta, mergeHero } from "../service-pages/merge";
import { homeCopy as enHome } from "../en/home";
import { homeCopy as nlHome } from "../nl/home";
import { industriesOverviewCopy as en } from "../en/industry-pages/overview";
import { industriesOverviewCopy as nl } from "../nl/industry-pages/overview";
import {
  industriesMatrixHot,
  industriesOverviewShared,
  ROUTE_TABLE_SERVICES,
  type RouteTableServiceId,
} from "../shared/industry-pages/overview";

const copy = { en, nl } as const;
const home = { en: enHome, nl: nlHome } as const;

// ---------- Samengevoegd, zoals de componenten het krijgen ----------

/** Eén sector zoals de illustratie en de tabel hem tonen: naam en icoon uit het register. */
export type OverviewSector = { id: IndustryId; name: string; icon: LucideIcon };

/** Matrix in de hero (Figma 45:764): vier sectorkolommen, vijf laagrijen met hete cellen. */
export type IndustriesMatrixContent = {
  sectors: OverviewSector[];
  /** In laagvolgorde; `hot` loopt gelijk met `sectors`. */
  layers: { name: string; hot: boolean[] }[];
};

/** Eén sectorkaart (Figma 45:775): icoon, naam, one-liner, twee signalen en een knop. */
export type OverviewSectorCard = OverviewSector & {
  oneLiner: string;
  signals: string[];
  cta: PageLink;
};

export type OverviewSectorsContent = {
  label: string;
  title: string;
  intro: string;
  signalsLabel: string;
  cards: OverviewSectorCard[];
};

/** "Same route" (Figma 45:864): tabel op desktop, routeregel per sector op mobiel (45:1156). */
export type OverviewRouteContent = {
  label: string;
  title: string;
  intro: string;
  sectorColumn: string;
  /** Schermlezertekst voor een vinkje en een streepje. */
  included: string;
  excluded: string;
  columns: { id: RouteTableServiceId; label: string }[];
  rows: (OverviewSector & {
    /** Loopt gelijk met `columns`. */
    cells: boolean[];
    /** Labels van alleen de diensten die gelden, in kolomvolgorde (de mobiele routeregel). */
    route: string[];
  })[];
};

export type IndustriesOverviewPage = {
  metadata: { title: string; description: string };
  hero: HeroContent;
  illustration: IndustriesMatrixContent;
  sectors: OverviewSectorsContent;
  route: OverviewRouteContent;
  faq: FaqContent;
  cta: CtaContent;
};

export function getIndustriesOverviewPage(locale: Locale): IndustriesOverviewPage {
  const c = copy[locale] ?? copy.en;
  const layerNames = (home[locale] ?? home.en).leakLayers.map((layer) => layer.name);
  const s = industriesOverviewShared;
  const where = `industries-overview/${locale}`;

  const industries = getIndustries(locale);
  const sectors: OverviewSector[] = industries.map(({ id, name, icon }) => ({ id, name, icon }));

  const columns = ROUTE_TABLE_SERVICES.map((id) => ({ id, label: c.route.services[id] }));

  return {
    metadata: c.metadata,
    hero: mergeHero(c.hero, s.hero, `${where}: hero`),
    illustration: {
      sectors,
      layers: industriesMatrixHot.map((hot, index) => ({
        name: layerNames[index],
        hot: sectors.map((sector) => hot.includes(sector.id)),
      })),
    },
    sectors: {
      label: c.sectors.label,
      title: c.sectors.title,
      intro: c.sectors.intro,
      signalsLabel: c.sectors.signalsLabel,
      cards: industries.map((industry) => ({
        id: industry.id,
        name: industry.name,
        icon: industry.icon,
        oneLiner: industry.oneLiner,
        signals: c.sectors.signals[industry.id],
        cta: { label: fillTemplate(c.sectors.cta, { name: industry.name }), href: industry.slug },
      })),
    },
    route: {
      label: c.route.label,
      title: c.route.title,
      intro: c.route.intro,
      sectorColumn: c.route.sectorColumn,
      included: c.route.included,
      excluded: c.route.excluded,
      columns,
      rows: industries.map((industry) => {
        const cells = columns.map((column) => industry.relatedServices.includes(column.id));
        return {
          id: industry.id,
          name: industry.name,
          icon: industry.icon,
          cells,
          route: columns.filter((_, index) => cells[index]).map((column) => column.label),
        };
      }),
    },
    faq: { label: c.faq.label, title: c.faq.title, items: getFaqs(locale).industries },
    cta: mergeCta(c.cta, s.cta, `${where}: cta`),
  };
}
