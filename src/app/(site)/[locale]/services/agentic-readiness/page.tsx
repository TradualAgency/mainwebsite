import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getServiceSummary } from "@/content";
import { getAgenticReadinessPage } from "@/content/service-pages/agentic-readiness";
import { PageHero } from "@/components/v3/page-hero";
import { TwoCellSplit } from "@/components/v3/two-cell-split";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { StepCells } from "@/components/v3/step-cells";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { AgenticReadinessIllustration } from "@/containers/services/agentic-readiness/illustration";
import { AgenticReadinessScanBand } from "@/containers/services/agentic-readiness/scan-band";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const service = getServiceSummary(locale, "agentic-readiness");
  return {
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.oneLiner,
    alternates: staticAlternates(locale, service.slug),
  };
}

// Agentic Readiness in v3 (Figma "Service — Agentic Readiness" 41:1348): hero met het hub-diagram,
// de twee kanten (elke cel linkt naar zijn pijlerpagina), de scanband (#scan), voor wie, werkwijze,
// FAQ en slot-CTA. Geen "What you get"-band op deze pagina. Banden wisselen donker/licht zoals in
// het ontwerp.
export default async function AgenticReadinessPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getAgenticReadinessPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={<AgenticReadinessIllustration content={page.illustration} />} />
      <TwoCellSplit content={page.twoCell} tone="light" />
      <AgenticReadinessScanBand content={page.scan} />
      <QualifierCells content={page.qualifier} tone="light" />
      <StepCells content={page.steps} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
