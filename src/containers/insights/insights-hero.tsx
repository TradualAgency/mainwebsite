import type { InsightsHeroContent } from "@/content/company-pages/insights";
import { Band, SectionLabel } from "@/components/v3/primitives";

// Hero van /insights (Figma 101:859, mobiel 102:935): label, de enige <h1> (visueel hc-h2) en lede,
// zonder knoppen en zonder illustratie. Zelfde maten als PageHero zonder zijkolom; PageHero zelf
// vraagt een primaire knop, die dit ontwerp niet heeft.
export function InsightsHero({ content }: { content: InsightsHeroContent }) {
  return (
    <Band tone="dark" innerClassName="overflow-clip px-6 py-16 md:px-12 md:py-24">
      <div className="flex max-w-[760px] flex-col gap-6">
        <SectionLabel>{content.label}</SectionLabel>
        <h1 className="hc-h2 text-[var(--hc-fg)]">{content.title}</h1>
        <p className="hc-body-l max-w-[640px] text-[var(--hc-fg-muted)]">{content.lede}</p>
      </div>
    </Band>
  );
}
