// lib/sanity/getProjects.ts
import { client } from '@/sanity/lib/client';
import { type Image, type PortableTextBlock } from '@sanity/types';
import type { Locale } from '@/i18n/routing';
import { LANG_FILTER, TRANSLATIONS_PROJECTION, translatedSlugQuery, type Translation } from './locale';
import { hasPlaceholder, isEmptyBlock, isTextBlock, plainText } from '@/lib/case-view';

type ProjectImage = Image & { alt?: string };
// Gallery-items hebben in het schema een caption naast de alt-tekst. _key zit als array-item
// altijd in de data en is de React-key (hetzelfde beeld kan twee keer in de galerij staan).
export type GalleryImage = ProjectImage & { _key?: string; caption?: string };

// Gedeelde kaartprojectie: de kaarten verwachten een volledig Project-object. De
// cijfers en de quote zitten erin zodat het overzicht geen query per case nodig heeft.
const CARD_PROJECTION = `{
  _id,
  title,
  cardTitle,
  summary,
  slug,
  description,
  mainImage,
  tags,
  featured,
  completedAt,
  client,
  projectUrl,
  industry,
  platform,
  markets,
  results,
  quote,
  seoDescription
}`;

// Query voor alle projecten
const PROJECTS_QUERY = `*[
  _type == "project"
  && ${LANG_FILTER}
  && defined(slug.current)
] | order(completedAt desc, _createdAt desc) ${CARD_PROJECTION}`;

// Query voor een specifiek project
const PROJECT_QUERY = `*[
  _type == "project"
  && ${LANG_FILTER}
  && slug.current == $slug
][0] {
  _id,
  title,
  cardTitle,
  summary,
  slug,
  description,
  heroDescription,
  mainImage,
  mainImageMobile,
  tags,
  featured,
  completedAt,
  client,
  projectUrl,
  industry,
  platform,
  markets,
  sections,
  content,
  showcase{ mediaType, alt, caption, image, "videoUrl": video.asset->url, "posterUrl": poster.asset->url },
  metrics,
  metricsNote,
  resultClosing,
  gallery,
  results,
  resultsNote,
  quote,
  seoTitle,
  seoDescription,
  language,
  ${TRANSLATIONS_PROJECTION}
}`;

// Slugs voor generateStaticParams op /our-work/[id], zelfde patroon als getPostSlugs().
const SLUGS_QUERY = `*[
  _type == "project"
  && ${LANG_FILTER}
  && defined(slug.current)
].slug.current`;

const SLUGS_WITH_TRANSLATIONS_QUERY = `*[
  _type == "project"
  && ${LANG_FILTER}
  && defined(slug.current)
]{
  "slug": slug.current,
  "updatedAt": _updatedAt,
  ${TRANSLATIONS_PROJECTION}
}`;

// Andere cases onderaan een casepagina; het aantal komt van de pagina (oud 3, nieuw 2).
const RELATED_QUERY = `*[
  _type == "project"
  && ${LANG_FILTER}
  && defined(slug.current)
  && slug.current != $slug
] | order(featured desc, completedAt desc, _createdAt desc) [0...$limit] ${CARD_PROJECTION}`;

const FEATURED_QUERY = `*[
  _type == "project"
  && ${LANG_FILTER}
  && featured == true
  && defined(slug.current)
] | order(completedAt desc, _createdAt desc) [0...6] ${CARD_PROJECTION}`;

const TRANSLATED_SLUG_QUERY = translatedSlugQuery('project');

// Gelijk aan StatBandItem, zodat results zonder mapping in StatBand kan.
export interface ProjectResult {
  value?: number;
  // Vervangt het getal als het ingevuld is (bijv. "2,8s → 1,2s"), zonder optel-animatie.
  display?: string;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface CaseSection {
  _key: string;
  heading: string;
  body?: PortableTextBlock[];
}

export interface CaseMetric {
  _key: string;
  label: string;
  before?: string;
  after: string;
  change?: string;
  // Kort verhaaltje onder het cijfer; de titels zijn speels, dit zegt wat er gemeten is.
  description?: string;
}

// Showcase tussen de hoofdstukken en het cijferblok: een afbeelding of een stille video.
export interface CaseShowcase {
  mediaType?: 'image' | 'video';
  alt?: string;
  caption?: string;
  image?: Image;
  videoUrl?: string;
  posterUrl?: string;
}

export interface Project {
  _id: string;
  // Altijd één regel: regelovergangen uit Studio zijn hier al door een spatie vervangen,
  // zodat kaarten, alt-teksten en metadata er geen last van hebben.
  title: string;
  // Dezelfde titel per regel, voor de hero die de afbreking wél toont.
  titleLines: string[];
  // Korte titel voor kaarten en de uitgelichte case; leeg = title.
  cardTitle?: string;
  // Twee à drie zinnen voor de uitgelichte case; leeg = seoDescription of description.
  summary?: string;
  platform?: string;
  // Bijschrift op de hero-afbeelding, bijvoorbeeld "NL · DE · EN".
  markets?: string;
  slug: { current: string };
  description: string;
  // Opgemaakte variant voor de hero van de casepagina; leeg = description tonen.
  heroDescription?: PortableTextBlock[];
  mainImage: ProjectImage;
  // Alleen op de casepagina: eigen hero-beeld voor telefoons. Ontbreekt het, dan toont
  // de hero ook daar de hoofdafbeelding.
  mainImageMobile?: Image;
  tags: string[];
  featured: boolean;
  completedAt: string;
  client: string;
  projectUrl: string;
  industry?: string;
  sections?: CaseSection[];
  content?: PortableTextBlock[];
  showcase?: CaseShowcase;
  metrics?: CaseMetric[];
  metricsNote?: string;
  resultClosing?: string;
  seoTitle?: string;
  seoDescription?: string;
  gallery?: GalleryImage[];
  results?: ProjectResult[];
  // Regel rechts boven de cijferband, bijvoorbeeld "Measured against the original baseline".
  // Per case, omdat niet elke case een nulmeting heeft (Easseli is vanaf nul gebouwd).
  resultsNote?: string;
  quote?: { text?: string; attribution?: string };
  language?: Locale;
  _translations?: Translation[];
}

export type ProjectSitemapEntry = { slug: string; updatedAt: string; _translations?: Translation[] };

// De titel mag in Studio over meerdere regels: met Enter, of met een getypte <br>.
// Beide worden hier gesplitst; ruwe HTML komt dus nooit in de pagina terecht.
const TITLE_BREAK = /\s*(?:<br\s*\/?>|\r?\n)\s*/i;

type RawProject = Omit<Project, 'titleLines'>;

function withTitleLines(project: RawProject): Project {
  const titleLines = (project.title ?? '').split(TITLE_BREAK).map((line) => line.trim()).filter(Boolean);
  return { ...project, title: titleLines.join(' '), titleLines };
}

// Een tekstblok (alinea, kop of één lijstitem) met een placeholder gaat er in zijn geheel
// uit; half ingevulde zinnen lezen slechter dan een ontbrekende. Daarnaast:
// - textSection: weg als de titel een placeholder heeft of als er na het filter geen tekst
//   overblijft (anders staat er een losse kop);
// - callout en knop: weg als de tekst, het label of de link een placeholder heeft;
// - afbeelding: blijft staan, maar een alt-tekst met een placeholder wordt leeggemaakt.
function withoutPlaceholderBlocks(blocks: PortableTextBlock[]): PortableTextBlock[] {
  return blocks.flatMap((block): PortableTextBlock[] => {
    if (isTextBlock(block)) return hasPlaceholder(plainText(block)) ? [] : [block];
    const fields = block as Record<string, unknown>;
    const text = (key: string) => (typeof fields[key] === 'string' ? (fields[key] as string) : undefined);
    switch (block._type) {
      case 'textSection': {
        if (hasPlaceholder(text('title'))) return [];
        const body = Array.isArray(fields.body) ? withoutPlaceholderBlocks(fields.body as PortableTextBlock[]) : [];
        return hasContent(body) ? [{ ...block, body }] : [];
      }
      case 'callout':
        return [text('text'), text('label')].some(hasPlaceholder) ? [] : [block];
      case 'button':
        return [text('label'), text('href')].some(hasPlaceholder) ? [] : [block];
      case 'image':
        return hasPlaceholder(text('alt')) ? [{ ...block, alt: undefined }] : [block];
      default:
        return [block];
    }
  });
}

// Lege alinea's tellen niet als inhoud, een afbeelding of embed wel.
function hasContent(blocks: PortableTextBlock[]): boolean {
  return blocks.some((block) => !isEmptyBlock(block));
}

function isH2(block: PortableTextBlock): boolean {
  return isTextBlock(block) && block.style === 'h2';
}

// Oude vrije content wordt op h2 in hoofdstukken geknipt (chaptersFromProject). Een h2 met een
// placeholder neemt daarom zijn hele hoofdstuk mee, tot de volgende h2; anders schuiven zijn
// alinea's onder het vorige hoofdstuk.
function withoutPlaceholderChapters(blocks: PortableTextBlock[]): PortableTextBlock[] {
  let skipping = false;
  return blocks.filter((block) => {
    if (isH2(block)) skipping = hasPlaceholder(plainText(block));
    return !skipping;
  });
}

// Undefined als er na het filter niets overblijft, zodat de hero terugvalt op description.
function cleanPortableText(blocks?: PortableTextBlock[]): PortableTextBlock[] | undefined {
  if (!blocks) return blocks;
  const kept = withoutPlaceholderBlocks(blocks);
  return hasContent(kept) ? kept : undefined;
}

// Zelfde als cleanPortableText, maar eerst hele hoofdstukken onder een placeholder-h2 eruit.
function cleanLegacyContent(blocks?: PortableTextBlock[]): PortableTextBlock[] | undefined {
  return blocks && cleanPortableText(withoutPlaceholderChapters(blocks));
}

// Een hoofdstuk zonder tekst na het filter zou een losse kop opleveren, dus dat gaat weg.
// Alleen als het filter iets heeft weggehaald: een bewust lege sectie blijft zoals hij was.
function cleanSections(sections?: CaseSection[]): CaseSection[] | undefined {
  return sections?.flatMap((section) => {
    if (hasPlaceholder(section.heading)) return [];
    if (!section.body) return [section];
    const body = withoutPlaceholderBlocks(section.body);
    if (body.length < section.body.length && !hasContent(body)) return [];
    return [{ ...section, body }];
  });
}

function cleanText(text?: string): string | undefined {
  return hasPlaceholder(text) ? undefined : text;
}

// Beeld blijft staan, alleen een alt-tekst met een placeholder gaat leeg (de component valt dan terug).
function cleanAlt<T extends { alt?: string }>(image: T): T {
  return hasPlaceholder(image.alt) ? { ...image, alt: undefined } : image;
}

// Gepubliceerde cases bevatten soms nog redactionele placeholders zoals "[X]%" of
// "[CONCEPT – naam invullen]". Die mogen nooit op een pagina komen, dus ze gaan er hier
// al uit, voor elke consumer (oud en nieuw) tegelijk. Titel, description en SEO-velden
// blijven bewust ongemoeid: leegmaken zou kaarten en metadata breken. Wie ze als terugval
// gebruikt (toFeaturedCase), slaat een kandidaat met placeholder zelf over.
function withoutPlaceholders(project: Project): Project {
  const results = project.results?.filter(
    (r) => ![r.display, r.label, r.prefix, r.suffix].some(hasPlaceholder),
  );
  const metrics = project.metrics?.filter(
    (m) => ![m.label, m.before, m.after, m.change, m.description].some(hasPlaceholder),
  );
  const quote =
    project.quote && (hasPlaceholder(project.quote.text) || hasPlaceholder(project.quote.attribution))
      ? undefined
      : project.quote;
  const showcase = project.showcase && cleanAlt({ ...project.showcase, caption: cleanText(project.showcase.caption) });
  const gallery = project.gallery?.map((image) => cleanAlt({ ...image, caption: cleanText(image.caption) }));
  return {
    ...project,
    mainImage: project.mainImage && cleanAlt(project.mainImage),
    cardTitle: cleanText(project.cardTitle),
    summary: cleanText(project.summary),
    platform: cleanText(project.platform),
    markets: cleanText(project.markets),
    results,
    metrics,
    quote,
    heroDescription: cleanPortableText(project.heroDescription),
    sections: cleanSections(project.sections),
    content: cleanLegacyContent(project.content),
    showcase,
    gallery,
    metricsNote: cleanText(project.metricsNote),
    resultsNote: cleanText(project.resultsNote),
    resultClosing: cleanText(project.resultClosing),
  };
}

function toProject(project: RawProject): Project {
  return withoutPlaceholders(withTitleLines(project));
}

export async function getProjects(locale: Locale): Promise<Project[]> {
  const projects = await client.fetch<RawProject[]>(PROJECTS_QUERY, { locale });
  return projects.map(toProject);
}

export async function getProjectBySlug(slug: string, locale: Locale): Promise<Project | null> {
  const project = await client.fetch<RawProject | null>(PROJECT_QUERY, { slug, locale });
  return project ? toProject(project) : null;
}

export async function getProjectSlugs(locale: Locale): Promise<string[]> {
  return await client.fetch<string[]>(SLUGS_QUERY, { locale });
}

export async function getProjectSlugsWithTranslations(locale: Locale): Promise<ProjectSitemapEntry[]> {
  return await client.fetch<ProjectSitemapEntry[]>(SLUGS_WITH_TRANSLATIONS_QUERY, { locale });
}

export async function getRelatedProjects(slug: string, locale: Locale, limit = 3): Promise<Project[]> {
  const projects = await client.fetch<RawProject[]>(RELATED_QUERY, { slug, locale, limit });
  return projects.map(toProject);
}

export async function getFeaturedProjects(locale: Locale): Promise<Project[]> {
  const projects = await client.fetch<RawProject[]>(FEATURED_QUERY, { locale });
  return projects.map(toProject);
}

export async function getTranslatedProjectSlug(slug: string, locale: Locale): Promise<string | null> {
  return await client.fetch<string | null>(TRANSLATED_SLUG_QUERY, { slug, locale });
}
