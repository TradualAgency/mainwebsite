import type { AiAgentsCard, AiAgentsCardsContent } from "@/content/service-pages/ai-agents";
import { cn } from "@/lib/utils";
import { ArrowLink, Band, CellGrid, SectionHeader } from "@/components/v3/primitives";
import { ListCheckIcon } from "@/components/v3/icons";

// Kolommen per raster, letterlijk uitgeschreven (Tailwind leest alleen letterlijke klassen).
// four: de vier agents, 1 → 2 → 4 kolommen. two: doorlinken naar zusterpijler en dienst.
const columns = {
  four: "sm:grid-cols-2 lg:grid-cols-4",
  two: "md:grid-cols-2",
} as const;

// Titelmaat: in vier smalle cellen hc-h4 (zoals StepCells en "Agents on your team" op de
// homepage), in twee brede cellen hc-h3 (zoals TwoCellSplit).
const titleSize = {
  four: "hc-h4",
  two: "hc-h3",
} as const;

function Card({ card, layout }: { card: AiAgentsCard; layout: keyof typeof columns }) {
  const Icon = card.icon;

  return (
    <div className="flex flex-col gap-4 bg-[var(--hc-bg)] px-6 pt-8 pb-12 md:px-8">
      {Icon && <Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-[var(--hc-gold)]" />}
      <div className="flex flex-col gap-2">
        <h3 className={cn(titleSize[layout], "text-[var(--hc-fg)]")}>{card.title}</h3>
        <p className="hc-body-s text-[var(--hc-fg-muted)]">{card.body}</p>
      </div>
      {card.items && card.items.length > 0 && (
        <ul className="flex flex-col">
          {card.items.map((item) => (
            <li key={item} className="flex items-start gap-3 border-t border-[var(--hc-border)] py-3">
              <ListCheckIcon className="mt-px size-4 shrink-0 text-[var(--hc-gold)]" />
              <span className="hc-body-s min-w-0 flex-1 text-[var(--hc-fg)]">{item}</span>
            </li>
          ))}
        </ul>
      )}
      {card.link && (
        <div className="mt-auto pt-2">
          <ArrowLink href={card.link.href}>{card.link.label}</ArrowLink>
        </div>
      )}
    </div>
  );
}

/**
 * Kaartenraster van de AI Agents-pijler: sectiekop plus cellen met icoon (lucide, stroke 1.5,
 * goud), h3, tekst, optionele bullets en een optionele tekstlink onderaan. Gebruikt voor de vier
 * agents ("four") en voor "The other side of agents" ("two"). Er is geen gedeelde v3-variant met
 * iconen per cel; TwoCellSplit heeft een vaste key/value-kaart en rijen.
 */
export function CardCells({
  content,
  layout,
  tone = "light",
  id,
}: {
  content: AiAgentsCardsContent;
  layout: keyof typeof columns;
  tone?: "dark" | "light";
  id?: string;
}) {
  return (
    <Band tone={tone} id={id}>
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />
      <CellGrid className={columns[layout]}>
        {content.cards.map((card) => (
          <Card key={card.title} card={card} layout={layout} />
        ))}
      </CellGrid>
    </Band>
  );
}
