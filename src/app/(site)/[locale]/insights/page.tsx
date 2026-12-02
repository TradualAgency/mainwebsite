import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getInsightsPage } from "@/content/company-pages/insights";
import { getPosts } from "@/sanity/lib/getPosts";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { InsightsHero } from "@/containers/insights/insights-hero";
import { LatestPost } from "@/containers/insights/latest-post";
import { AllArticles } from "@/containers/insights/all-articles";
import { toPostCardView } from "@/containers/insights/post-view";

// Vangnet; een publish in Sanity ververst de pagina direct via /api/revalidate.
export const revalidate = 3600;

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getInsightsPage(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: staticAlternates(locale, "/insights"),
  };
}

// Insights-overzicht in v3 (Figma "Insights — desktop" 101:845, mobiel 102:928): hero, de nieuwste
// post uitgelicht, de overige posts plus "Request a topic", FAQ en de slot-CTA van de company pages.
// Posts komen uit Sanity (nieuwste eerst, getPosts); geen filters, zoeken of paginering.
export default async function InsightsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = await getPosts(locale);
  const [latest, ...rest] = posts;
  // Zonder posts geen "Latest"; met precies één post geen kop "All articles" (zie AllArticles).
  const page = getInsightsPage(locale, { latest: Boolean(latest), all: !latest || rest.length > 0 });

  return (
    <div className="hc-root">
      <InsightsHero content={page.hero} />
      {latest && <LatestPost content={page.latest} post={toPostCardView(latest, locale, 1200)} />}
      <AllArticles
        content={page.all}
        posts={rest.map((post) => toPostCardView(post, locale))}
        showHeader={!latest || rest.length > 0}
      />
      <FaqAccordion content={page.faq} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
