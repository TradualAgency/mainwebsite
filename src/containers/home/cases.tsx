import type { HomeCases } from "@/content";
import { ArrowLink, Band, CellGrid, ConceptButton, SectionHeader } from "@/components/v3/primitives";

// Band 07 · Cases (Figma 15:603): drie "v2 / Case cell". Plumelle en Easseli tonen nog
// placeholdercijfers (TODO(figures) in src/content/shared/home.ts).
export function Cases({ cases }: { cases: HomeCases }) {
  return (
    <Band tone="light">
      <SectionHeader
        label={cases.label}
        title={cases.title}
        action={
          <ConceptButton href={cases.cta.href} variant="secondary" tone="light" arrow>
            {cases.cta.label}
          </ConceptButton>
        }
      />
      <CellGrid className="md:grid-cols-3">
        {cases.items.map((item) => (
          <article key={item.client} className="flex flex-col bg-[var(--hc-bg)]">
            <div className="flex h-[220px] flex-col justify-end gap-2 border-b border-[var(--hc-border)] bg-[var(--hc-bg-100)] p-6 md:p-8">
              <p className="hc-stat text-[var(--hc-gold)]">{item.value}</p>
              <p className="hc-mono text-[var(--hc-fg-subtle)]">{item.metric}</p>
            </div>
            <div className="flex flex-col gap-2 px-6 pt-6 pb-8 md:px-8">
              <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{item.client}</p>
              <h3 className="hc-h4 text-[var(--hc-fg)]">{item.title}</h3>
              <ArrowLink href={item.href} muted>
                {cases.linkLabel}
              </ArrowLink>
            </div>
          </article>
        ))}
      </CellGrid>
    </Band>
  );
}
