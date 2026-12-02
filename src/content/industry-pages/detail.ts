// Content van de v3-sectorpagina's (/industries/<slug>, Figma "Industries" 46:806 e.v.). De tekst per
// sector komt uit findIndustry (src/content/{en,nl}/industry-pages/<slug>.ts), de vaste labels uit
// src/content/{en,nl}/industry-pages/common.ts en de dienstkaarten uit getServiceSummary.
// Importeer rechtstreeks: niet via src/content/index.ts.

import type { Locale } from "@/i18n/routing";
import { fillTemplate } from "@/lib/fill-template";
import { findIndustry, getServiceSummary } from "@/content";
import type { IndustryId } from "../types";
import type {
  ChecklistContent,
  CtaContent,
  FaqContent,
  HeroContent,
  QualifierContent,
} from "../service-pages/types";
import { mergeCta, mergeHero } from "../service-pages/merge";
import { AUDIT_HREF } from "../shared/service-pages/links";
import { INDUSTRIES_HREF } from "../shared/industry-pages/links";
import type {
  ApproachContent,
  IndustryIllustrationCopy,
  IndustryIllustrationSlot,
  SignalsContent,
  StatementContent,
} from "./types";
import { industryPageCommon as enCommon } from "../en/industry-pages/common";
import { industryPageCommon as nlCommon } from "../nl/industry-pages/common";
import { illustrationCopy as enAutoParts } from "../en/industry-pages/auto-parts";
import { illustrationCopy as enB2bWholesale } from "../en/industry-pages/b2b-wholesale";
import { illustrationCopy as enRetailHomegoods } from "../en/industry-pages/retail-homegoods";
import { illustrationCopy as enFoodBeverage } from "../en/industry-pages/food-beverage";
import { illustrationCopy as nlAutoParts } from "../nl/industry-pages/auto-parts";
import { illustrationCopy as nlB2bWholesale } from "../nl/industry-pages/b2b-wholesale";
import { illustrationCopy as nlRetailHomegoods } from "../nl/industry-pages/retail-homegoods";
import { illustrationCopy as nlFoodBeverage } from "../nl/industry-pages/food-beverage";

const common = { en: enCommon, nl: nlCommon } as const;

const illustrations: Record<Locale, IndustryIllustrationCopy> = {
  en: {
    "auto-parts": enAutoParts,
    "b2b-wholesale": enB2bWholesale,
    "retail-homegoods": enRetailHomegoods,
    "food-beverage": enFoodBeverage,
  },
  nl: {
    "auto-parts": nlAutoParts,
    "b2b-wholesale": nlB2bWholesale,
    "retail-homegoods": nlRetailHomegoods,
    "food-beverage": nlFoodBeverage,
  },
};

export type IndustryPage = {
  id: IndustryId;
  hero: HeroContent;
  illustration: IndustryIllustrationSlot;
  signals: SignalsContent;
  qualifier: QualifierContent;
  statement: StatementContent;
  whatWeFix: ChecklistContent;
  approach: ApproachContent;
  faq: FaqContent;
  cta: CtaContent;
};

/** "01 — Familiar?": genummerd sectielabel zoals op de v3-servicepagina's. */
function numbered(index: number, label: string) {
  return `${String(index).padStart(2, "0")} — ${label}`;
}

function step(n: number) {
  return String(n).padStart(2, "0");
}

// TypeScript koppelt illustrations[locale][id] niet aan dezelfde K als id; de map is wel per sector
// getypeerd, dus de unie klopt.
function illustrationSlot<K extends IndustryId>(id: K, content: IndustryIllustrationCopy[K]) {
  return { id, content } as IndustryIllustrationSlot;
}

/** Alle banden van één sectorpagina, of undefined voor een onbekende slug. */
export function getIndustryPage(locale: Locale, slug: string): IndustryPage | undefined {
  const industry = findIndustry(locale, slug);
  if (!industry) return undefined;

  const c = common[locale] ?? common.en;
  const where = `industries/${industry.id}/${locale}`;
  const name = { name: industry.name };

  // Volgorde en nummering van de genummerde banden; de statementband heeft geen nummer.
  let n = 0;
  const next = () => ++n;

  const signals: SignalsContent = {
    label: numbered(next(), c.signals.label),
    // Sectornaam met harde spaties: past de kop niet op één regel, dan breekt hij vóór de naam
    // ("Signals we see in / Food & Beverage.") en nooit na een losse "&".
    title: fillTemplate(c.signals.title, { name: industry.name.replace(/ /g, " ") }),
    signals: industry.symptoms,
  };

  const qualifier: QualifierContent = {
    label: numbered(next(), c.qualifier.label),
    title: c.qualifier.title,
    forYou: { label: c.qualifier.forYouLabel, items: industry.forWho },
    notForYou: industry.notForWho?.length
      ? { label: c.qualifier.notForYouLabel, items: industry.notForWho }
      : undefined,
  };

  const whatWeFix: ChecklistContent = {
    label: numbered(next(), c.fix.label),
    title: c.fix.title,
    items: industry.whatWeDo,
  };

  const approach: ApproachContent = {
    label: numbered(next(), c.approach.label),
    title: c.approach.title,
    intro: c.approach.intro,
    cards: industry.relatedServices.map((id) => {
      const service = getServiceSummary(locale, id);
      const stepLabel = fillTemplate(c.approach.step, { n: step(service.funnelStep) });
      return {
        step: id === "revenue-leak-audit" ? `${stepLabel} · ${c.approach.startHere}` : stepLabel,
        name: service.name,
        body: service.oneLiner,
        link: { label: c.approach.link, href: service.slug },
      };
    }),
  };

  const faq: FaqContent = {
    label: numbered(next(), c.faq.label),
    title: c.faq.title,
    items: industry.faq,
  };

  return {
    id: industry.id,
    hero: mergeHero(
      {
        label: fillTemplate(c.hero.label, name),
        title: industry.heroTitle,
        lede: industry.heroLede,
        primaryCta: c.hero.primaryCta,
        secondaryCta: c.hero.secondaryCta,
      },
      { primaryHref: AUDIT_HREF, secondaryHref: INDUSTRIES_HREF },
      `${where}: hero`,
    ),
    illustration: illustrationSlot(industry.id, illustrations[locale]?.[industry.id] ?? illustrations.en[industry.id]),
    signals,
    qualifier,
    statement: { label: industry.name, statement: industry.band.statement },
    whatWeFix,
    approach,
    faq,
    cta: mergeCta(
      {
        title: industry.cta.heading,
        intro: industry.cta.body,
        primaryCta: c.cta.primaryCta,
        secondaryCta: c.cta.secondaryCta,
      },
      { primaryHref: AUDIT_HREF, secondaryHref: INDUSTRIES_HREF },
      `${where}: cta`,
    ),
  };
}
