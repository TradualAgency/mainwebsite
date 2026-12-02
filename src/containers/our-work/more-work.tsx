import type { ReactNode } from "react";
import type { OurWorkMoreContent, OurWorkNextCard } from "@/content/work-pages/overview";
import type { CaseCardView } from "@/lib/case-view";
import { cn } from "@/lib/utils";
import { Band, CellGrid, SectionHeader } from "@/components/v3/primitives";
import { CaseCard, CaseCardShell } from "@/components/v3/case-card";

// "More work" op /our-work (Figma 75:893, mobiel 81:915–81:929): sectiekop, dan een driekoloms
// raster met de overige cases en als laatste de kaart "Your store next".
//
// - Het aantal cases wisselt. De kaart "Your store next" vult de rest van zijn rij (1, 2 of 3
//   kolommen), zodat het raster nooit op een lege cel eindigt. Over 2 of 3 kolommen staat de
//   lagenlijst naast de tekst in plaats van eronder.
// - Onder md is de sectiekop verborgen: daar hoort dit raster bij de lijst onder de uitgelichte
//   case (één kop "01 — Cases", Figma 75:1116). De lagenlijst valt daar ook weg.
// - Onder lg één kolom, zoals de andere v3-kaartrasters.

const NEXT_SPAN: Record<number, string> = {
  1: "",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

function NextCard({ content, span, startsRow }: { content: OurWorkNextCard; span: number; startsRow: boolean }) {
  const wide = span > 1;

  return (
    <CaseCardShell
      href={content.link.href}
      linkLabel={content.link.label}
      raised
      className={cn("gap-3 pt-7 md:gap-4 md:px-12 md:pt-10 lg:px-8", NEXT_SPAN[span], startsRow && "lg:pl-12")}
    >
      <div className={cn("flex flex-col gap-3 md:gap-4", wide && "lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-12")}>
        <div className="flex max-w-[560px] flex-col gap-3 md:gap-4">
          <p className="hc-mono-label text-[var(--hc-gold)] max-md:text-[0.6875rem]!">{content.eyebrow}</p>
          <h3 className="text-xl leading-[1.25] font-medium tracking-[-0.02em] text-[var(--hc-fg)] md:text-[1.375rem]">
            {content.title}
          </h3>
          <p className="text-sm leading-[1.5] text-[var(--hc-fg-muted)] md:text-[0.9375rem]">{content.body}</p>
        </div>

        {/* Vijf lagen met een leeg bedrag (Figma 77:972); alleen vanaf md. */}
        <ol className="hidden border-t border-[var(--hc-border)] [font-family:var(--font-geist-mono),ui-monospace,monospace] text-xs leading-[1.3] md:block">
          {content.layers.map((layer) => (
            <li
              key={layer.number}
              className="flex items-start justify-between gap-4 border-b border-[var(--hc-border)] py-[9px]"
            >
              <span className="whitespace-pre text-[var(--hc-fg-muted)]">{`${layer.number}  ${layer.name}`}</span>
              <span className="shrink-0 text-[var(--hc-fg-subtle)]">{content.amountPlaceholder}</span>
            </li>
          ))}
        </ol>
      </div>
    </CaseCardShell>
  );
}

export function MoreWork({
  id,
  className,
  label,
  content,
  cases,
  mergedOnMobile = true,
}: {
  id?: string;
  className?: string;
  label: ReactNode;
  content: OurWorkMoreContent;
  cases: CaseCardView[];
  /** Onder md zonder eigen kop, als vervolg op de uitgelichte case. Zet uit als die ontbreekt. */
  mergedOnMobile?: boolean;
}) {
  const remainder = cases.length % 3;
  const span = 3 - remainder;

  return (
    <Band tone="light" id={id} className={className}>
      <div className={mergedOnMobile ? "hidden md:block" : undefined}>
        <SectionHeader label={label} title={content.title} />
      </div>
      <CellGrid className="lg:grid-cols-3">
        {cases.map((item, index) => (
          <CaseCard
            key={item.href}
            href={item.href}
            image={item.image}
            eyebrow={item.eyebrow}
            title={item.title}
            figure={item.figure}
            tags={item.tags}
            linkLabel={content.linkLabel}
            // Onder lg één kolom: 48px links en rechts vanaf md, gelijk met de sectiekop. Vanaf lg staan
            // ook bij een tweede rij de buitenste cellen gelijk met de kop.
            className={cn("md:px-12 lg:px-8", index % 3 === 0 && "lg:pl-12", index % 3 === 2 && "lg:pr-12")}
          />
        ))}
        <NextCard content={content.next} span={span} startsRow={remainder === 0} />
      </CellGrid>
    </Band>
  );
}
