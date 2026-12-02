import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { findIndustry } from "@/content";
import { INDUSTRY_ORDER } from "@/content/shared/industries";
import { getIndustryPage } from "@/content/industry-pages/detail";
import { PageHero } from "@/components/v3/page-hero";
import { QualifierCells } from "@/components/v3/qualifier-cells";
import { ChecklistSplit } from "@/components/v3/checklist-split";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { SignalCells } from "@/containers/industries/signal-cells";
import { StatementBand } from "@/containers/industries/statement-band";
import { ApproachCards } from "@/containers/industries/approach-cards";
import { industryIllustration } from "@/containers/industries/illustrations";

// Eén route in plaats van vier mappen zoals bij /services: de sectorpagina's zijn structureel
// identiek (Figma "Industries": 46:806, 46:1039, 46:1272, 46:1505; alleen copy en de hero-
// illustratie verschillen), dus vier keer dezelfde compositie kopiëren levert alleen drift op.
// De copy per sector staat in src/content/{en,nl}/industry-pages/<slug>.ts, de illustratie in
// src/containers/industries/<slug>/illustration.tsx.
type Params = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return INDUSTRY_ORDER.map((id) => ({ slug: id }));
}

// Alleen de vier bekende sectoren; al het andere is een 404 en niet een lege pagina.
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const industry = findIndustry(locale, slug);
  if (!industry) return {};
  return {
    title: industry.seoTitle ?? industry.name,
    description: industry.seoDescription ?? industry.oneLiner,
    alternates: staticAlternates(locale, industry.slug),
  };
}

// Banden wisselen licht/donker zoals in het ontwerp: hero (donker), signalen, "Is this you?"
// (licht), statement (donker), "What we fix" (licht), aanpak (donker), FAQ (licht), slot-CTA.
export default async function IndustryPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = getIndustryPage(locale, slug);
  if (!page) notFound();

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={industryIllustration(page.illustration)} />
      <SignalCells content={page.signals} tone="light" />
      <QualifierCells content={page.qualifier} tone="light" />
      <StatementBand content={page.statement} tone="dark" />
      <ChecklistSplit content={page.whatWeFix} tone="light" />
      <ApproachCards content={page.approach} tone="dark" />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
