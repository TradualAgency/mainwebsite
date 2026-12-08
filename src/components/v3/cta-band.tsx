import type { CtaContent } from "@/content/service-pages/types";
import { Band, ConceptButton, Glow, GridLines } from "./primitives";

// Slot-CTA (Figma 41:1121): gloed, hulplijnen, grote gecentreerde kop, intro en één of twee
// knoppen. Zelfde opbouw als src/containers/home/final-cta.tsx, maar met optionele intro en
// tweede knop. Altijd donker (de gloed is op donker ontworpen). Knoppen onder sm volle breedte.
export function CtaBand({ content, id }: { content: CtaContent; id?: string }) {
  return (
    <Band
      tone="dark"
      id={id}
      innerClassName="flex flex-col items-center gap-8 overflow-clip px-6 py-20 text-center md:px-16 md:py-32"
    >
      <Glow top={336} height={560} />
      <GridLines />
      <h2 className="hc-display relative max-w-[860px] text-[var(--hc-fg)]">{content.title}</h2>
      {content.intro && <p className="hc-body-l relative max-w-[560px] text-[var(--hc-fg-muted)]">{content.intro}</p>}
      <div className="relative flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
        <ConceptButton href={content.primaryCta.href} arrow>
          {content.primaryCta.label}
        </ConceptButton>
        {content.secondaryCta && (
          <ConceptButton href={content.secondaryCta.href} variant="secondary">
            {content.secondaryCta.label}
          </ConceptButton>
        )}
      </div>
    </Band>
  );
}
