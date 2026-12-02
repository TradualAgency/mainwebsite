import type { QualifierColumnCopy, QualifierContent } from "@/content/service-pages/types";
import { cn } from "@/lib/utils";
import { Band, CellGrid, SectionHeader } from "./primitives";
import { CheckList } from "./check-list";

function Column({ column, variant }: { column: QualifierColumnCopy; variant: "for" | "not" }) {
  return (
    <div className="flex flex-col gap-2 bg-[var(--hc-bg)] px-6 pt-8 pb-12 md:px-12">
      <p
        className={cn(
          "hc-mono-label",
          variant === "for" ? "text-[var(--hc-gold)]" : "text-[var(--hc-fg-subtle)]"
        )}
      >
        {column.label}
      </p>
      <CheckList items={column.items} icon={variant === "for" ? "check" : "cross"} className="max-w-[760px]" />
    </div>
  );
}

// "Who it's for" (Figma 41:1026): twee cellen naast elkaar (voor wie / niet voor wie) vanaf md,
// of één cel over de volle breedte zonder notForYou (Figma 41:1226, Performance Layer).
export function QualifierCells({
  content,
  tone = "light",
  id,
}: {
  content: QualifierContent;
  tone?: "dark" | "light";
  id?: string;
}) {
  const { notForYou } = content;

  return (
    <Band tone={tone} id={id}>
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />
      <CellGrid className={notForYou ? "md:grid-cols-2" : undefined}>
        <Column column={content.forYou} variant="for" />
        {notForYou && <Column column={notForYou} variant="not" />}
      </CellGrid>
    </Band>
  );
}
