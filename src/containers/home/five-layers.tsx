import type { HomeFiveLayers } from "@/content";
import { LeakBar } from "./leak-bar";
import { Band, ConceptButton, SectionHeader } from "@/components/v3/primitives";

// Band 05 · Five layers (Figma 15:601): kop, knop en een tabel met vijf lagen. Op kleine
// schermen klapt elke rij om tot een blok (naam en impact, vraag, balk).
export function FiveLayers({ fiveLayers }: { fiveLayers: HomeFiveLayers }) {
  const { columns, layers } = fiveLayers;

  return (
    <Band tone="light">
      <SectionHeader
        label={fiveLayers.label}
        title={fiveLayers.title}
        intro={fiveLayers.intro}
        action={
          <ConceptButton href={fiveLayers.cta.href} variant="secondary" tone="light" arrow>
            {fiveLayers.cta.label}
          </ConceptButton>
        }
      />
      <div role="table" aria-label={fiveLayers.title} className="border-t border-[var(--hc-border)]">
        <div
          role="row"
          className="hc-mono-label hidden items-center gap-8 border-b border-[var(--hc-border)] bg-[var(--hc-bg-100)] px-8 py-3 text-[var(--hc-fg-subtle)] lg:flex"
        >
          <span role="columnheader" className="w-8 shrink-0">{columns.index}</span>
          <span role="columnheader" className="w-[180px] shrink-0">{columns.layer}</span>
          <span role="columnheader" className="flex-1">{columns.question}</span>
          <span role="columnheader" className="w-[200px] shrink-0">{columns.leak}</span>
          <span role="columnheader" className="w-[90px] shrink-0 text-right">{columns.impact}</span>
        </div>
        {layers.map((layer, i) => (
          <div
            key={layer.index}
            role="row"
            className={`grid grid-cols-[32px_1fr_auto] items-center gap-x-4 gap-y-3 px-6 py-5 lg:flex lg:gap-8 lg:px-8 lg:py-6 ${
              i < layers.length - 1 ? "border-b border-[var(--hc-border)]" : ""
            }`}
          >
            <span role="cell" className="hc-mono w-8 shrink-0 text-[var(--hc-fg-subtle)]">{layer.index}</span>
            <span role="cell" className="hc-h4 shrink-0 text-[var(--hc-fg)] lg:w-[180px]">{layer.name}</span>
            <span role="cell" className="hc-mono shrink-0 text-right text-[var(--hc-fg)] lg:order-last lg:w-[90px]">
              {layer.impactLabel}
            </span>
            <span role="cell" className="hc-body-s col-span-2 col-start-2 text-[var(--hc-fg-muted)] lg:flex-1">
              {layer.question}
            </span>
            <span role="cell" className="col-span-2 col-start-2 shrink-0 lg:w-[200px]">
              <LeakBar level={layer.level} label={`${layer.name}: ${layer.impactLabel}`} />
            </span>
          </div>
        ))}
      </div>
    </Band>
  );
}
