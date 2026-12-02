import type { AgenticReadinessScanContent } from "@/content/service-pages/agentic-readiness";
import { Band, ConceptButton, SectionLabel } from "@/components/v3/primitives";
import { CheckList } from "@/components/v3/check-list";

// Scanband van Agentic Readiness (Figma 41:1433), alleen op deze pagina: links label, H2, tekst en
// knop, rechts "What the scan covers" in een kolom van 520px met een lijn ertussen. Onder lg
// gestapeld. Andere pagina's linken naar #scan; scroll-mt houdt de kop onder de sticky header
// (58px, vanaf lg 68px) zichtbaar.
export function AgenticReadinessScanBand({ content }: { content: AgenticReadinessScanContent }) {
  return (
    <Band
      tone="dark"
      id={content.id}
      className="scroll-mt-[58px] lg:scroll-mt-[68px]"
      innerClassName="flex flex-col lg:flex-row"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4 px-6 pt-16 pb-8 md:px-12 md:pt-24 lg:border-r lg:border-[var(--hc-border)] lg:pb-24">
        <SectionLabel>{content.label}</SectionLabel>
        <h2 className="hc-h2 text-[var(--hc-fg)]">{content.title}</h2>
        <p className="hc-body-l max-w-[640px] text-[var(--hc-fg-muted)]">{content.intro}</p>
        <div className="flex flex-col pt-4 sm:flex-row">
          <ConceptButton href={content.cta.href} arrow>
            {content.cta.label}
          </ConceptButton>
        </div>
      </div>

      <div className="flex min-w-0 flex-col px-6 pb-16 md:px-12 md:pb-24 lg:w-[520px] lg:shrink-0 lg:pt-24">
        <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{content.coversLabel}</p>
        {/* Figma 41:1448: elke regel met een lijn eronder, 16px boven en onder, icoon bovenaan. */}
        <CheckList
          items={content.items}
          className="max-w-[646px] gap-0 [&>li]:border-b [&>li]:border-[var(--hc-border)] [&>li]:py-4"
        />
      </div>
    </Band>
  );
}
