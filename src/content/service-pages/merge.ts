// Voegt de copy van een servicepagina (tekst, per taal) samen met de gedeelde data (hrefs) tot
// wat de v3-componenten als `content` krijgen. Een label zonder href, of een href zonder label,
// is een fout in de content: dat gooit hier meteen, zodat de build faalt in plaats van dat er
// stil een knop verdwijnt of naar nergens wijst.

import type {
  AfterCopy,
  CtaContent,
  CtaCopy,
  CtaShared,
  HeroContent,
  HeroCopy,
  HeroShared,
  PageLink,
  StepsContent,
  StepsCopy,
  SubPageContent,
  SubPageCopy,
  SubPageShared,
  TwoCellContent,
  TwoCellCopy,
  TwoCellShared,
} from "./types";

/** Koppelt een optioneel label aan een optionele href. Beide of geen van beide. */
export function optionalLink(
  label: string | undefined,
  href: string | undefined,
  where: string,
): PageLink | undefined {
  if (label === undefined && href === undefined) return undefined;
  if (href === undefined) {
    throw new Error(`[service-pages] ${where}: label "${label}" heeft geen href in de shared data.`);
  }
  if (label === undefined) {
    throw new Error(`[service-pages] ${where}: href "${href}" heeft geen label in de copy.`);
  }
  return { label, href };
}

/** Als optionalLink, maar het label is verplicht. */
export function requiredLink(label: string, href: string | undefined, where: string): PageLink {
  if (!href) {
    throw new Error(`[service-pages] ${where}: label "${label}" heeft geen href in de shared data.`);
  }
  return { label, href };
}

export function mergeHero(copy: HeroCopy, shared: HeroShared, where = "hero"): HeroContent {
  const { primaryCta, secondaryCta, ...text } = copy;
  return {
    ...text,
    primaryCta: requiredLink(primaryCta, shared.primaryHref, `${where}.primaryCta`),
    secondaryCta: optionalLink(secondaryCta, shared.secondaryHref, `${where}.secondaryCta`),
  };
}

export function mergeSteps(copy: StepsCopy, afterHref: string | undefined, where = "steps"): StepsContent {
  const { after, ...rest } = copy;
  if (!after && afterHref !== undefined) {
    throw new Error(`[service-pages] ${where}.after: href "${afterHref}" zonder "After this"-copy.`);
  }
  return {
    ...rest,
    after: after ? mergeAfter(after, afterHref, `${where}.after`) : undefined,
  };
}

function mergeAfter(after: AfterCopy, href: string | undefined, where: string) {
  return { label: after.label, text: after.text, cta: requiredLink(after.cta, href, `${where}.cta`) };
}

export function mergeCta(copy: CtaCopy, shared: CtaShared, where = "cta"): CtaContent {
  const { primaryCta, secondaryCta, ...text } = copy;
  return {
    ...text,
    primaryCta: requiredLink(primaryCta, shared.primaryHref, `${where}.primaryCta`),
    secondaryCta: optionalLink(secondaryCta, shared.secondaryHref, `${where}.secondaryCta`),
  };
}

export function mergeTwoCell(copy: TwoCellCopy, shared: TwoCellShared = {}, where = "twoCell"): TwoCellContent {
  const { link: leftLink, ...left } = copy.left;
  const { link: rightLink, ...right } = copy.right;
  return {
    label: copy.label,
    title: copy.title,
    intro: copy.intro,
    left: { ...left, link: optionalLink(leftLink, shared.leftHref, `${where}.left.link`) },
    right: { ...right, link: optionalLink(rightLink, shared.rightHref, `${where}.right.link`) },
  };
}

/** De vaste subpagina-opbouw in één keer. `page` komt in de foutmelding (bijv. "stack-rebuild/nl"). */
export function mergeSubPage(copy: SubPageCopy, shared: SubPageShared, page = "sub-page"): SubPageContent {
  return {
    hero: mergeHero(
      copy.hero,
      { primaryHref: shared.heroPrimaryHref, secondaryHref: shared.heroSecondaryHref },
      `${page}: hero`,
    ),
    whatYouGet: copy.whatYouGet,
    qualifier: copy.qualifier,
    steps: mergeSteps(copy.steps, shared.afterHref, `${page}: steps`),
    faq: copy.faq,
    cta: mergeCta(
      copy.cta,
      { primaryHref: shared.ctaPrimaryHref, secondaryHref: shared.ctaSecondaryHref },
      `${page}: cta`,
    ),
  };
}
