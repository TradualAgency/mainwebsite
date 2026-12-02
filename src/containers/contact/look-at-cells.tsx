import type { ContactLookAtContent } from "@/content/company-pages/contact";
import { Band, CellGrid, SectionHeader } from "@/components/v3/primitives";

// "01 — What we look at" (Figma 105:1053, mobiel 106:1094): sectiekop plus twee cellen met een
// gouden label, een uitspraak (H3-stijl) en een mono-bron. Naast elkaar vanaf md, daaronder onder
// elkaar. TwoCellSplit past niet: die heeft een key/value-kaart en rijen, geen uitspraak met bron.
export function LookAtCells({ content, id }: { content: ContactLookAtContent; id?: string }) {
  return (
    <Band tone="light" id={id}>
      <SectionHeader label={content.label} title={content.title} />
      <CellGrid className="md:grid-cols-2">
        {content.cells.map((cell) => (
          <figure key={cell.eyebrow} className="flex flex-col gap-4 bg-[var(--hc-bg)] px-6 py-8 md:gap-6 md:p-12">
            <p className="hc-mono-label text-[var(--hc-gold)]">{cell.eyebrow}</p>
            <blockquote className="hc-h3 text-[var(--hc-fg)]">{cell.statement}</blockquote>
            <figcaption className="hc-mono text-[var(--hc-fg-subtle)]">— {cell.source}</figcaption>
          </figure>
        ))}
      </CellGrid>
    </Band>
  );
}
