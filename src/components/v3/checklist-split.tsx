import type { ChecklistContent } from "@/content/service-pages/types";
import { Band, SectionLabel } from "./primitives";
import { CheckList } from "./check-list";

// "What you get" (Figma 41:998): kop links in een kolom van 440px met een lijn rechts, de lijst
// met vinkjes rechts (max. 742px breed, zoals de lijstkolom in Figma). Onder lg gestapeld.
export function ChecklistSplit({
  content,
  tone = "light",
  id,
}: {
  content: ChecklistContent;
  tone?: "dark" | "light";
  id?: string;
}) {
  return (
    <Band tone={tone} id={id} innerClassName="flex flex-col lg:flex-row">
      <div className="flex flex-col gap-4 px-6 pt-16 pb-4 md:px-12 md:pt-24 lg:w-[440px] lg:shrink-0 lg:border-r lg:border-[var(--hc-border)] lg:pb-24">
        <SectionLabel>{content.label}</SectionLabel>
        <h2 className="hc-h2 text-[var(--hc-fg)]">{content.title}</h2>
        {content.intro && <p className="hc-body text-[var(--hc-fg-muted)]">{content.intro}</p>}
      </div>
      <div className="min-w-0 flex-1 px-6 pb-12 md:px-12 md:pb-16 lg:pt-16">
        <CheckList items={content.items} divided className="max-w-[646px]" />
      </div>
    </Band>
  );
}
