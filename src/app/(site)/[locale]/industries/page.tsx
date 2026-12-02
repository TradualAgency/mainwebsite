import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getIndustriesOverviewPage } from "@/content/industry-pages/overview";
import { PageHero } from "@/components/v3/page-hero";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { MatrixIllustration } from "@/containers/industries/overview/matrix-illustration";
import { SectorCards } from "@/containers/industries/overview/sector-cards";
import { SameRoute } from "@/containers/industries/overview/same-route";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getIndustriesOverviewPage(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: staticAlternates(locale, "/industries"),
  };
}

// Overzicht van de sectoren in v3 (Figma "Industries — desktop" 45:733, mobiel 45:1030): hero met
// de matrix-illustratie, de vier sectorkaarten, "Same route", FAQ en slot-CTA. Banden wisselen
// donker/licht zoals in het ontwerp.
export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getIndustriesOverviewPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={<MatrixIllustration content={page.illustration} />} />
      <SectorCards content={page.sectors} />
      <SameRoute content={page.route} />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
