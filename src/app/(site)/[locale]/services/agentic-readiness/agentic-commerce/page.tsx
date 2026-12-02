import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getPillarById } from "@/content";
import { getAgenticCommercePage } from "@/content/service-pages/agentic-commerce";
import { PageHero } from "@/components/v3/page-hero";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { ChecklistSplit } from "@/components/v3/checklist-split";
import { StepCells } from "@/components/v3/step-cells";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { RelatedCells } from "@/containers/services/agentic-commerce/related-cells";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const pillar = getPillarById(locale, "agentic-commerce");
  return {
    title: pillar.seoTitle,
    description: pillar.seoDescription,
    alternates: staticAlternates(locale, pillar.slug),
  };
}

// Pijler 1 van Agentic Readiness in v3: gevonden, begrepen en gekocht worden door AI-agents. Geen
// eigen Figma-frame: de subpagina-opbouw van de servicepagina's, met de hero zonder illustratie.
// Banden: donkere hero, lichte inhoud, donkere werkwijze, lichte FAQ en doorlinks, donkere CTA.
export default async function AgenticCommercePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getAgenticCommercePage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} />
      <QualifierCells content={page.qualifier} tone="light" />
      {page.whatWeAssess && <ChecklistSplit content={page.whatWeAssess} tone="light" />}
      <StepCells content={page.steps} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <RelatedCells content={page.related} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
