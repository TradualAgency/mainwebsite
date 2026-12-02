// Content van /services (overzicht van alle diensten): hero met route-illustratie, dienstkaarten,
// "Where to start", positionering, FAQ en slot-CTA. Importeer rechtstreeks: niet via
// src/content/index.ts. Dienstnamen, volgorde en paden komen uit het register (getServices);
// de rest uit de copy per taal en de shared data.

import type { Locale } from "@/i18n/routing";
import type { ServiceId } from "../types";
import { getServices, getServiceSummary } from "../index";
import type { CtaContent, FaqContent, HeroContent, PageLink } from "./types";
import { mergeCta, mergeHero, optionalLink, requiredLink } from "./merge";
import { servicesOverviewCopy as en } from "../en/service-pages/overview";
import { servicesOverviewCopy as nl } from "../nl/service-pages/overview";
import {
  servicesOverviewIllustrationShared,
  servicesOverviewShared,
  type OverviewCardShared,
  type OverviewIllustrationNode,
  type OverviewRowShared,
} from "../shared/service-pages/overview";

const copy = { en, nl } as const;

// ---------- Copy-vormen (gebruikt door de copybestanden) ----------

export type OverviewIllustrationNodeId = "audit" | "rebuild" | "performance" | "predictive" | "agentic";

/** Eén dienstkaart (Figma 37:631). Naam komt uit het register; "For you if" heeft precies drie regels. */
export type OverviewCardCopy = {
  step: string;
  note: string;
  body: string;
  forYou: [string, string, string];
  primaryCta: string;
  secondaryCta?: string;
};

/** Eén rij in "Where to start" (Figma 37:740): symptoom → dienst (of scan) met korte noot. */
export type OverviewRowCopy = { symptom: string; target: string; note: string };

export type OverviewListCopy = { label: string; items: string[] };

/** Positionering (Figma 37:775): stelling plus twee lijsten (Tradual en je CRO-specialist). */
export type OverviewPositioningCopy = {
  title: string;
  body: string;
  us: OverviewListCopy;
  them: OverviewListCopy;
};

// ---------- Samengevoegd, zoals de componenten het krijgen ----------

export type OverviewCard = Omit<OverviewCardCopy, "primaryCta" | "secondaryCta" | "forYou"> & {
  id: ServiceId;
  name: string;
  forYouLabel: string;
  forYou: string[];
  primaryCta: PageLink;
  secondaryCta?: PageLink;
};

export type OverviewCardsContent = { label: string; title: string; intro: string; cards: OverviewCard[] };

export type OverviewRow = OverviewRowCopy & { href: string };

export type OverviewWhereToStartContent = { label: string; title: string; rows: OverviewRow[] };

export type OverviewPositioningContent = OverviewPositioningCopy;

export type OverviewIllustrationContent = {
  desktop: (OverviewIllustrationNode & { label: string })[];
  mobile: (OverviewIllustrationNode & { label: string })[];
};

export type ServicesOverviewPage = {
  metadata: { title: string; description: string };
  hero: HeroContent;
  illustration: OverviewIllustrationContent;
  services: OverviewCardsContent;
  whereToStart: OverviewWhereToStartContent;
  positioning: OverviewPositioningContent;
  faq: FaqContent;
  cta: CtaContent;
};

export function getServicesOverviewPage(locale: Locale): ServicesOverviewPage {
  const c = copy[locale] ?? copy.en;
  const s = servicesOverviewShared;
  const where = `overview/${locale}`;

  // Kaarten in registervolgorde; de copy is een Record<ServiceId, …>, dus elke dienst heeft er één.
  const cards = getServices(locale).map((service): OverviewCard => {
    const card: OverviewCardCopy = c.services.cards[service.id];
    const links: OverviewCardShared = s.cards[service.id];
    return {
      id: service.id,
      name: service.name,
      step: card.step,
      note: card.note,
      body: card.body,
      forYouLabel: c.services.forYouLabel,
      forYou: card.forYou,
      primaryCta: requiredLink(card.primaryCta, links.primaryHref ?? service.slug, `${where}: cards.${service.id}.primaryCta`),
      secondaryCta: optionalLink(card.secondaryCta, links.secondaryHref, `${where}: cards.${service.id}.secondaryCta`),
    };
  });

  const rows = c.whereToStart.rows.map((row, index): OverviewRow => {
    const target: OverviewRowShared | undefined = s.rows[index];
    if (!target) throw new Error(`[service-pages] ${where}: whereToStart.rows[${index}] heeft geen doel in de shared data.`);
    const href = target.href ?? getServiceSummary(locale, target.service).slug;
    return { ...row, href };
  });

  const illustrate = (nodes: OverviewIllustrationNode[]) =>
    nodes.map((node) => ({ ...node, label: c.illustration[node.id] }));

  return {
    metadata: c.metadata,
    hero: mergeHero(c.hero, s.hero, `${where}: hero`),
    illustration: {
      desktop: illustrate(servicesOverviewIllustrationShared.desktop),
      mobile: illustrate(servicesOverviewIllustrationShared.mobile),
    },
    services: { label: c.services.label, title: c.services.title, intro: c.services.intro, cards },
    whereToStart: { label: c.whereToStart.label, title: c.whereToStart.title, rows },
    positioning: c.positioning,
    faq: c.faq,
    cta: mergeCta(c.cta, s.cta, `${where}: cta`),
  };
}
