// Zet een Sanity-project om in de vormen die de v3-casecomponenten verwachten. Bewust
// zonder React en zonder @/content, zodat het zowel server- als client-side bruikbaar is.
import type { PortableTextBlock, PortableTextTextBlock } from '@sanity/types';
import type { Project, ProjectResult } from '@/sanity/lib/getProjects';
import { urlFor } from '@/sanity/lib/image';

export type CaseFigure = { value: string; caption: string };
export type CaseImage = { src: string; alt: string };
export type CaseCardView = {
  href: string;
  image: CaseImage | null;
  eyebrow: string;
  title: string;
  figure?: CaseFigure;
  tags: string[];
};
export type FeaturedCaseView = {
  href: string;
  image: CaseImage | null;
  eyebrow: string;
  title: string;
  summary: string;
  stats: CaseFigure[];
  chips: string[];
  quote?: { text: string; attribution?: string };
};
export type CaseChapterView = { key: string; heading: string; body: PortableTextBlock[] };

// Redactionele placeholders zoals "[X]%" of "[CONCEPT – naam invullen]".
const PLACEHOLDER = /\[[^\]]*\]/;

export function hasPlaceholder(text?: string | null): boolean {
  return typeof text === 'string' && PLACEHOLDER.test(text);
}

// Een woord als "languages" of "talen" krijgt een spatie; "%", "s" en "x" plakken vast.
const WORD_SUFFIX = /^\p{L}{2,}$/u;

// Typografisch minteken (U+2212); elk ander minteken (koppelteken, en-dash) wordt dit.
const MINUS = '\u2212';
const ANY_MINUS = /[-\u2212\u2013]/g;
// Een prefix die alleen een teken is ("+", "-", "−", "–").
const SIGN_ONLY = /^[+\-\u2212\u2013]$/;

// Zoveel decimalen als het getal in Sanity heeft en nooit afgerond: 157.1 blijft 157,1, 3 wordt
// geen 3,0 en 1e-7 wordt 0,0000001 (Intl kiest de kortste weergave tot 20 decimalen). -0 telt
// als 0 (signDisplay "negative"), en een negatief getal krijgt een echt minteken.
export function formatResult(result: ProjectResult, locale: string): string {
  if (result.display) return result.display;
  if (result.value == null) return '';

  const value = result.value === 0 ? 0 : result.value;
  const number = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 20,
    signDisplay: 'negative',
  })
    .format(value)
    .replace(ANY_MINUS, MINUS);

  // Een tekenprefix bij een getal dat zelf al negatief is, zou dubbel staan ("−-1,5s").
  const rawPrefix = result.prefix ?? '';
  const prefix = value < 0 && SIGN_ONLY.test(rawPrefix.trim()) ? '' : rawPrefix.replace(ANY_MINUS, MINUS);
  const suffix = result.suffix ?? '';
  const gap = WORD_SUFFIX.test(suffix) ? ' ' : '';
  return `${prefix}${number}${gap}${suffix}`;
}

export function validResults(project: Project, locale: string): CaseFigure[] {
  return (project.results ?? [])
    .filter((r) => (r.display || r.value != null) && ![r.display, r.label, r.prefix, r.suffix].some(hasPlaceholder))
    .map((r) => ({ value: formatResult(r, locale), caption: r.label ?? '' }));
}

// getProjects zet de titel al op één regel, maar een project kan ook uit een andere bron
// komen (preview, test), dus de afbreking wordt hier nog eens platgeslagen.
const LINE_BREAK = /\s*(?:<br\s*\/?>|\r?\n)\s*/gi;

function oneLine(text?: string | null): string {
  return (text ?? '').replace(LINE_BREAK, ' ').replace(/\s+/g, ' ').trim();
}

function caseTitle(project: Project): string {
  return oneLine(project.cardTitle) || oneLine(project.title);
}

function caseHref(project: Project): string {
  return `/our-work/${project.slug.current}`;
}

// Op kaarten en de uitgelichte case is het beeld zonder eigen alt-tekst decoratief (alt=""): de
// titel staat er al als kop en in de linknaam, dus anders hoort een schermlezer hem twee keer.
// De hero van de casepagina houdt zijn eigen terugval op de titel (case-hero.tsx).
function caseImage(project: Project, width: number): CaseImage | null {
  if (!project.mainImage?.asset) return null;
  return {
    src: urlFor(project.mainImage).width(width).auto('format').url(),
    alt: project.mainImage.alt?.trim() || '',
  };
}

// Samenvatting van de uitgelichte case: summary, anders seoDescription, anders description. Een
// kandidaat met een placeholder slaat de keten over; blijft er niets over, dan een lege string
// (de component laat de alinea dan weg).
function featuredSummary(project: Project): string {
  const candidates = [project.summary, project.seoDescription, project.description];
  return candidates.map((text) => text?.trim() ?? '').find((text) => text && !hasPlaceholder(text)) ?? '';
}

function eyebrow(client: string | undefined, ...details: (string | undefined)[]): string {
  const detail = details.map((d) => d?.trim()).find(Boolean);
  return [client?.trim(), detail].filter(Boolean).join(' · ');
}

export function toCaseCard(project: Project, locale: string): CaseCardView {
  return {
    href: caseHref(project),
    image: caseImage(project, 960),
    eyebrow: eyebrow(project.client, project.platform, project.industry),
    title: caseTitle(project),
    figure: validResults(project, locale)[0],
    tags: project.tags ?? [],
  };
}

export function toFeaturedCase(project: Project, locale: string): FeaturedCaseView {
  const { text, attribution } = project.quote ?? {};
  const quoteIsValid = Boolean(text?.trim()) && !hasPlaceholder(text) && !hasPlaceholder(attribution);
  return {
    href: caseHref(project),
    image: caseImage(project, 1280),
    eyebrow: eyebrow(project.client, project.industry, project.platform),
    title: caseTitle(project),
    summary: featuredSummary(project),
    stats: validResults(project, locale).slice(0, 3),
    chips: project.tags ?? [],
    quote: quoteIsValid && text ? { text, attribution: attribution || undefined } : undefined,
  };
}

export function isTextBlock(block: PortableTextBlock): block is PortableTextTextBlock {
  return block._type === 'block' && Array.isArray((block as PortableTextTextBlock).children);
}

export function plainText(block: PortableTextBlock): string {
  if (!isTextBlock(block)) return '';
  return block.children.map((child) => ('text' in child && typeof child.text === 'string' ? child.text : '')).join('');
}

// Een blok zonder tekst (lege alinea) telt niet; een afbeelding of embed wel.
export function isEmptyBlock(block: PortableTextBlock): boolean {
  return isTextBlock(block) && plainText(block).trim() === '';
}

export function chaptersFromProject(project: Project): CaseChapterView[] {
  const sections = (project.sections ?? []).filter((s) => s.heading?.trim());
  if (sections.length > 0) {
    return sections.map((s) => ({ key: s._key, heading: s.heading.trim(), body: s.body ?? [] }));
  }

  // Oudere cases (zoals de Engelse Plumelle) hebben alleen vrije content met h2-koppen.
  const content = project.content ?? [];
  if (content.length === 0) return [];

  const chapters: CaseChapterView[] = [];
  let intro: PortableTextBlock[] = [];
  for (const block of content) {
    if (isTextBlock(block) && block.style === 'h2') {
      chapters.push({ key: block._key || `chapter-${chapters.length}`, heading: oneLine(plainText(block)), body: [] });
    } else if (chapters.length > 0) {
      chapters[chapters.length - 1].body.push(block);
    } else {
      intro.push(block);
    }
  }

  if (intro.every(isEmptyBlock)) intro = [];
  // Zonder h2 is er geen kop om op te splitsen; dan wordt alles één hoofdstuk zonder kop
  // in plaats van dat de tekst verdwijnt.
  if (chapters.length === 0) return intro.length > 0 ? [{ key: 'content', heading: '', body: intro }] : [];
  chapters[0].body = [...intro, ...chapters[0].body];
  return chapters;
}
