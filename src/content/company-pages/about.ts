// Content van /about (Figma "About — desktop" 98:776, mobiel 99:810): hero met de key/value-kaart
// "Tradual — how we work", missie, "Where it started", "The team", FAQ en de gedeelde slot-CTA.
// Importeer rechtstreeks: niet via src/content/index.ts.
//
// Waar de data vandaan komt:
// - FAQ-vragen: aboutFaqs (src/content/{en,nl}/faqs.ts, via getFaqs);
// - slot-CTA: getCompanyFinalCta (gedeeld met Insights en de artikelpagina);
// - overige tekst: src/content/{en,nl}/company-pages/about.ts;
// - hrefs, de volgorde van de kaart en de beelden: src/content/shared/company-pages/about.ts.

import type { Locale } from "@/i18n/routing";
import { getFaqs } from "@/content";
import type { CtaContent, FaqContent, HeroContent, HeroCopy, KeyValue } from "../service-pages/types";
import { mergeHero } from "../service-pages/merge";
import { getCompanyFinalCta } from "./final-cta";
import { aboutPageCopy as en } from "../en/company-pages/about";
import { aboutPageCopy as nl } from "../nl/company-pages/about";
import { HOW_WE_WORK_ROWS, aboutShared, type HowWeWorkRowId } from "../shared/company-pages/about";

const copy = { en, nl } as const;

// ---------- Copy per taal (alleen tekst) ----------

export type AboutPageCopy = {
  metadata: { title: string; description: string };
  hero: HeroCopy;
  /** Kaart rechts in de hero (Figma 98:1012). */
  howWeWork: {
    title: string;
    rows: Record<HowWeWorkRowId, KeyValue>;
    /** Gouden voetregel "Audit → Rebuild → Performance layer"; de pijlen tekent de component. */
    flow: string[];
  };
  /** "01 — Our mission" (Figma 98:870). */
  mission: { label: string; text: string };
  /** "02 — Where it started" (Figma 98:828): beeld met daaronder een grote en een kleine alinea. */
  origin: { label: string; title: string; lead: string; body: string; imageAlt: string };
  /** "03 — The team" (Figma 98:1040): alinea's links, beeld en vinkjeslijst rechts. */
  team: { label: string; title: string; paragraphs: string[]; points: string[]; imageAlt: string };
  /** "04 — FAQ" (Figma 98:930); de vragen komen uit aboutFaqs. */
  faq: { label: string; title: string };
};

// ---------- Samengevoegd, zoals de componenten het krijgen ----------

export type AboutImage = { src: string; width: number; height: number; alt: string };

export type HowWeWorkRow = KeyValue & { id: HowWeWorkRowId; hideOnMobile: boolean };

export type HowWeWorkContent = { title: string; rows: HowWeWorkRow[]; flow: string[] };

export type AboutMissionContent = AboutPageCopy["mission"];

export type AboutPage = {
  metadata: { title: string; description: string };
  hero: HeroContent;
  howWeWork: HowWeWorkContent;
  mission: AboutMissionContent;
  origin: { label: string; title: string; lead: string; body: string; image: AboutImage };
  team: { label: string; title: string; paragraphs: string[]; points: string[]; image: AboutImage };
  faq: FaqContent;
  cta: CtaContent;
};

export function getAboutPage(locale: Locale): AboutPage {
  const c = copy[locale] ?? copy.en;
  const s = aboutShared;
  const hidden: readonly HowWeWorkRowId[] = s.hiddenOnMobile;
  const { imageAlt: originAlt, ...origin } = c.origin;
  const { imageAlt: teamAlt, ...team } = c.team;

  return {
    metadata: c.metadata,
    hero: mergeHero(c.hero, s.hero, `about/${locale}: hero`),
    howWeWork: {
      title: c.howWeWork.title,
      rows: HOW_WE_WORK_ROWS.map((id) => ({ id, ...c.howWeWork.rows[id], hideOnMobile: hidden.includes(id) })),
      flow: c.howWeWork.flow,
    },
    mission: c.mission,
    origin: { ...origin, image: { ...s.images.origin, alt: originAlt } },
    team: { ...team, image: { ...s.images.team, alt: teamAlt } },
    faq: { label: c.faq.label, title: c.faq.title, items: getFaqs(locale).about },
    cta: getCompanyFinalCta(locale),
  };
}
