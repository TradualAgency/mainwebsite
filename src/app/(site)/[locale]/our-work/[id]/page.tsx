import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { CaseHero } from "@/containers/our-work/case-hero";
import { CaseResults } from "@/containers/our-work/case-results";
import { CaseChapters } from "@/containers/our-work/case-chapters";
import { CaseShowcase } from "@/containers/our-work/case-showcase";
import { BeforeAfter } from "@/containers/our-work/before-after";
import { CaseGallery } from "@/containers/our-work/case-gallery";
import { OtherCases } from "@/containers/our-work/other-cases";
import { QuoteBand } from "@/components/v3/quote-band";
import { CtaBand } from "@/components/v3/cta-band";
import { getCasePageCopy } from "@/content/work-pages/case";
import { chaptersFromProject, toCaseCard, validResults } from "@/lib/case-view";
import { getProjectBySlug, getProjectSlugs, getRelatedProjects, getTranslatedProjectSlug } from "@/sanity/lib/getProjects";
import { urlFor } from "@/sanity/lib/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { toLocale, type Locale } from "@/i18n/routing";
import { localizedAlternates } from "@/lib/seo";

// Vangnet; een publish in Sanity ververst de pagina direct via /api/revalidate.
export const revalidate = 3600;

// Zelfde opzet als de Insights-detailpagina (app/insights/[slug]/page.tsx): statische
// params uit Sanity, metadata met OG-image en notFound() op een onbekende slug.
type Params = Promise<{ locale: Locale; id: string }>;

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const slugs = await getProjectSlugs(toLocale(params.locale));
  return slugs.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, id } = await params;
  const project = await getProjectBySlug(id, locale);

  if (!project) {
    const t = await getTranslations({ locale, namespace: "CaseDetail" });
    return { title: t("notFound") };
  }

  const ogImage = project.mainImage
    ? urlFor(project.mainImage).width(1200).height(630).url()
    : undefined;

  // seoTitle bevat zelf al "| Tradual"; absolute voorkomt dat het layout-template
  // ("%s | Tradual") er nog een keer achter plakt.
  const title = project.seoTitle ? { absolute: project.seoTitle } : project.title;
  const description = project.seoDescription || project.description;

  return {
    title,
    description,
    alternates: localizedAlternates(locale, {
      [locale]: `/our-work/${project.slug.current}`,
      ...Object.fromEntries((project._translations ?? []).filter((t) => t?.slug && t.language).map((t) => [t.language, `/our-work/${t.slug}`])),
    }),
    openGraph: {
      type: "article",
      title: project.seoTitle || project.title,
      description,
      images: ogImage
        ? [{ url: ogImage, alt: project.mainImage?.alt || project.title }]
        : undefined,
    },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const project = await getProjectBySlug(id, locale);

  if (!project) {
    const translated = await getTranslatedProjectSlug(id, locale);
    if (translated) redirect({ href: `/our-work/${translated}`, locale });
    notFound();
  }

  const related = await getRelatedProjects(id, locale, 2);
  const copy = getCasePageCopy(locale);

  // Casepagina in v3 (Figma "Case — Plumelle" 75:1281, voor/na-module 80:884). Elke band rendert
  // alleen als zijn data bestaat (de component geeft anders null), zodat een dunne case zoals
  // Easseli kort en compleet is in plaats van met lege banden. De layout rendert al een <main>.
  const quote = project.quote?.text?.trim();

  return (
    <div className="hc-root">
      <CaseHero project={project} labels={copy.hero} />
      <CaseResults figures={validResults(project, locale)} note={project.resultsNote} labels={copy.results} />
      <CaseChapters chapters={chaptersFromProject(project)} closing={project.resultClosing} />
      <CaseShowcase showcase={project.showcase} fallbackAlt={project.title} labels={copy.showcase} />
      <BeforeAfter metrics={project.metrics ?? []} note={project.metricsNote} labels={copy.beforeAfter} />
      {quote && <QuoteBand label={copy.quote.label} text={quote} attribution={project.quote?.attribution} />}
      <CaseGallery images={project.gallery ?? []} fallbackAlt={project.client || project.title} />
      <OtherCases cases={related.map((p) => toCaseCard(p, locale))} labels={copy.otherCases} />
      <CtaBand content={copy.cta} />
    </div>
  );
}
