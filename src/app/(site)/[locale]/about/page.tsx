import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getAboutPage } from "@/content/company-pages/about";
import { PageHero } from "@/components/v3/page-hero";
import { CheckList } from "@/components/v3/check-list";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { HowWeWorkCard } from "@/containers/about/how-we-work-card";
import { MissionBand } from "@/containers/about/mission-band";
import { ImageSplit } from "@/containers/about/image-split";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getAboutPage(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: staticAlternates(locale, "/about"),
  };
}

// Over-ons-pagina in v3 (Figma "About — desktop" 98:776, mobiel 99:810): hero met de kaart
// "Tradual — how we work", missie, "Where it started", "The team", FAQ en de slot-CTA die About,
// Insights en de artikelpagina delen. Geen teamleden of portretten: die staan niet in het ontwerp.
export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getAboutPage(locale);

  return (
    <div className="hc-root">
      {/* Hero (98:790 / 99:817) */}
      <PageHero content={page.hero} aside={<HowWeWorkCard content={page.howWeWork} />} />

      {/* 01 — Our mission (98:870 / 99:1122) */}
      <MissionBand content={page.mission} />

      {/* 02 — Where it started (98:828 / 99:1146) */}
      <ImageSplit tone="light" label={page.origin.label} title={page.origin.title} image={page.origin.image}>
        <div className="flex flex-col gap-4 md:gap-6">
          <p className="hc-body-l text-[var(--hc-fg)]">{page.origin.lead}</p>
          <p className="text-sm leading-normal text-[var(--hc-fg-muted)] md:text-base md:leading-[1.55] md:tracking-[-0.005em]">
            {page.origin.body}
          </p>
        </div>
      </ImageSplit>

      {/* 03 — The team (98:1040 / 99:1174). Op mobiel staat er een lijn boven het eerste vinkje. */}
      <ImageSplit
        tone="dark"
        label={page.team.label}
        title={page.team.title}
        paragraphs={page.team.paragraphs}
        image={page.team.image}
      >
        <CheckList items={page.team.points} divided className="max-lg:border-t max-lg:border-[var(--hc-border)]" />
      </ImageSplit>

      {/* 04 — FAQ (98:930 / 99:1035) */}
      <FaqAccordion content={page.faq} tone="light" />

      {/* Slot-CTA (98:960 / 99:1057) */}
      <CtaBand content={page.cta} />
    </div>
  );
}
