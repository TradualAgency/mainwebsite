// Locale-bewuste toegang tot de content-laag. Elke getter voegt de gedeelde metadata
// (src/content/shared/*) samen met de copy van de gevraagde taal (src/content/{en,nl}/*).
// Beide taalmodules hebben exact dezelfde vorm; een ontbrekende NL-key is een compile error.

import type { Locale } from "@/i18n/routing";
import type {
  DetailedServiceId,
  Faq,
  GiftQuestion,
  GiftVerdict,
  Industry,
  IndustryId,
  LeakLayer,
  NavItem,
  NavLink,
  NavMegaChild,
  Pillar,
  PillarId,
  Positioning,
  ProcessStep,
  Service,
  ServiceId,
  ServiceSummary,
  Unique,
  WorkStep,
} from "./types";
import { PILLAR_ORDER, SERVICE_ORDER, pillarMeta, serviceMeta } from "./shared/services";
import { INDUSTRY_ORDER, industryMeta } from "./shared/industries";
import { leakLayerMeta } from "./shared/revenue-leak";
import * as en from "./en";
import * as nl from "./nl";

export { isMegaItem } from "./types";
export type * from "./types";

const copy = { en, nl } as const;

function copyFor(locale: Locale) {
  return copy[locale] ?? copy.en;
}

// ---------- Services ----------

// Koppelt de beeldpaden uit de metadata op volgorde aan de processtappen uit de copy.
function withProcessImages(
  process: { title: string; body: string; imageAlt: string }[],
  processImages: string[],
): ProcessStep[] {
  return process.map((step, index) => {
    const src = processImages[index];
    return {
      title: step.title,
      body: step.body,
      image: src ? { src, alt: step.imageAlt } : undefined,
    };
  });
}

// Volledige legacy-copy van een dienst. Niet voor predictive-layer: die heeft alleen een
// samenvatting (getServiceSummary) en een eigen paginalaag in src/content/service-pages.
export function getServiceById(locale: Locale, id: DetailedServiceId): Service {
  const meta = serviceMeta[id];
  const { process, ...text } = copyFor(locale).servicesCopy[id];
  const { processImages, ...rest } = meta;
  return {
    ...rest,
    ...text,
    process: withProcessImages(process, processImages),
  };
}

// Registerdeel van een dienst (naam, pad, funnelstap, icoon, SEO- en nav-tekst). Bestaat voor
// alle diensten, dus ook voor predictive-layer.
export function getServiceSummary(locale: Locale, id: ServiceId): ServiceSummary {
  const { slug, funnelStep, icon } = serviceMeta[id];
  const { name, seoTitle, seoDescription, shortName, oneLiner, navDescription } = copyFor(locale).servicesCopy[id];
  return { id, slug, funnelStep, icon, name, seoTitle, seoDescription, shortName, oneLiner, navDescription };
}

// Alle diensten in funnelvolgorde (SERVICE_ORDER), als samenvatting: nav, footer, sitemap en
// kaarten hebben niet meer nodig.
export function getServices(locale: Locale): ServiceSummary[] {
  return SERVICE_ORDER.map((id) => getServiceSummary(locale, id));
}

// ---------- Pijlers ----------

export function getPillarById(locale: Locale, id: PillarId): Pillar {
  const { processImages, agentIcons, ...meta } = pillarMeta[id];
  const { process, agents, ...text } = copyFor(locale).pillarsCopy[id];
  const parent = serviceMeta[meta.parent];
  return {
    ...meta,
    ...text,
    parentName: copyFor(locale).servicesCopy[meta.parent].name,
    parentSlug: parent.slug,
    process: withProcessImages(process, processImages),
    agents: agents?.map((agent, index) => ({ ...agent, icon: agentIcons?.[index] })),
  };
}

// Alle pijlers, optioneel alleen die van één dienst. Volgorde: PILLAR_ORDER.
export function getPillars(locale: Locale, parent?: ServiceId): Pillar[] {
  return PILLAR_ORDER.filter((id) => !parent || pillarMeta[id].parent === parent).map((id) =>
    getPillarById(locale, id),
  );
}

// ---------- Industries ----------

export function getIndustryById(locale: Locale, id: IndustryId): Industry {
  const { bandImage, ...meta } = industryMeta[id];
  const { band, ...text } = copyFor(locale).industriesCopy[id];
  return { ...meta, ...text, band: { image: bandImage, ...band } };
}

export function getIndustries(locale: Locale): Industry[] {
  return INDUSTRY_ORDER.map((id) => getIndustryById(locale, id));
}

// Voor route-params: onbekende slugs leveren undefined op (→ 404), geen exception.
export function findIndustry(locale: Locale, slug: string): Industry | undefined {
  return (INDUSTRY_ORDER as string[]).includes(slug) ? getIndustryById(locale, slug as IndustryId) : undefined;
}

// ---------- Revenue Leak-model ----------

export function getLeakLayers(locale: Locale): LeakLayer[] {
  const text = copyFor(locale).leakLayersCopy;
  return leakLayerMeta.map((meta, index) => ({ ...meta, ...text[index] }));
}

export function getCeoSignals(locale: Locale): string[] {
  return copyFor(locale).ceoSignals;
}

export function getMeasureCategories(locale: Locale): string[] {
  return copyFor(locale).measureCategories;
}

export function getGiftQuestions(locale: Locale): GiftQuestion[] {
  return copyFor(locale).giftQuestions;
}

export function getGiftVerdicts(locale: Locale): GiftVerdict[] {
  return copyFor(locale).giftVerdicts;
}

// ---------- FAQ's ----------

export function getFaqs(locale: Locale): {
  homepage: Faq[];
  industries: Faq[];
  insights: Faq[];
  about: Faq[];
  ourWork: Faq[];
} {
  const c = copyFor(locale);
  return {
    homepage: c.homepageFaqs,
    industries: c.industriesFaqs,
    insights: c.insightsFaqs,
    about: c.aboutFaqs,
    ourWork: c.ourWorkFaqs,
  };
}

// ---------- Pitch ----------

export function getUniques(locale: Locale): Unique[] {
  return copyFor(locale).uniques;
}

export function getPositioning(locale: Locale): Positioning {
  return copyFor(locale).positioning;
}

// ---------- Our work ----------

export function getWorkSteps(locale: Locale): WorkStep[] {
  return copyFor(locale).workSteps;
}

// ---------- Navigatie ----------

export type Nav = {
  mainNav: NavItem[];
  headerCtas: { primary: NavLink; secondary: NavLink };
  footerNav: {
    services: NavLink[];
    industries: NavLink[];
    company: NavLink[];
  };
};

// `cases` komt uit Sanity en wordt door de server-wrapper van de header meegegeven (de
// content-laag zelf haalt niets op). Zonder cases blijft "Our work" een gewone link.
export function getNav(locale: Locale, { cases = [] }: { cases?: NavMegaChild[] } = {}): Nav {
  const c = copyFor(locale).navCopy;
  const services = getServices(locale);
  const industries = getIndustries(locale);
  const pillars = getPillars(locale);

  return {
    mainNav: [
      {
        label: c.services,
        href: "/services",
        layout: "indexed",
        children: services.map((s) => ({
          label: s.name,
          href: s.slug,
          description: s.navDescription,
          children: pillars
            .filter((p) => p.parent === s.id)
            .map((p) => ({ label: p.name, href: p.slug })),
        })),
        panelIntro: c.servicesPanelIntro,
        panelCta: { label: c.servicesPanelCta, href: "/services" },
      },
      {
        label: c.industries,
        href: "/industries",
        layout: "indexed",
        children: industries.map((i) => ({
          label: i.name,
          href: i.slug,
          description: i.navDescription,
        })),
        panelIntro: c.industriesPanelIntro,
        panelCta: { label: c.industriesPanelCta, href: "/industries" },
      },
      { label: c.revenueLeak, href: "/revenue-leak" },
      {
        label: c.ourWork,
        href: "/our-work",
        layout: "cases",
        children: cases,
        panelIntro: c.ourWorkPanelIntro,
        panelCta: { label: c.ourWorkPanelCta, href: "/our-work" },
      },
      {
        label: c.about,
        href: "/about",
        layout: "plain",
        children: [
          { label: c.about, href: "/about", description: c.aboutDescription },
          { label: c.insights, href: "/insights", description: c.insightsDescription },
          { label: c.contact, href: "/contact", description: c.contactDescription },
          { label: c.bookCall, href: "/book-a-call", description: c.bookCallDescription },
        ],
        panelIntro: c.aboutPanelIntro,
        panelCta: { label: c.aboutPanelCta, href: "/about" },
      },
    ],
    headerCtas: {
      primary: { label: c.primaryCta, href: "/services/revenue-leak-audit" },
      secondary: { label: c.bookCall, href: "/book-a-call" },
    },
    footerNav: {
      services: services.map((s) => ({ label: s.name, href: s.slug })),
      industries: industries.map((i) => ({ label: i.name, href: i.slug })),
      company: [
        { label: c.about, href: "/about" },
        { label: c.ourWork, href: "/our-work" },
        { label: c.revenueLeak, href: "/revenue-leak" },
        { label: c.insights, href: "/insights" },
      ],
    },
  };
}

// Alles in één keer, voor pagina's die veel nodig hebben.
export function getContent(locale: Locale) {
  return {
    services: getServices(locale),
    industries: getIndustries(locale),
    leakLayers: getLeakLayers(locale),
    ceoSignals: getCeoSignals(locale),
    measureCategories: getMeasureCategories(locale),
    giftQuestions: getGiftQuestions(locale),
    giftVerdicts: getGiftVerdicts(locale),
    faqs: getFaqs(locale),
    uniques: getUniques(locale),
    positioning: getPositioning(locale),
    workSteps: getWorkSteps(locale),
    nav: getNav(locale),
  };
}

// ---------- Homepage ----------
// Getter en types staan in eigen bestanden (home.ts, home-types.ts).

export { getHomeCopy } from "./home";
export type * from "./home-types";
