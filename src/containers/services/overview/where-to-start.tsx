import { Link } from "@/i18n/navigation";
import type { OverviewWhereToStartContent } from "@/content/service-pages/overview";
import { Band, SectionHeader } from "@/components/v3/primitives";
import { ArrowIcon } from "@/components/v3/icons";

// Band "02 — Where to start" (Figma 37:732): rijen symptoom → dienst. Elke rij is in zijn geheel
// een link naar de dienst (of de scan). Vanaf md naast elkaar met de dienst in een kolom van
// max. 360px; daaronder gestapeld: eerst het symptoom, dan de dienst met pijl (mobiel 37:1032).

export function WhereToStart({ content, id }: { content: OverviewWhereToStartContent; id?: string }) {
  return (
    <Band tone="dark" id={id}>
      <SectionHeader label={content.label} title={content.title} />
      <ul>
        {content.rows.map((row) => (
          <li key={row.symptom} className="border-t border-[var(--hc-border)]">
            <Link
              href={row.href}
              className="group flex flex-col gap-3 px-6 py-6 transition-colors hover:bg-[var(--hc-bg-100)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--hc-gold)] md:flex-row md:items-center md:gap-12 md:px-12"
            >
              <span className="hc-h4 min-w-0 flex-1 text-[var(--hc-fg)]">{row.symptom}</span>
              <span className="flex items-center gap-4 md:w-[360px] md:max-w-[40%] md:shrink-0">
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="hc-body text-[var(--hc-fg)]">{row.target}</span>
                  <span className="hc-mono text-[var(--hc-fg-subtle)]">{row.note}</span>
                </span>
                <ArrowIcon className="size-[18px] shrink-0 text-[var(--hc-gold)] transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}
