import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getServiceSummary } from "@/content";
import { getPerformanceLayerPage } from "@/content/service-pages/performance-layer";
import { PageHero } from "@/components/v3/page-hero";
import { ChecklistSplit } from "@/components/v3/checklist-split";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { StepCells } from "@/components/v3/step-cells";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { PerformanceLayerIllustration } from "@/containers/services/performance-layer/illustration";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const service = getServiceSummary(locale, "performance-layer");
  return {
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.oneLiner,
    alternates: staticAlternates(locale, service.slug),
  };
}

// Performance Layer in v3 (Figma "Service — Performance Layer" 41:1170): de vaste subpagina-opbouw
// met de maandelijkse lus in de hero. "Who it's for" is hier één kolom (geen notForYou).
export default async function PerformanceLayerPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPerformanceLayerPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={<PerformanceLayerIllustration content={page.illustration} />} />
      {page.whatYouGet && <ChecklistSplit content={page.whatYouGet} tone="light" />}
      <QualifierCells content={page.qualifier} tone="light" />
      <StepCells content={page.steps} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
