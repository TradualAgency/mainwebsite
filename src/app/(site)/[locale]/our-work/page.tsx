import type { Metadata } from "next";
import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getOurWorkPage } from "@/content/work-pages/overview";
import { getProjects } from "@/sanity/lib/getProjects";
import { toCaseCard, toFeaturedCase, validResults } from "@/lib/case-view";
import { PageHero } from "@/components/v3/page-hero";
import { QuoteBand } from "@/components/v3/quote-band";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { ApproachCards } from "@/containers/industries/approach-cards";
import { ProofPanel, type ProofPanelRow } from "@/containers/our-work/proof-panel";
import { FeaturedCase } from "@/containers/our-work/featured-case";
import { MoreWork } from "@/containers/our-work/more-work";

// Vangnet; een publish in Sanity ververst de pagina direct via /api/revalidate.
export const revalidate = 3600;

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getOurWorkPage(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: staticAlternates(locale, "/our-work"),
  };
}

// Sectielabel per breakpoint: op mobiel zijn uitgelichte case en "More work" één lijst, dus
// schuiven de nummers op (Figma 75:1043 tegenover 75:804).
function responsiveLabel(mobile: string, desktop: string): ReactNode {
  return (
    <>
      <span className="md:hidden">{mobile}</span>
      <span className="hidden md:inline">{desktop}</span>
    </>
  );
}

// Anker van de caselijst (CASES_ANCHOR), met ruimte voor de plakkende header.
const CASES_ID = "cases";
const CASES_SCROLL = "scroll-mt-[58px] lg:scroll-mt-[68px]";

// Caseoverzicht in v3 (Figma "Our work — desktop" 75:804, mobiel 75:1043): hero met bewijspaneel,
// uitgelichte case, overige cases met "Your store next", route, quote, FAQ en slot-CTA. Cases,
// cijfers en de quote komen uit Sanity; een case zonder geldig cijfer toont gewoon geen cijfer.
export default async function OurWorkPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getOurWorkPage(locale);
  const projects = await getProjects(locale);

  // Bewijspaneel (75:818): alleen rijen waarvan de case bestaat en een geldig cijfer heeft. Cijfer
  // en bijschrift komen samen uit hetzelfde resultaat in Sanity, zodat een andere volgorde in
  // Studio nooit een cijfer bij het verkeerde bijschrift zet.
  const proofRows: ProofPanelRow[] = page.proof.rows.flatMap((row) => {
    const project = projects.find((p) => p.slug.current === row.slug);
    const figure = project ? validResults(project, locale)[0] : undefined;
    return figure ? [{ slug: row.slug, eyebrow: row.eyebrow, caption: figure.caption, value: figure.value }] : [];
  });

  // Uitgelichte case (75:867): de vaste slug, anders de eerste case.
  const featuredProject = projects.find((p) => p.slug.current === page.featured.slug) ?? projects[0];
  const featured = featuredProject ? toFeaturedCase(featuredProject, locale) : undefined;
  const otherCases = projects.filter((p) => p !== featuredProject).map((p) => toCaseCard(p, locale));

  return (
    <div className="hc-root">
      <PageHero
        content={page.hero}
        aside={proofRows.length > 0 ? <ProofPanel content={page.proof} rows={proofRows} /> : undefined}
      />
      {featured && (
        <FeaturedCase
          id={CASES_ID}
          className={CASES_SCROLL}
          label={responsiveLabel(page.featured.mobileLabel, page.featured.label)}
          title={page.featured.title}
          linkLabel={page.featured.linkLabel}
          view={featured}
        />
      )}
      <MoreWork
        id={featured ? undefined : CASES_ID}
        className={featured ? undefined : CASES_SCROLL}
        label={page.more.label}
        content={page.more}
        cases={otherCases}
        mergedOnMobile={Boolean(featured)}
      />
      <ApproachCards
        content={page.route}
        label={responsiveLabel(page.route.mobileLabel, page.route.label)}
        compactOnMobile
      />
      {featured?.quote && (
        <QuoteBand label={page.quote.label} text={featured.quote.text} attribution={featured.quote.attribution} />
      )}
      <FaqAccordion content={page.faq} label={responsiveLabel(page.faq.mobileLabel, page.faq.label)} tone="light" />
      <CtaBand content={page.cta} />
    </div>
  );
}
