import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getServiceSummary } from "@/content";
import { getRevenueLeakAuditPage } from "@/content/service-pages/revenue-leak-audit";
import { PageHero } from "@/components/v3/page-hero";
import { ChecklistSplit } from "@/components/v3/checklist-split";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { StepCells } from "@/components/v3/step-cells";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { RevenueLeakAuditIllustration } from "@/containers/services/revenue-leak-audit/illustration";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const service = getServiceSummary(locale, "revenue-leak-audit");
  return {
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.oneLiner,
    alternates: staticAlternates(locale, service.slug),
  };
}

// Revenue Leak Audit in v3 (Figma "Service — Revenue Leak Audit" 41:742): de vaste subpagina-opbouw
// met de vijf lagen en de scanlijn in de hero. Banden wisselen donker/licht zoals in het ontwerp.
// De advertentie-landingspagina voor deze dienst staat los hiervan op /lp/revenue-leak-audit.
export default async function RevenueLeakAuditPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getRevenueLeakAuditPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={<RevenueLeakAuditIllustration content={page.illustration} />} />
      {page.whatYouGet && <ChecklistSplit content={page.whatYouGet} tone="light" />}
      <QualifierCells content={page.qualifier} tone="light" />
      <StepCells content={page.steps} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
