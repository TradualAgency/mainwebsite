import type { HomeFinalCta } from "@/content";
import { Band, ConceptButton, Glow, GridLines } from "@/components/v3/primitives";

// Band 09 · Final CTA (Figma 15:605).
export function FinalCta({ finalCta }: { finalCta: HomeFinalCta }) {
  return (
    <Band
      tone="dark"
      innerClassName="flex flex-col items-center gap-8 overflow-clip px-6 py-20 text-center md:px-16 md:py-32"
    >
      <Glow top={336} height={560} />
      <GridLines />
      <h2 className="hc-display relative max-w-[860px] text-[var(--hc-fg)]">{finalCta.title}</h2>
      <p className="hc-body-l relative max-w-[560px] text-[var(--hc-fg-muted)]">{finalCta.intro}</p>
      <div className="relative flex flex-col items-center gap-3 sm:flex-row">
        <ConceptButton href={finalCta.primaryCta.href} arrow>
          {finalCta.primaryCta.label}
        </ConceptButton>
        <ConceptButton href={finalCta.secondaryCta.href} variant="secondary">
          {finalCta.secondaryCta.label}
        </ConceptButton>
      </div>
    </Band>
  );
}
