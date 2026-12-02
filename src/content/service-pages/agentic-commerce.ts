// Content van /services/agentic-readiness/agentic-commerce in v3. De tekst komt uit de pijlercopy
// (getPillarById); de extra v3-labels uit src/content/{en,nl}/service-pages/agentic-commerce.ts en de
// hrefs uit src/content/shared/service-pages/agentic-commerce.ts. Importeer rechtstreeks: niet via
// src/content/index.ts.

import type { LucideIcon } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { fillTemplate } from "@/lib/fill-template";
import { getPillarById, getPillars, getServiceSummary } from "@/content";
import type {
  ChecklistContent,
  CtaContent,
  FaqContent,
  HeroContent,
  PageLink,
  QualifierContent,
  StepsContent,
} from "./types";
import { mergeCta, mergeHero } from "./merge";
import { agenticCommerceCopy as en } from "../en/service-pages/agentic-commerce";
import { agenticCommerceCopy as nl } from "../nl/service-pages/agentic-commerce";
import { agenticCommerceShared as shared } from "../shared/service-pages/agentic-commerce";

const copy = { en, nl } as const;

/** Eén kaart in "The other side of agents": de andere pijler of de bovenliggende dienst. */
export type AgenticCommerceRelatedCell = {
  title: string;
  body: string;
  items?: string[];
  icon: LucideIcon;
  link: PageLink;
};

export type AgenticCommerceRelatedContent = {
  label: string;
  title: string;
  intro?: string;
  cells: AgenticCommerceRelatedCell[];
};

export type AgenticCommercePage = {
  hero: HeroContent;
  qualifier: QualifierContent;
  whatWeAssess?: ChecklistContent;
  steps: StepsContent;
  faq: FaqContent;
  related: AgenticCommerceRelatedContent;
  cta: CtaContent;
};

/** "01 — Why now": genummerd sectielabel zoals op de andere v3-servicepagina's. */
function numbered(index: number, label: string) {
  return `${String(index).padStart(2, "0")} — ${label}`;
}

export function getAgenticCommercePage(locale: Locale): AgenticCommercePage {
  const c = copy[locale] ?? copy.en;
  const pillar = getPillarById(locale, "agentic-commerce");
  const parent = getServiceSummary(locale, pillar.parent);
  const siblings = getPillars(locale, pillar.parent).filter((p) => p.id !== pillar.id);
  const { sections } = pillar;
  const where = `agentic-commerce/${locale}`;

  // Volgorde en nummering van de banden onder de hero; zonder deliverables schuift de rest op.
  let n = 0;
  const next = () => ++n;

  const qualifier: QualifierContent = {
    label: numbered(next(), sections.qualifier.eyebrow),
    title: sections.qualifier.title,
    intro: sections.qualifier.intro,
    forYou: { label: c.qualifier.forYouLabel, items: pillar.forWho },
  };

  const whatWeAssess: ChecklistContent | undefined =
    pillar.deliverables && sections.deliverables
      ? {
          label: numbered(next(), sections.deliverables.eyebrow),
          title: sections.deliverables.title,
          intro: sections.deliverables.intro,
          items: pillar.deliverables,
        }
      : undefined;

  const steps: StepsContent = {
    label: numbered(next(), sections.process.eyebrow),
    title: sections.process.title,
    intro: sections.process.intro,
    steps: pillar.process.map(({ title, body }) => ({ title, body })),
  };

  const faq: FaqContent = {
    label: numbered(next(), c.faq.label),
    title: sections.faq.title,
    intro: sections.faq.intro,
    items: pillar.faq,
  };

  const related: AgenticCommerceRelatedContent = {
    label: numbered(next(), sections.related.eyebrow),
    title: sections.related.title,
    intro: sections.related.intro,
    cells: [
      ...siblings.map((sibling) => ({
        title: sibling.card.title,
        body: sibling.card.body,
        items: sibling.card.items,
        icon: sibling.icon,
        link: { label: fillTemplate(c.related.pillarLink, { name: sibling.name }), href: sibling.slug },
      })),
      {
        title: parent.name,
        body: parent.navDescription,
        icon: parent.icon,
        link: { label: sections.cta.secondaryLabel, href: parent.slug },
      },
    ],
  };

  return {
    hero: mergeHero(
      {
        // Hiërarchie in het label: "Agentic Readiness — Agentic Commerce". Beide namen zijn Engels.
        label: `${pillar.parentName} — ${pillar.name}`,
        title: pillar.heroTitle,
        lede: pillar.heroLede,
        primaryCta: sections.cta.primaryLabel,
        secondaryCta: sections.cta.secondaryLabel,
      },
      { primaryHref: shared.heroPrimaryHref, secondaryHref: shared.heroSecondaryHref },
      `${where}: hero`,
    ),
    qualifier,
    whatWeAssess,
    steps,
    faq,
    related,
    cta: mergeCta(
      {
        label: sections.cta.eyebrow,
        title: sections.cta.heading,
        intro: sections.cta.body,
        primaryCta: sections.cta.primaryLabel,
        secondaryCta: sections.cta.secondaryLabel,
      },
      { primaryHref: shared.ctaPrimaryHref, secondaryHref: shared.ctaSecondaryHref },
      `${where}: cta`,
    ),
  };
}
