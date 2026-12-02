import type { OurWorkProofContent } from "@/content/work-pages/overview";
import { fillTemplate } from "@/lib/fill-template";
import { ArrowSmallIcon } from "@/components/v3/icons";

// Bewijspaneel rechts in de hero van /our-work (Figma 77:909 in 75:818, mobiel 81:887): kop met
// titel en teller, één blok per case met een cijfer uit Sanity, en een voetregel met het anker
// naar de caselijst. Onder md vallen teller en voetregel weg en wordt alles compacter, zoals in
// het mobiele ontwerp. De rijen komen al gefilterd binnen: alleen cases met een geldig cijfer.
// Het bijschrift is het label van datzelfde resultaat in Sanity.

export type ProofPanelRow = { slug: string; eyebrow: string; value: string; caption: string };

export function ProofPanel({ content, rows }: { content: OurWorkProofContent; rows: ProofPanelRow[] }) {
  const count = fillTemplate(rows.length === 1 ? content.countLabel.one : content.countLabel.other, {
    n: rows.length,
  });

  return (
    <div className="overflow-clip rounded-[4px] border border-[var(--hc-border-strong)] bg-[var(--hc-bg-100)]">
      <div className="hc-mono-label flex items-start justify-between gap-4 px-4 py-3.5 text-[var(--hc-fg-subtle)] max-md:text-[0.6875rem]! md:px-6 md:py-4">
        <p>{content.title}</p>
        <p className="hidden md:block">{count}</p>
      </div>
      {rows.map((row) => (
        <div
          key={row.slug}
          className="flex flex-col gap-1.5 border-t border-[var(--hc-border)] px-4 py-5 md:gap-2 md:px-6 md:py-7"
        >
          <p className="hc-mono-label text-[var(--hc-gold)] max-md:text-[0.6875rem]!">{row.eyebrow}</p>
          <p className="hc-stat-l text-[var(--hc-fg)]">{row.value}</p>
          {row.caption && (
            <p className="text-sm leading-[1.45] text-[var(--hc-fg-muted)] md:text-base md:leading-[1.5]">{row.caption}</p>
          )}
        </div>
      ))}
      <div className="hc-mono-label hidden flex-wrap items-center gap-x-3 gap-y-1 border-t border-[var(--hc-border)] px-6 py-3.5 text-[var(--hc-fg-subtle)] md:flex">
        <p>{content.footnote}</p>
        <span aria-hidden>·</span>
        <a
          href={content.anchor.href}
          className="inline-flex items-center gap-1.5 hover:text-[var(--hc-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]"
        >
          {content.anchor.label}
          <ArrowSmallIcon className="size-3.5 shrink-0 rotate-90" />
        </a>
      </div>
    </div>
  );
}
