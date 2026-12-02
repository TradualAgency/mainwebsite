// Gedeelde bouwstenen voor de v3-servicepagina's (overzicht, subpagina's en pijlers). Elke
// pagina heeft vier eigen bestanden, naar het model van de homepage (src/content/home.ts):
//
// - src/content/service-pages/<page>.ts            paginatype + accessor (bijv. getStackRebuildPage)
// - src/content/{en,nl}/service-pages/<page>.ts    alle zichtbare tekst (de *Copy-types hieronder)
// - src/content/shared/service-pages/<page>.ts     hrefs en illustratie-geometrie (*Shared)
//
// De accessor voegt copy en shared samen met de merge-functies uit ./merge tot de *Content-types,
// die de componenten in src/components/v3 als `content`-prop krijgen.
//
// Copy en shared zijn bewust gescheiden: een knoplabel staat in de copy, de href in shared. De
// merge gooit een fout als die twee niet bij elkaar passen (label zonder href of omgekeerd).
//
// NL-copy moet exact dezelfde vorm hebben als EN. Type de NL-export daarom met `typeof` van de EN-
// export (`import type { xCopy as en } from "../../en/service-pages/x"` → `export const xCopy:
// typeof en = { … }`), niet met het brede paginatype: dan zijn ook optionele velden die EN invult
// (secondaryCta, intro, after …) in NL verplicht en is een ontbrekende NL-key een compileerfout.

import type { Faq } from "../types";

export type { Faq };

/** Een knop of tekstlink zoals een component hem rendert. */
export type PageLink = { label: string; href: string };

/** Eén regel in een mono key/value-kaart ("@type  Product"). */
export type KeyValue = { key: string; value: string };

// ---------- Copy per taal (alleen tekst) ----------

/** Hero (Figma 41:981): mono-label, de enige <h1> van de pagina, lede en één of twee knoppen. */
export type HeroCopy = {
  label: string;
  title: string;
  lede: string;
  primaryCta: string;
  secondaryCta?: string;
};

/** "What you get" (Figma 41:998): kop links, lijst met vinkjes rechts. */
export type ChecklistCopy = {
  label: string;
  title: string;
  intro?: string;
  items: string[];
};

/** Eén kolom in "Who it's for": mono-label plus lijst. */
export type QualifierColumnCopy = { label: string; items: string[] };

/** "Who it's for" (Figma 41:1026, één kolom: 41:1226). Zonder notForYou wordt het één cel. */
export type QualifierCopy = {
  label: string;
  title: string;
  intro?: string;
  forYou: QualifierColumnCopy;
  notForYou?: QualifierColumnCopy;
};

export type StepCopy = { title: string; body: string };

/** Balk onder de stappen (Figma 41:1094): mono-label, één zin en een knop. */
export type AfterCopy = { label: string; text: string; cta: string };

/** "How it works" (Figma 41:1062): 4, 5 of 6 stappen; de nummers 01… worden gegenereerd. */
export type StepsCopy = {
  label: string;
  title: string;
  intro?: string;
  steps: StepCopy[];
  after?: AfterCopy;
};

/** FAQ (Figma 41:1101). Items hebben de vorm van het bestaande Faq-type. */
export type FaqCopy = {
  label: string;
  title: string;
  intro?: string;
  items: Faq[];
};

/** Slot-CTA (Figma 41:1121): grote gecentreerde kop, intro en één of twee knoppen. */
export type CtaCopy = {
  /** Optioneel mono-label boven de kop (SectionLabel-stijl), zoals "Where to start". */
  label?: string;
  title: string;
  intro?: string;
  primaryCta: string;
  secondaryCta?: string;
};

/** Linkercel van de tweecellige band: tekst plus mono key/value-kaart. */
export type TwoCellLeftCopy = {
  eyebrow: string;
  title: string;
  body: string;
  fields: KeyValue[];
  /** Gouden regel onderin de kaart ("→ Read by ChatGPT, …"). */
  footer?: string;
  /** Label van de optionele tekstlink onder de cel; de href staat in TwoCellShared. */
  link?: string;
};

/** Rechtercel van de tweecellige band: tekst plus rijen met titel en uitleg. */
export type TwoCellRightCopy = {
  eyebrow: string;
  title: string;
  body: string;
  rows: StepCopy[];
  link?: string;
};

/** Tweecellige band (Figma 41:1380 "Two sides" = 71:1058 "What we predict"). */
export type TwoCellCopy = {
  label: string;
  title: string;
  intro?: string;
  left: TwoCellLeftCopy;
  right: TwoCellRightCopy;
};

/** De vaste opbouw van een subpagina: hero, wat je krijgt, voor wie, werkwijze, FAQ, CTA. */
export type SubPageCopy = {
  hero: HeroCopy;
  whatYouGet?: ChecklistCopy;
  qualifier: QualifierCopy;
  steps: StepsCopy;
  faq: FaqCopy;
  cta: CtaCopy;
};

// ---------- Gedeelde data (taalonafhankelijk) ----------

export type HeroShared = { primaryHref: string; secondaryHref?: string };
export type CtaShared = { primaryHref: string; secondaryHref?: string };
export type TwoCellShared = { leftHref?: string; rightHref?: string };

/** Hrefs van een subpagina. Een href hoort bij precies één label in de copy. */
export type SubPageShared = {
  heroPrimaryHref: string;
  heroSecondaryHref?: string;
  /** Knop in de "After this"-balk; verplicht zodra steps.after in de copy staat. */
  afterHref?: string;
  ctaPrimaryHref: string;
  ctaSecondaryHref?: string;
};

// ---------- Samengevoegd, zoals de componenten het krijgen ----------

export type HeroContent = {
  label: string;
  title: string;
  lede: string;
  primaryCta: PageLink;
  secondaryCta?: PageLink;
};

export type ChecklistContent = ChecklistCopy;

export type QualifierContent = QualifierCopy;

export type AfterContent = { label: string; text: string; cta: PageLink };

export type StepsContent = {
  label: string;
  title: string;
  intro?: string;
  steps: StepCopy[];
  after?: AfterContent;
};

export type FaqContent = FaqCopy;

export type CtaContent = {
  label?: string;
  title: string;
  intro?: string;
  primaryCta: PageLink;
  secondaryCta?: PageLink;
};

export type TwoCellContent = {
  label: string;
  title: string;
  intro?: string;
  left: Omit<TwoCellLeftCopy, "link"> & { link?: PageLink };
  right: Omit<TwoCellRightCopy, "link"> & { link?: PageLink };
};

export type SubPageContent = {
  hero: HeroContent;
  whatYouGet?: ChecklistContent;
  qualifier: QualifierContent;
  steps: StepsContent;
  faq: FaqContent;
  cta: CtaContent;
};
