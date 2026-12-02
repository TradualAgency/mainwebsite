import type { HowWeWorkContent } from "@/content/company-pages/about";
import { SectionLabel } from "@/components/v3/primitives";
import { ArrowSmallIcon } from "@/components/v3/icons";
import { cn } from "@/lib/utils";

// Key/value-kaart rechts in de hero van /about (Figma 98:1012, mobiel 99:1104): kop met gouden
// blokje, mono-rijen (sleutel links, waarde rechts) en een gouden voetregel met de drie stappen.
// Onder md compacter en zonder de rij die hideOnMobile heeft ("Company"), zoals in het mobiele
// ontwerp. Past een waarde niet naast de sleutel, dan loopt hij rechts uitgelijnd door op een
// tweede regel. De pijlen zijn een klein icoon: het →-teken van Geist Mono is een lange pijl.
export function HowWeWorkCard({ content }: { content: HowWeWorkContent }) {
  return (
    <div className="overflow-clip rounded-xl border border-[var(--hc-border)] bg-[var(--hc-bg-100)]">
      <div className="border-b border-[var(--hc-border)] p-4 md:px-6 md:py-5">
        <SectionLabel>{content.title}</SectionLabel>
      </div>
      <dl className="hc-mono">
        {content.rows.map((row) => (
          <div
            key={row.id}
            className={cn(
              "flex justify-between gap-4 border-b border-[var(--hc-border)] px-4 py-3 md:px-6 md:py-4",
              row.hideOnMobile && "max-md:hidden"
            )}
          >
            <dt className="shrink-0 text-[var(--hc-fg-subtle)]">{row.key}</dt>
            <dd className="min-w-0 text-right text-[var(--hc-fg)]">{row.value}</dd>
          </div>
        ))}
      </dl>
      <ol className="hc-mono flex flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 text-[var(--hc-gold)] md:gap-x-3 md:px-6 md:py-4">
        {content.flow.map((step, index) => (
          <li key={step} className="flex items-center gap-2 md:gap-3">
            {index > 0 && <ArrowSmallIcon className="size-3 shrink-0" />}
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
