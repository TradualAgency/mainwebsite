import type { ReactNode } from "react";
import type { ApproachCard, ApproachContent } from "@/content/industry-pages/types";
import { cn } from "@/lib/utils";
import { Band, CellGrid, ConceptButton, SectionHeader } from "@/components/v3/primitives";

// "04 — Where to start" (Figma 46:930): kop met intro plus drie dienstkaarten in een raster met 1px
// lijnen. Onder lg één kolom (de kaarten zijn tekst plus knop; drie kolommen op md worden te smal
// voor de one-liners), vanaf lg drie naast elkaar, minstens 309px hoog zoals in Figma (46:938),
// met de knop onderaan zodat ze op één lijn staan. De eerste kaart heeft vanaf lg links 48px,
// gelijk met de kop (46:939).
//
// compactOnMobile (overzicht Our work, mobiel 75:1201): onder md alleen dienstnaam (18px) met de
// stap eronder in mono, zonder tekst en knop. Zelfde markup; de mobiele stijl overschrijft de
// hc-typeklassen met !, want die staan bewust buiten @layer en winnen anders van utilities.

function Card({ card, compact }: { card: ApproachCard; compact: boolean }) {
  return (
    <article
      className={cn(
        "flex flex-col gap-3 bg-[var(--hc-bg)] px-6 py-8 md:px-12 lg:min-h-[309px] lg:px-8 lg:first:pl-12",
        compact && "max-md:gap-2 max-md:py-6"
      )}
    >
      <p
        className={cn(
          "hc-mono-label text-[var(--hc-gold)]",
          compact &&
            "max-md:order-last max-md:text-[0.8125rem]! max-md:leading-[1.4]! max-md:font-normal! max-md:tracking-normal! max-md:normal-case!"
        )}
      >
        {card.step}
      </p>
      <h3
        className={cn(
          "hc-h3 text-[var(--hc-fg)]",
          compact && "max-md:text-lg! max-md:leading-[1.3]! max-md:font-medium! max-md:tracking-[-0.01em]!"
        )}
      >
        {card.name}
      </h3>
      <p className={cn("hc-body-s text-[var(--hc-fg-muted)]", compact && "max-md:hidden")}>{card.body}</p>
      {/* Duwt de knop naar de onderkant. */}
      <div aria-hidden className={cn("flex-1 pt-2", compact && "max-md:hidden")} />
      <div className={compact ? "max-md:hidden" : undefined}>
        <ConceptButton href={card.link.href} variant="secondary" size="sm" arrow>
          {card.link.label}
        </ConceptButton>
      </div>
    </article>
  );
}

export function ApproachCards({
  content,
  tone = "dark",
  id,
  label,
  compactOnMobile = false,
}: {
  content: ApproachContent;
  tone?: "dark" | "light";
  id?: string;
  /** Vervangt content.label, bijv. een ander sectienummer op mobiel (overzicht 75:804/75:1043). */
  label?: ReactNode;
  /** Onder md alleen naam en stap per kaart (Figma 75:1201); vanaf md ongewijzigd. */
  compactOnMobile?: boolean;
}) {
  return (
    <Band tone={tone} id={id}>
      <SectionHeader label={label ?? content.label} title={content.title} intro={content.intro} />
      <CellGrid className="lg:grid-cols-3">
        {content.cards.map((card) => (
          <Card key={card.link.href} card={card} compact={compactOnMobile} />
        ))}
      </CellGrid>
    </Band>
  );
}
