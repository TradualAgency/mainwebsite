// Content van /our-work (caseoverzicht, Figma "Our work — desktop" 75:804): hero met bewijspaneel,
// uitgelichte case, "More work" met de kaart "Your store next", "How every case runs", quote, FAQ en
// slot-CTA. Importeer rechtstreeks: niet via src/content/index.ts. Clientcomponenten importeren
// hier alleen types uit (`import type`), nooit waarden.
//
// Waar de data vandaan komt:
// - de cases zelf (namen, cijfers, beelden, quote): Sanity, niet deze laag;
// - dienstnaam, one-liner, pad en stapnummer (funnelStep) op de routekaarten: het register
//   (getServiceSummary);
// - laagnamen op de kaart "Your store next": homeCopy.leakLayers (src/content/{en,nl}/home.ts);
// - FAQ-vragen: ourWorkFaqs (src/content/{en,nl}/faqs.ts, via getFaqs);
// - overige tekst: src/content/{en,nl}/work-pages/overview.ts;
// - hrefs, de uitgelichte case en de volgorde van het bewijspaneel: src/content/shared/work-pages/our-work.ts.

import type { Locale } from "@/i18n/routing";
import { fillTemplate } from "@/lib/fill-template";
import { getFaqs, getServiceSummary } from "@/content";
import type { CtaContent, FaqContent, HeroContent, PageLink } from "../service-pages/types";
import { mergeCta, mergeHero, requiredLink } from "../service-pages/merge";
import type { ApproachContent } from "../industry-pages/types";
import { homeCopy as enHome } from "../en/home";
import { homeCopy as nlHome } from "../nl/home";
import { ourWorkPageCopy as en } from "../en/work-pages/overview";
import { ourWorkPageCopy as nl } from "../nl/work-pages/overview";
import {
  CASES_ANCHOR,
  FEATURED_CASE_SLUG,
  PROOF_CASE_SLUGS,
  ROUTE_SERVICES,
  ourWorkShared,
} from "../shared/work-pages/our-work";

const copy = { en, nl } as const;
const home = { en: enHome, nl: nlHome } as const;

// ---------- Samengevoegd, zoals de componenten het krijgen ----------

/**
 * Enkelvoud en meervoud van de teller in het bewijspaneel, met {n} als plek voor het aantal. Het
 * aantal is het aantal cases dat in Sanity echt een cijfer heeft:
 * `fillTemplate(n === 1 ? countLabel.one : countLabel.other, { n })`.
 */
export type CountLabel = { one: string; other: string };

/** Eén rij in het bewijspaneel: cijfer en bijschrift komen uit Sanity (via de slug), alleen het label staat hier. */
export type OurWorkProofRow = { slug: string; eyebrow: string };

/** Bewijspaneel in de hero (Figma 75:818). */
export type OurWorkProofContent = {
  title: string;
  countLabel: CountLabel;
  footnote: string;
  anchor: PageLink;
  /** In de volgorde van PROOF_CASE_SLUGS. */
  rows: OurWorkProofRow[];
};

/** Uitgelichte case (Figma 75:867). Op mobiel staat mobileLabel boven de samengevoegde caselijst. */
export type OurWorkFeaturedContent = {
  label: string;
  mobileLabel: string;
  title: string;
  linkLabel: string;
  /** Sanity-slug van de uitgelichte case. */
  slug: string;
};

/** Kaart "Your store next" (Figma 75:893): de vijf lagen met een leeg bedrag erachter. */
export type OurWorkNextCard = {
  eyebrow: string;
  title: string;
  body: string;
  /** "01".."05" plus de laagnaam uit homeCopy.leakLayers. */
  layers: { number: string; name: string }[];
  /** Staat waar bij een echte case het bedrag zou staan ("€ —"). */
  amountPlaceholder: string;
  link: PageLink;
};

/** "More work" (Figma 75:893): de overige cases (uit Sanity) plus de kaart "Your store next". */
export type OurWorkMoreContent = {
  label: string;
  title: string;
  linkLabel: string;
  next: OurWorkNextCard;
};

/**
 * "How every case runs" (Figma 75:953): de dienstkaarten van de sectorpagina's (ApproachCards),
 * plus het mobiele sectielabel. `step` op de kaarten is "Step 01 · Find", met het nummer uit funnelStep.
 */
export type OurWorkRouteContent = ApproachContent & { mobileLabel: string };

/** Quote (Figma 75:919): alleen het label; quote, naam en rol komen uit Sanity. */
export type OurWorkQuoteContent = { label: string };

/** FAQ (Figma 75:981) met het mobiele sectielabel. */
export type OurWorkFaqContent = FaqContent & { mobileLabel: string };

export type OurWorkPage = {
  metadata: { title: string; description: string };
  hero: HeroContent;
  proof: OurWorkProofContent;
  featured: OurWorkFeaturedContent;
  more: OurWorkMoreContent;
  route: OurWorkRouteContent;
  quote: OurWorkQuoteContent;
  faq: OurWorkFaqContent;
  cta: CtaContent;
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function getOurWorkPage(locale: Locale): OurWorkPage {
  const c = copy[locale] ?? copy.en;
  const layerNames = (home[locale] ?? home.en).leakLayers.map((layer) => layer.name);
  const s = ourWorkShared;
  const where = `our-work/${locale}`;

  return {
    metadata: c.metadata,
    hero: mergeHero(c.hero, s.hero, `${where}: hero`),
    proof: {
      title: c.proof.title,
      countLabel: c.proof.countLabel,
      footnote: c.proof.footnote,
      anchor: requiredLink(c.proof.anchor, CASES_ANCHOR, `${where}: proof.anchor`),
      rows: PROOF_CASE_SLUGS.map((slug) => ({ slug, ...c.proof.rows[slug] })),
    },
    featured: { ...c.featured, slug: FEATURED_CASE_SLUG },
    more: {
      label: c.more.label,
      title: c.more.title,
      linkLabel: c.more.linkLabel,
      next: {
        eyebrow: c.more.next.eyebrow,
        title: c.more.next.title,
        body: c.more.next.body,
        layers: layerNames.map((name, index) => ({ number: pad(index + 1), name })),
        amountPlaceholder: c.more.next.amountPlaceholder,
        link: requiredLink(c.more.next.link, s.nextHref, `${where}: more.next.link`),
      },
    },
    route: {
      label: c.route.label,
      mobileLabel: c.route.mobileLabel,
      title: c.route.title,
      intro: c.route.intro,
      cards: ROUTE_SERVICES.map((id) => {
        const service = getServiceSummary(locale, id);
        return {
          step: fillTemplate(c.route.step, { n: pad(service.funnelStep), stage: c.route.stages[id] }),
          name: service.name,
          body: service.oneLiner,
          link: { label: c.route.link, href: service.slug },
        };
      }),
    },
    quote: c.quote,
    faq: {
      label: c.faq.label,
      mobileLabel: c.faq.mobileLabel,
      title: c.faq.title,
      items: getFaqs(locale).ourWork,
    },
    cta: mergeCta(c.cta, s.cta, `${where}: cta`),
  };
}
