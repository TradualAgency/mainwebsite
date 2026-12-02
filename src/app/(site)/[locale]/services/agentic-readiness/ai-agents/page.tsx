import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getPillarById } from "@/content";
import { getAiAgentsPage } from "@/content/service-pages/ai-agents";
import { PageHero } from "@/components/v3/page-hero";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { StepCells } from "@/components/v3/step-cells";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { CardCells } from "@/containers/services/ai-agents/card-cells";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const pillar = getPillarById(locale, "ai-agents");
  return {
    title: pillar.seoTitle,
    description: pillar.seoDescription,
    alternates: staticAlternates(locale, pillar.slug),
  };
}

// Pijler 2 van Agentic Readiness (AI-agents die werk van het team overnemen) in v3. Geen eigen
// Figma-frame: de subpagina-opbouw van de servicepagina's, met de vier agents als kaartenraster.
// Banden wisselen zoals in het ontwerp: donkere hero, lichte inhoud, donkere werkwijze, lichte
// FAQ en doorlinks, donkere slot-CTA. Alle copy: src/content/service-pages/ai-agents.ts.
export default async function AiAgentsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getAiAgentsPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} />
      {page.agents && <CardCells content={page.agents} layout="four" tone="light" />}
      <QualifierCells content={page.qualifier} tone="light" />
      <StepCells content={page.steps} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <CardCells content={page.related} layout="two" tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
