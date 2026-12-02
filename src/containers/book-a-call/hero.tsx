import type { BookACallHero } from "@/content/company-pages/book-a-call";
import { Band, SectionLabel } from "@/components/v3/primitives";

// Hero van /book-a-call (Figma 108:1123, mobiel 109:1188): label, de enige <h1> (visueel hc-h2) en
// lede, zonder knoppen en zonder illustratie. Niet via PageHero: die vraagt altijd een primaire knop.
// Tekstkolom 760px, lede 680px, zoals in Figma.
export function BookACallHero({ content }: { content: BookACallHero }) {
  return (
    <Band tone="dark" innerClassName="px-6 py-16 md:px-12 md:py-24">
      <div className="flex max-w-[760px] flex-col gap-6">
        <SectionLabel>{content.label}</SectionLabel>
        <h1 className="hc-h2 text-[var(--hc-fg)]">{content.title}</h1>
        <p className="hc-body-l max-w-[680px] text-[var(--hc-fg-muted)]">{content.lede}</p>
      </div>
    </Band>
  );
}
