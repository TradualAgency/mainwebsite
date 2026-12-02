import type { CaseMetric } from "@/sanity/lib/getProjects";
import type { CaseBeforeAfterLabels } from "@/content/work-pages/case";
import { cn } from "@/lib/utils";
import { Band, SectionHeader } from "@/components/v3/primitives";

// Voor/na-module (Figma 80:884): echte <table> vanaf lg met de kolommen meting, voor, na, verschil
// en uitleg. Onder lg dezelfde markup, per rij gestapeld met CSS; de kolomkoppen worden dan sr-only
// en elke waarde krijgt zijn kop via data-label. De designernotitie onder de titel wordt niet getoond.
//
// Uitlichting zonder JS: standaard de eerste rij (bg-100 plus gouden balk, 80:903); zodra de
// muis boven de tabel hangt, verhuist hij naar de rij onder de muis. De rij zet daarvoor twee
// CSS-variabelen die de achtergrond en de balk lezen.

const MONO = "[font-family:var(--font-geist-mono),ui-monospace,monospace] font-medium uppercase";
const TH = `${MONO} py-3.5 pl-6 text-left align-middle text-[0.6875rem] leading-[1.3] tracking-[0.04em] text-[var(--hc-fg-subtle)]`;

/**
 * Kolomkop boven de waarde, alleen in de gestapelde weergave (onder lg). De gegenereerde tekst
 * krijgt een lege tekstalternatief ("/ \"\""), zodat een schermlezer hem niet bovenop de sr-only
 * kolomkop voorleest ("Voor, Voor 1,4%").
 */
const STACKED_LABEL = cn(
  'max-lg:before:mb-2 max-lg:before:block max-lg:before:content-[attr(data-label)_/_""]',
  "max-lg:before:[font-family:var(--font-geist-mono),ui-monospace,monospace] max-lg:before:text-[0.6875rem] max-lg:before:leading-[1.3] max-lg:before:font-medium max-lg:before:tracking-[0.04em] max-lg:before:text-[var(--hc-fg-subtle)] max-lg:before:uppercase"
);

const ROW = cn(
  "border-b border-[var(--hc-border)] bg-[var(--ba-bg,transparent)]",
  "[tbody:not(:hover)>&:first-child]:[--ba-bg:var(--hc-bg-100)] [tbody:not(:hover)>&:first-child]:[--ba-bar:var(--hc-gold)]",
  "hover:[--ba-bg:var(--hc-bg-100)] hover:[--ba-bar:var(--hc-gold)]",
  "max-lg:flex max-lg:flex-wrap max-lg:items-start max-lg:gap-x-6 max-lg:gap-y-4 max-lg:px-6 max-lg:py-8 md:max-lg:px-12"
);

const CELL = "py-7 pl-6 align-middle max-lg:block max-lg:p-0";

export function BeforeAfter({
  metrics,
  note,
  labels,
}: {
  metrics: CaseMetric[];
  note?: string;
  labels: CaseBeforeAfterLabels;
}) {
  if (metrics.length === 0) return null;
  const { columns } = labels;

  return (
    <Band tone="dark">
      <SectionHeader label={labels.label} title={labels.title} />
      <table className="w-full border-collapse max-lg:block lg:table-fixed">
        <caption className="sr-only">{labels.title}</caption>
        {/* Kolombreedtes op 1184px uit Figma (300/130/200/120 + 24px tussenruimte); tussen lg en xl smaller. */}
        <thead className="max-lg:sr-only">
          <tr className="border-y border-[var(--hc-border)]">
            <th scope="col" className={cn(TH, "pl-12 lg:w-[268px] xl:w-[348px]")}>
              {columns.metric}
            </th>
            <th scope="col" className={cn(TH, "lg:w-[134px] xl:w-[154px]")}>
              {columns.before}
            </th>
            <th scope="col" className={cn(TH, "lg:w-[184px] xl:w-[224px]")}>
              {columns.after}
            </th>
            <th scope="col" className={cn(TH, "lg:w-[134px] xl:w-[144px]")}>
              {columns.change}
            </th>
            <th scope="col" className={cn(TH, "pr-12")}>
              {columns.meaning}
            </th>
          </tr>
        </thead>
        <tbody className="max-lg:block max-lg:border-t max-lg:border-[var(--hc-border)]">
          {metrics.map((metric, index) => (
            <tr key={metric._key} className={ROW}>
              <th scope="row" className={cn(CELL, "pl-12 text-left font-medium max-lg:w-full")}>
                <span className="flex items-center gap-4">
                  {/* Gouden balk (80:905): altijd 3px ruimte, alleen zichtbaar op de uitgelichte rij. */}
                  <span aria-hidden className="h-7 w-[3px] shrink-0 bg-[var(--ba-bar,transparent)]" />
                  <span aria-hidden className="hc-mono-label shrink-0 text-[var(--hc-gold)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 text-lg leading-[1.3] tracking-[-0.01em] text-[var(--hc-fg)]">
                    {metric.label}
                  </span>
                </span>
              </th>
              <td data-label={columns.before} className={cn(CELL, STACKED_LABEL, "max-lg:empty:hidden")}>
                {metric.before && (
                  <span className="text-xl leading-[1.3] text-[var(--hc-fg-subtle)] line-through">{metric.before}</span>
                )}
              </td>
              <td data-label={columns.after} className={cn(CELL, STACKED_LABEL)}>
                <span className="block text-[2rem] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-[var(--hc-fg)] lg:text-[2.25rem] xl:text-[2.75rem]">
                  {metric.after}
                </span>
              </td>
              <td data-label={columns.change} className={cn(CELL, STACKED_LABEL, "max-lg:empty:hidden")}>
                {metric.change && (
                  <span className="inline-flex rounded-full border border-[var(--hc-gold)] bg-[color-mix(in_srgb,var(--hc-gold)_8%,var(--hc-bg-100))] px-2.5 py-[5px] [font-family:var(--font-geist-mono),ui-monospace,monospace] text-xs leading-[1.3] font-medium tracking-[0.02em] whitespace-nowrap text-[var(--hc-gold)]">
                    {metric.change}
                  </span>
                )}
              </td>
              <td className={cn(CELL, "pr-12 max-lg:w-full max-lg:empty:hidden")}>
                {metric.description && (
                  <p className="text-sm leading-[1.5] text-[var(--hc-fg-muted)]">{metric.description}</p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {note?.trim() ? (
        <p className="max-w-[760px] px-6 pt-6 pb-16 text-[0.8125rem] leading-[1.5] text-[var(--hc-fg-subtle)] md:px-12">
          {note.trim()}
        </p>
      ) : (
        <div aria-hidden className="pb-16" />
      )}
    </Band>
  );
}
