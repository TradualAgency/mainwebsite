import type { CaseFigure } from "@/lib/case-view";
import type { CaseResultsLabels } from "@/content/work-pages/case";
import { cn } from "@/lib/utils";
import { Band } from "@/components/v3/primitives";

// Resultaatband onder de hero (Figma 75:1396): kopregel met label en optioneel een regel van de
// case zelf (resultsNote, bijv. "Measured against the original baseline"; niet elke case heeft een
// nulmeting), dan maximaal drie gouden cijfers met bijschrift (79:928). Elke cel is een derde breed,
// ook bij één of twee cijfers, zodat de maat niet verspringt tussen cases. Onder md gestapeld.
export function CaseResults({
  figures,
  note,
  labels,
}: {
  figures: CaseFigure[];
  note?: string;
  labels: CaseResultsLabels;
}) {
  if (figures.length === 0) return null;
  const noteText = note?.trim();

  return (
    <Band tone="dark">
      <div className="flex flex-col gap-2 px-6 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-6 md:px-12">
        <h2 className="hc-mono-label text-[var(--hc-gold)]">{labels.label}</h2>
        {noteText && <p className="hc-mono-label text-[var(--hc-fg-subtle)] sm:text-right">{noteText}</p>}
      </div>
      <ul className="flex flex-col border-t border-[var(--hc-border)] md:flex-row">
        {figures.slice(0, 3).map((figure, index) => (
          <li
            key={index}
            className={cn(
              "flex flex-col gap-3 border-b border-[var(--hc-border)] px-6 pt-8 pb-10 last:border-b-0 md:w-1/3 md:border-r md:border-b-0 md:pt-10 md:pb-12",
              // Eerste cel 48px links, gelijk met de kop; de derde zonder rechterlijn (Figma 79:928, 79:934).
              index === 0 ? "md:pr-6 md:pl-12 lg:pr-8" : "md:px-6 lg:px-8",
              index === 2 && "md:border-r-0"
            )}
          >
            {/* hc-stat-l staat buiten @layer, dus de kleinere maat tussen md en lg heeft ! nodig. */}
            <p className="hc-stat-l text-[var(--hc-gold)] md:max-lg:text-[2.75rem]!">{figure.value}</p>
            {figure.caption && <p className="text-base leading-[1.45] text-[var(--hc-fg-muted)]">{figure.caption}</p>}
          </li>
        ))}
      </ul>
    </Band>
  );
}
