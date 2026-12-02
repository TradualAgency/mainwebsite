import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getServiceSummary } from "@/content";
import { getStackRebuildPage } from "@/content/service-pages/stack-rebuild";
import { PageHero } from "@/components/v3/page-hero";
import { ChecklistSplit } from "@/components/v3/checklist-split";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { StepCells } from "@/components/v3/step-cells";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { StackRebuildIllustration } from "@/containers/services/stack-rebuild/illustration";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const service = getServiceSummary(locale, "stack-rebuild");
  return {
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.oneLiner,
    alternates: staticAlternates(locale, service.slug),
  };
}

// Stack Rebuild in v3 (Figma "Service — Stack Rebuild" 41:966): de vaste subpagina-opbouw met de
// voor/na-illustratie in de hero. Banden wisselen donker/licht zoals in het ontwerp.
export default async function StackRebuildPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getStackRebuildPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={<StackRebuildIllustration content={page.illustration} />} />
      {page.whatYouGet && <ChecklistSplit content={page.whatYouGet} tone="light" />}
      <QualifierCells content={page.qualifier} tone="light" />
      <StepCells content={page.steps} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
