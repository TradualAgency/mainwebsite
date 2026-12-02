import type { ReactNode } from "react";
import type { FeaturedCaseView } from "@/lib/case-view";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Band, SectionHeader } from "@/components/v3/primitives";
import { ArrowSmallIcon } from "@/components/v3/icons";

// Uitgelichte case op /our-work (Figma 75:867, mobiel 81:899): sectiekop, dan beeld (±54% van de
// kolom, 420px hoog) naast eyebrow, titel, samenvatting, cijferstrook, chips en "Read the case".
// Onder lg gestapeld; onder md als kaart zoals de cases eronder (beeld 240px, geen chips).
//
// Op mobiel lopen deze band en "More work" door als één lijst: de onderrand van deze band valt
// daar weg, de bovenrand van het caseraster eronder neemt hem over.
//
// Net als CaseCard is de hele rij één klikvlak via een stretched link (de linkregel onderaan).

// Een cijfer als "2.6s → 0.8s" mag alleen ná de pijl afbreken: vóór de pijl een harde spatie.
function breakAfterArrow(value: string): string {
  return value.replace(/\s*→\s*/g, "\u00a0→ ");
}

export function FeaturedCase({
  id,
  className,
  label,
  title,
  linkLabel,
  view,
}: {
  id?: string;
  className?: string;
  label: ReactNode;
  title: string;
  linkLabel: string;
  view: FeaturedCaseView;
}) {
  return (
    <Band tone="light" id={id} className={className} innerClassName="max-md:border-b-0">
      <SectionHeader label={label} title={title} />
      <article className="group relative flex flex-col border-t border-[var(--hc-border)] lg:flex-row">
        <div className="px-6 pt-6 md:px-12 md:pt-10 lg:w-[54%] lg:shrink-0 lg:border-r lg:border-[var(--hc-border)] lg:pr-10 lg:pb-12">
          <div className="h-[240px] w-full overflow-hidden rounded-[6px] bg-[var(--hc-bg-100)] md:h-[420px]">
            {view.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={view.image.src}
                alt={view.image.alt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            )}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 px-6 pt-3 pb-8 md:gap-5 md:px-12 md:pt-8 md:pb-12 lg:flex-1 lg:pt-10 lg:pl-10">
          {view.eyebrow && (
            <p className="hc-mono-label text-[var(--hc-gold)] max-md:text-[0.6875rem]!">{view.eyebrow}</p>
          )}
          <h3 className="text-[1.625rem] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--hc-fg)] md:text-[2.25rem] md:leading-[1.1] md:tracking-[-0.03em]">
            {view.title}
          </h3>
          {view.summary && (
            <p className="text-[0.9375rem] leading-[1.5] text-[var(--hc-fg-muted)] md:text-base">{view.summary}</p>
          )}

          {/* Cijferstrook (Figma 77:930): 0 tot 3 cellen, ook op mobiel naast elkaar. Onder sm een
              kleiner cijfer, zodat drie cellen op 390px passen zonder dat een waarde breekt. */}
          {view.stats.length > 0 && (
            <div className="flex border-y border-[var(--hc-border)]">
              {view.stats.map((stat, index) => (
                <div
                  key={`${stat.value}-${index}`}
                  className={cn(
                    "flex min-w-0 flex-1 basis-0 flex-col gap-1 py-3 pr-2 md:gap-1.5 md:py-[18px] md:pr-4",
                    index > 0 && "pl-2.5 md:pl-4",
                    index < view.stats.length - 1 && "border-r border-[var(--hc-border)]"
                  )}
                >
                  <p className="text-[0.9375rem] leading-[1.3] font-semibold tracking-[-0.02em] text-[var(--hc-gold)] sm:text-xl md:text-2xl md:leading-[1.1] md:tracking-[-0.03em]">
                    {breakAfterArrow(stat.value)}
                  </p>
                  <p className="hc-mono-label text-[var(--hc-fg-subtle)] max-md:text-[0.625rem]! md:text-[0.6875rem]!">
                    {stat.caption}
                  </p>
                </div>
              ))}
            </div>
          )}

          {view.chips.length > 0 && (
            <ul className="hidden flex-wrap gap-2 md:flex">
              {view.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-[var(--hc-border)] bg-[var(--hc-bg-100)] px-3 py-1.5 [font-family:var(--font-geist-mono),ui-monospace,monospace] text-xs leading-[1.3] text-[var(--hc-fg-muted)]"
                >
                  {chip}
                </li>
              ))}
            </ul>
          )}

          {/* Duwt de linkregel naar de onderkant (Figma "Spacer" 77:947). */}
          <div aria-hidden className="hidden flex-1 lg:block" />
          <p className="pt-1 md:pt-0">
            <Link
              href={view.href}
              className={cn(
                "inline-flex items-center gap-2 text-[0.9375rem] leading-[1.3] font-medium text-[var(--hc-fg)] underline-offset-4 group-hover:underline md:text-base",
                "after:absolute after:inset-0",
                "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[var(--hc-gold)]"
              )}
            >
              <span>
                {linkLabel}
                <span className="sr-only">: {view.title}</span>
              </span>
              <ArrowSmallIcon className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </p>
        </div>
      </article>
    </Band>
  );
}
