import type { StepsContent } from "@/content/service-pages/types";
import { cn } from "@/lib/utils";
import { Band, ConceptButton, SectionHeader } from "./primitives";

// Kolommen per aantal stappen, letterlijk uitgeschreven (Tailwind leest alleen letterlijke
// klassen). 4 → 2 → 1 rij, 5 → 3+2 → 1 rij, 6 → 3+3 → 1 rij. Andere aantallen vallen terug
// op het dichtstbijzijnde patroon.
const columns: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  6: "sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6",
};

// Zes smalle cellen hebben in Figma 24px zijpadding (41:1070), vier of vijf 32px (41:862).
const cellPadding: Record<number, string> = {
  6: "px-6",
};

/**
 * "How it works" (Figma 41:1062, 4 stappen 41:854, 5 stappen 41:1248) met de optionele
 * "After this"-balk (41:1094).
 *
 * De lijnen tussen de cellen zijn een box-shadow rechts en onder elke cel (de buitenste vallen
 * weg door overflow-hidden), niet de gap-px-truc van CellGrid: bij een onvolle laatste rij
 * (5 stappen op 2 of 3 kolommen) blijft het lege vak dan in de bandkleur in plaats van een
 * grijs blok. De cellen hebben daarom ook geen eigen achtergrond: die zou de schaduw van de
 * vorige cel overschilderen.
 */
export function StepCells({
  content,
  tone = "dark",
  id,
}: {
  content: StepsContent;
  tone?: "dark" | "light";
  id?: string;
}) {
  const count = content.steps.length;
  const cols = columns[Math.min(count, 6)] ?? columns[4];
  const padding = cellPadding[count] ?? "px-6 md:px-8";

  return (
    <Band tone={tone} id={id}>
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />
      <ol className={cn("grid overflow-hidden border-t border-[var(--hc-border)]", cols)}>
        {content.steps.map((step, index) => (
          <li
            key={step.title}
            className={cn(
              "flex flex-col gap-3 pt-8 pb-12 shadow-[1px_0_0_0_var(--hc-border),0_1px_0_0_var(--hc-border)]",
              padding
            )}
          >
            <p className="hc-mono-label text-[var(--hc-gold)]">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="hc-h4 text-[var(--hc-fg)]">{step.title}</h3>
            <p className="hc-body-s text-[var(--hc-fg-muted)]">{step.body}</p>
          </li>
        ))}
      </ol>
      {content.after && (
        <div className="flex flex-col items-start gap-4 border-t border-[var(--hc-border)] px-6 py-8 md:flex-row md:items-center md:gap-8 md:px-12">
          <p className="hc-mono-label shrink-0 whitespace-nowrap text-[var(--hc-gold)]">{content.after.label}</p>
          <p className="hc-body min-w-0 flex-1 text-[var(--hc-fg)]">{content.after.text}</p>
          <ConceptButton
            href={content.after.cta.href}
            variant="secondary"
            tone={tone}
            size="sm"
            arrow
            className="shrink-0"
          >
            {content.after.cta.label}
          </ConceptButton>
        </div>
      )}
    </Band>
  );
}
