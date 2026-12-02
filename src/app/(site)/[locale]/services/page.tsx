import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getServicesOverviewPage } from "@/content/service-pages/overview";
import { PageHero } from "@/components/v3/page-hero";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { RouteIllustration } from "@/containers/services/overview/route-illustration";
import { ServiceCards } from "@/containers/services/overview/service-cards";
import { WhereToStart } from "@/containers/services/overview/where-to-start";
import { Positioning } from "@/containers/services/overview/positioning";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getServicesOverviewPage(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: staticAlternates(locale, "/services"),
  };
}

// Overzicht van alle diensten in v3 (Figma "Services — desktop" 37:595, mobiel 37:893): hero met
// de route-illustratie, de vijf dienstkaarten, "Where to start", positionering, FAQ en slot-CTA.
// Banden wisselen donker/licht zoals in het ontwerp.
export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getServicesOverviewPage(locale);

  return (
    <div className="hc-root">
      <PageHero content={page.hero} illustration={<RouteIllustration content={page.illustration} />} />
      <ServiceCards content={page.services} />
      <WhereToStart content={page.whereToStart} />
      <Positioning content={page.positioning} />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
