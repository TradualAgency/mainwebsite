import type { AgenticCommerceRelatedContent } from "@/content/service-pages/agentic-commerce";
import { ArrowLink, Band, CellGrid, SectionHeader } from "@/components/v3/primitives";
import { CheckList } from "@/components/v3/check-list";

// "The other side of agents": twee cellen naast elkaar vanaf md, naar het model van de feature-
// cellen op de homepage (src/containers/home/why-tradual.tsx). Links de andere pijler (AI Agents)
// met zijn bullets, rechts terug naar de dienst. De link zit onderaan elke cel (mt-auto), zodat
// beide links op één lijn staan ook als de ene cel meer tekst heeft.
export function RelatedCells({
  content,
  tone = "light",
  id,
}: {
  content: AgenticCommerceRelatedContent;
  tone?: "dark" | "light";
  id?: string;
}) {
  return (
    <Band tone={tone} id={id}>
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />
      <CellGrid className="md:grid-cols-2">
        {content.cells.map((cell) => {
          const Icon = cell.icon;
          return (
            <div key={cell.link.href} className="flex flex-col gap-8 bg-[var(--hc-bg)] px-6 pt-8 pb-10 md:px-12 md:pb-12">
              <Icon aria-hidden className="size-6 text-[var(--hc-gold)]" strokeWidth={1.5} />
              <div className="flex flex-col gap-2">
                <h3 className="hc-h3 text-[var(--hc-fg)]">{cell.title}</h3>
                <p className="hc-body max-w-[560px] text-[var(--hc-fg-muted)]">{cell.body}</p>
              </div>
              {cell.items && cell.items.length > 0 && <CheckList items={cell.items} className="-my-3" />}
              <div className="mt-auto">
                <ArrowLink href={cell.link.href}>{cell.link.label}</ArrowLink>
              </div>
            </div>
          );
        })}
      </CellGrid>
    </Band>
  );
}
