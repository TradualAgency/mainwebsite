// Content van /services/agentic-readiness/ai-agents (pijler 2 van Agentic Readiness) in v3-vorm.
// De tekst komt uit de pijler-copy (getPillarById → src/content/{en,nl}/pillars/ai-agents.ts),
// aangevuld met de paar labels die v3 nodig heeft (src/content/{en,nl}/service-pages/ai-agents.ts).
// Importeer rechtstreeks: niet via src/content/index.ts.

import type { LucideIcon } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { fillTemplate } from "@/lib/fill-template";
import { getPillarById, getServiceSummary } from "../index";
import type { CtaContent, FaqContent, HeroContent, PageLink, QualifierContent, StepsContent } from "./types";
import { mergeCta, mergeHero, mergeSteps } from "./merge";
import { aiAgentsCopy as en } from "../en/service-pages/ai-agents";
import { aiAgentsCopy as nl } from "../nl/service-pages/ai-agents";
import { aiAgentsShared } from "../shared/service-pages/ai-agents";

const copy = { en, nl } as const;

/** Eén cel in een kaartenraster: icoon, titel, tekst, optioneel bullets en een tekstlink. */
export type AiAgentsCard = {
  title: string;
  body: string;
  items?: string[];
  icon?: LucideIcon;
  link?: PageLink;
};

/** Kaartenraster met sectiekop (de vier agents, en "The other side of agents"). */
export type AiAgentsCardsContent = {
  label: string;
  title: string;
  intro?: string;
  cards: AiAgentsCard[];
};

export type AiAgentsPage = {
  hero: HeroContent;
  agents?: AiAgentsCardsContent;
  qualifier: QualifierContent;
  steps: StepsContent;
  faq: FaqContent;
  related: AiAgentsCardsContent;
  cta: CtaContent;
};

// De mono-labels ("01 — Four agents") staan genummerd in de extra copy; de koppen en intro's
// komen uit pillar.sections. De eyebrows uit de pijler-copy worden hier dus niet gebruikt.
export function getAiAgentsPage(locale: Locale): AiAgentsPage {
  const c = copy[locale] ?? copy.en;
  const where = `ai-agents/${locale}`;
  const pillar = getPillarById(locale, "ai-agents");
  const sibling = getPillarById(locale, "agentic-commerce");
  const parent = getServiceSummary(locale, pillar.parent);
  const { sections } = pillar;
  const { labels } = c;

  const agents =
    pillar.agents && sections.agents
      ? {
          label: labels.agents,
          title: sections.agents.title,
          intro: sections.agents.intro,
          cards: pillar.agents.map(({ title, body, items, icon }) => ({ title, body, items, icon })),
        }
      : undefined;

  return {
    hero: mergeHero(
      {
        label: labels.hero,
        title: pillar.heroTitle,
        lede: pillar.heroLede,
        primaryCta: sections.cta.primaryLabel,
        secondaryCta: sections.cta.secondaryLabel,
      },
      { primaryHref: aiAgentsShared.heroPrimaryHref, secondaryHref: pillar.parentSlug },
      `${where}: hero`,
    ),
    agents,
    qualifier: {
      label: labels.qualifier,
      title: sections.qualifier.title,
      intro: sections.qualifier.intro,
      forYou: { label: c.qualifier.forYou, items: pillar.forWho },
      notForYou: pillar.notForWho?.length ? { label: c.qualifier.notForYou, items: pillar.notForWho } : undefined,
    },
    steps: mergeSteps(
      {
        label: labels.steps,
        title: sections.process.title,
        intro: sections.process.intro,
        steps: pillar.process.map(({ title, body }) => ({ title, body })),
      },
      undefined,
      `${where}: steps`,
    ),
    faq: {
      label: labels.faq,
      title: sections.faq.title,
      intro: sections.faq.intro,
      items: pillar.faq,
    },
    related: {
      label: labels.related,
      title: sections.related.title,
      intro: sections.related.intro,
      cards: [
        {
          ...sibling.card,
          icon: sibling.icon,
          link: { label: fillTemplate(c.related.link, { name: sibling.name }), href: sibling.slug },
        },
        {
          title: parent.name,
          body: parent.oneLiner,
          icon: parent.icon,
          link: { label: fillTemplate(c.related.link, { name: parent.name }), href: parent.slug },
        },
      ],
    },
    cta: mergeCta(
      {
        // Mono-label boven de slot-CTA, zoals op de zusterpijler agentic-commerce.
        label: sections.cta.eyebrow,
        title: sections.cta.heading,
        intro: sections.cta.body,
        primaryCta: sections.cta.primaryLabel,
        secondaryCta: sections.cta.secondaryLabel,
      },
      { primaryHref: aiAgentsShared.ctaPrimaryHref, secondaryHref: pillar.parentSlug },
      `${where}: cta`,
    ),
  };
}
