import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getServiceSummary } from "@/content";
import { getPredictiveLayerPage } from "@/content/service-pages/predictive-layer";
import { PageHero } from "@/components/v3/page-hero";
import { ChecklistSplit } from "@/components/v3/checklist-split";
import { TwoCellSplit } from "@/components/v3/two-cell-split";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { StepCells } from "@/components/v3/step-cells";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { PredictiveLayerIllustration } from "@/containers/services/predictive-layer/illustration";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const service = getServiceSummary(locale, "predictive-layer");
  return {
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.oneLiner,
    alternates: staticAlternates(locale, service.slug),
  };
}

// Predictive Layer in v3 (Figma "Service — Predictive Layer" 70:1238): de vaste subpagina-opbouw
// met de voorspellingsgrafiek in de hero en de tweecellige band "What we predict" na "What you get".
// Banden wisselen donker/licht zoals in het ontwerp.
export default async function PredictiveLayerPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPredictiveLayerPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={<PredictiveLayerIllustration content={page.illustration} />} />
      {page.whatYouGet && <ChecklistSplit content={page.whatYouGet} tone="light" />}
      <TwoCellSplit content={page.twoCell} tone="light" />
      <QualifierCells content={page.qualifier} tone="light" />
      <StepCells content={page.steps} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
