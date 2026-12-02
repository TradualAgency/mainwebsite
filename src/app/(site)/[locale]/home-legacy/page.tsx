import HeroSection from "@/containers/home-page/hero-section";
import ProblemSection from "@/containers/home-page/problem-section";
import LeakLayersSection from "@/containers/home-page/leak-layers-section";
import PositioningSection from "@/containers/home-page/positioning-section";
import FunnelSection from "@/containers/home-page/funnel-section";
import ProofSection from "@/containers/home-page/review-section";
import SelfTestSection from "@/containers/home-page/self-test-section";
import FinalCTA from "@/containers/home-page/final-cta-section";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

// De vorige homepage, bewaard als concept. Niet indexeren en niet in de sitemap; niet in
// robots.ts blokkeren, anders ziet een crawler de noindex niet.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Homepage (legacy)",
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ locale: Locale }> };

export default async function HomeLegacy({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <ProblemSection />
      <LeakLayersSection />
      <PositioningSection />
      <FunnelSection />
      <ProofSection />
      <SelfTestSection />
      <FinalCTA />
    </>
  );
}
