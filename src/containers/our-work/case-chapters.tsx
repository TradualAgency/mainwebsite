import type { CaseChapterView } from "@/lib/case-view";
import { Band } from "@/components/v3/primitives";
import { cn } from "@/lib/utils";
import { V3PortableText } from "@/components/v3/portable-text";

// Hoofdstukken (Figma 75:1344, rij 79:937): zijkolom van een derde (394 van 1184px) met de
// titel (geen nummer erboven), zodat de scheidingslijn gelijk valt met die van de resultatenband erboven; rechts de
// tekst. resultClosing komt als slotzin onder het laatste hoofdstuk (79:973). Onder lg gestapeld.
export function CaseChapters({ chapters, closing }: { chapters: CaseChapterView[]; closing?: string }) {
  if (chapters.length === 0) return null;
  const closingLine = closing?.trim();

  return (
    <Band tone="light">
      {chapters.map((chapter, index) => {
        const isLast = index === chapters.length - 1;
        return (
          <article
            key={chapter.key}
            className="flex flex-col border-t border-[var(--hc-border)] first:border-t-0 lg:flex-row"
          >
            {/* Zonder titel blijft de kolom op desktop staan (scheidingslijn), maar mobiel valt hij weg. */}
            <div
              className={cn(
                "flex flex-col gap-3.5 px-6 pt-12 pb-6 md:px-12 md:pt-16 md:pb-8 lg:w-1/3 lg:shrink-0 lg:border-r lg:border-[var(--hc-border)] lg:pr-8 lg:pb-16",
                !chapter.heading && "max-lg:hidden"
              )}
            >
              {chapter.heading && (
                <h2 className="text-[clamp(1.75rem,1.5rem+1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--hc-fg)]">
                  {chapter.heading}
                </h2>
              )}
            </div>
            {/* Tekst max. 680px breed: Figma tekent 612px in de smallere kolom van 1184px. */}
            <div
              className={cn(
                "flex min-w-0 flex-1 flex-col gap-[1.125rem] px-6 pb-12 md:px-12 md:pb-16 lg:pt-16",
                !chapter.heading && "pt-12 md:pt-16"
              )}
            >
              {chapter.body.length > 0 && <V3PortableText value={chapter.body} className="max-w-[680px]" />}
              {isLast && closingLine && (
                <p className="max-w-[680px] text-2xl leading-[1.3] font-semibold tracking-[-0.02em] text-[var(--hc-fg)]">
                  {closingLine}
                </p>
              )}
            </div>
          </article>
        );
      })}
    </Band>
  );
}
