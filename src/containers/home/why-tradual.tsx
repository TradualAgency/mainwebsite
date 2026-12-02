import type { HomeWhyTradual } from "@/content";
import { Band, CellGrid, SectionHeader } from "@/components/v3/primitives";

// Band 04 · Why Tradual (Figma 15:600): kop plus drie "v2 / Feature cell".
export function WhyTradual({ whyTradual }: { whyTradual: HomeWhyTradual }) {
  return (
    <Band tone="light">
      <SectionHeader label={whyTradual.label} title={whyTradual.title} intro={whyTradual.intro} />
      <CellGrid className="md:grid-cols-3">
        {whyTradual.cells.map((cell) => (
          <div key={cell.title} className="flex flex-col gap-12 bg-[var(--hc-bg)] px-6 pt-8 pb-10 md:px-8 md:pb-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cell.icon} alt="" width={24} height={24} className="size-6" />
            <div className="flex flex-col gap-2">
              <h3 className="hc-h4 text-[var(--hc-fg)]">{cell.title}</h3>
              <p className="hc-body-s text-[var(--hc-fg-muted)]">{cell.body}</p>
            </div>
          </div>
        ))}
      </CellGrid>
    </Band>
  );
}
