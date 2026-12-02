import type { CaseCardView } from "@/lib/case-view";
import type { CaseOtherCasesLabels } from "@/content/work-pages/case";
import { Band, CellGrid, SectionHeader } from "@/components/v3/primitives";
import { CaseCard, CaseCardShell } from "@/components/v3/case-card";

// "Other cases" (Figma 75:1458): twee andere cases (79:989, 79:998) en de tekstkaart "All work"
// terug naar het overzicht (79:1005). Met minder dan twee cases vult "All work" de rest van de rij.
// Tussen md en lg twee kolommen: de buitenste cellen krijgen 48px aan de buitenkant, gelijk met de
// sectiekop (vanaf lg regelt CaseCardShell dat met first/last).
const ALL_WORK_SPAN: Record<number, string> = {
  0: "md:col-span-2 md:px-12 lg:col-span-3",
  1: "md:pr-12 lg:col-span-2",
  2: "md:col-span-2 md:px-12 lg:col-span-1 lg:px-8",
};
const CARD_EDGE = ["md:pl-12", "md:pr-12 lg:pr-8"];

export function OtherCases({ cases, labels }: { cases: CaseCardView[]; labels: CaseOtherCasesLabels }) {
  const shown = cases.slice(0, 2);

  return (
    <Band tone="light">
      <SectionHeader label={labels.label} title={labels.title} />
      <CellGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((card, index) => (
          <CaseCard
            className={CARD_EDGE[index]}
            key={card.href}
            href={card.href}
            image={card.image}
            eyebrow={card.eyebrow}
            title={card.title}
            figure={card.figure}
            tags={card.tags}
            linkLabel={labels.linkLabel}
            imageClassName="md:h-[240px]"
          />
        ))}
        <CaseCardShell
          href={labels.allWork.link.href}
          linkLabel={labels.allWork.link.label}
          direction="back"
          raised
          className={ALL_WORK_SPAN[shown.length]}
        >
          <div className="flex flex-col gap-4 pt-2">
            <p className="hc-mono-label text-[var(--hc-gold)]">{labels.allWork.eyebrow}</p>
            <h3 className="text-xl leading-[1.25] font-medium tracking-[-0.02em] text-[var(--hc-fg)] md:text-[1.375rem]">
              {labels.allWork.title}
            </h3>
          </div>
        </CaseCardShell>
      </CellGrid>
    </Band>
  );
}
