import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getHomeCopy } from "@/content";
import { Hero } from "@/containers/home/hero";
import { Showcase } from "@/containers/home/showcase";
import { ProofStrip } from "@/containers/home/proof-strip";
import { WhyTradual } from "@/containers/home/why-tradual";
import { FiveLayers } from "@/containers/home/five-layers";
import { Route } from "@/containers/home/route";
import { AiAgents } from "@/containers/home/ai-agents";
import { Cases } from "@/containers/home/cases";
import { SelfTest } from "@/containers/home/self-test";
import { FinalCta } from "@/containers/home/final-cta";

// Vangnet; een publish in Sanity ververst de pagina direct via /api/revalidate.
export const revalidate = 3600;

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  // Titel en beschrijving komen uit de layout; hier alleen canonical + hreflang.
  return { alternates: staticAlternates(locale, "/") };
}

// Homepage in het v3-ontwerp (Figma "Homepage v3 — Desktop 1440 (hybrid)", node 15:347).
export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const home = getHomeCopy(locale);

  return (
    <div className="hc-root">
      <Hero hero={home.hero} />
      <Showcase showcase={home.showcase} />
      <ProofStrip stats={home.proofStats} />
      <WhyTradual whyTradual={home.whyTradual} />
      <FiveLayers fiveLayers={home.fiveLayers} />
      <Route route={home.route} />
      <AiAgents aiAgents={home.aiAgents} />
      <Cases cases={home.cases} />
      <SelfTest selfTest={home.selfTest} />
      <FinalCta finalCta={home.finalCta} />
    </div>
  );
}
