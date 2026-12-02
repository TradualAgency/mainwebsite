import type { OverviewSectorCard, OverviewSectorsContent } from "@/content/industry-pages/overview";
import { Band, CellGrid, ConceptButton, SectionHeader } from "@/components/v3/primitives";

// Band "01 — Four sectors" (Figma 45:765, mobiel 45:1055): kop plus vier sectorkaarten in een raster
// met 1px lijnen, 2×2 vanaf md en één kolom daaronder. Elke kaart: icoon in een vakje, naam,
// one-liner, "Signals we see" met twee signalen en een knop naar de sectorpagina. Vanaf md zijn de
// kaarten minstens 476px hoog, zoals in Figma (45:774); de knop staat onderaan, zodat de knoppen in
// een rij op één lijn staan. Zelfde opbouw als de dienstkaarten op /services (service-cards.tsx).

function SectorCard({ card, signalsLabel }: { card: OverviewSectorCard; signalsLabel: string }) {
  const Icon = card.icon;
  return (
    <article className="flex flex-col gap-6 bg-[var(--hc-bg)] px-6 py-8 md:min-h-[476px] md:p-12">
      <span className="flex size-12 items-center justify-center rounded-xl border border-[var(--hc-border-strong)] bg-[var(--hc-bg-100)]">
        <Icon aria-hidden className="size-6 text-[var(--hc-gold)]" strokeWidth={1.5} />
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="hc-h3 text-[var(--hc-fg)]">{card.name}</h3>
        <p className="hc-body text-[var(--hc-fg-muted)]">{card.oneLiner}</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{signalsLabel}</p>
        <ul className="flex flex-col gap-2">
          {card.signals.map((signal) => (
            <li key={signal} className="hc-body-s flex items-start gap-3">
              <span aria-hidden className="shrink-0 text-[var(--hc-gold)]">
                —
              </span>
              <span className="min-w-0 flex-1 text-[var(--hc-fg)]">{signal}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* Duwt de knop naar de onderkant, zodat de knoppen in een rij kaarten op één lijn staan. */}
      <div aria-hidden className="flex-1" />
      <div className="flex items-start">
        <ConceptButton href={card.cta.href} variant="secondary" size="sm" arrow>
          {card.cta.label}
        </ConceptButton>
      </div>
    </article>
  );
}

export function SectorCards({ content }: { content: OverviewSectorsContent }) {
  return (
    <Band tone="light">
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />
      <CellGrid className="md:grid-cols-2">
        {content.cards.map((card) => (
          <SectorCard key={card.id} card={card} signalsLabel={content.signalsLabel} />
        ))}
      </CellGrid>
    </Band>
  );
}
