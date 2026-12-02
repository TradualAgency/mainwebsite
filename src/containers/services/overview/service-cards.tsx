import type { OverviewCard, OverviewCardsContent } from "@/content/service-pages/overview";
import { Band, CellGrid, ConceptButton, SectionHeader } from "@/components/v3/primitives";

// Band "01 — The route" (Figma 37:621): kop plus vijf dienstkaarten in een raster met 1px lijnen.
// Onder md één kolom; vanaf md twee kolommen, waarbij de laatste kaart bij een oneven aantal
// (Agentic Readiness) de volle breedte krijgt, zoals in het ontwerp (37:708). Vanaf md zijn de
// kaarten minstens 476px hoog, zoals alle kaarten in Figma: de knoppen staan dan onderaan met
// dezelfde lucht boven zich als in het ontwerp.

function ServiceCard({ card }: { card: OverviewCard }) {
  return (
    <article className="flex flex-col gap-6 bg-[var(--hc-bg)] px-6 py-8 md:min-h-[476px] md:p-12 md:odd:last:col-span-2">
      <div className="flex items-start justify-between gap-4">
        <p className="hc-mono-label shrink-0 pt-px text-[var(--hc-gold)]">{card.step}</p>
        <p className="hc-mono text-right text-[var(--hc-fg-subtle)]">{card.note}</p>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="hc-h3 text-[var(--hc-fg)]">{card.name}</h3>
        <p className="hc-body text-[var(--hc-fg-muted)]">{card.body}</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{card.forYouLabel}</p>
        <ul className="flex flex-col gap-2">
          {card.forYou.map((item) => (
            <li key={item} className="hc-body-s flex items-start gap-3">
              <span aria-hidden className="shrink-0 text-[var(--hc-gold)]">
                —
              </span>
              <span className="min-w-0 flex-1 text-[var(--hc-fg)]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* Duwt de knoppen naar de onderkant, zodat ze in een rij kaarten op één lijn staan. */}
      <div aria-hidden className="flex-1" />
      <div className="flex flex-wrap items-start gap-3">
        <ConceptButton href={card.primaryCta.href} variant="secondary" size="sm" arrow>
          {card.primaryCta.label}
        </ConceptButton>
        {card.secondaryCta && (
          <ConceptButton href={card.secondaryCta.href} size="sm" arrow>
            {card.secondaryCta.label}
          </ConceptButton>
        )}
      </div>
    </article>
  );
}

export function ServiceCards({ content, id }: { content: OverviewCardsContent; id?: string }) {
  return (
    <Band tone="light" id={id}>
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />
      <CellGrid className="md:grid-cols-2">
        {content.cards.map((card) => (
          <ServiceCard key={card.id} card={card} />
        ))}
      </CellGrid>
    </Band>
  );
}
