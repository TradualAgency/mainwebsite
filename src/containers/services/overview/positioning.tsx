import type { OverviewPositioningContent } from "@/content/service-pages/overview";
import { Band } from "@/components/v3/primitives";
import { CheckIcon, DashIcon } from "@/components/v3/icons";

// Positioneringsband (Figma 37:775): stelling links, daarnaast twee kolommen van 320px met wat
// Tradual doet (vinkjes, goud) en wat bij je CRO-specialist blijft (streepjes, gedempt). Vanaf lg
// naast elkaar met verticale lijnen; daaronder gestapeld in één blok zonder lijnen (mobiel 37:1069).
// De band heeft geen eigen sectiekop, dus de stelling is hier de h2 (visueel hc-h3).

function PositioningList({
  label,
  items,
  variant,
}: {
  label: string;
  items: string[];
  variant: "us" | "them";
}) {
  const us = variant === "us";
  const Icon = us ? CheckIcon : DashIcon;
  return (
    <div className="flex flex-col gap-4 px-6 pb-6 md:px-12 lg:w-[320px] lg:shrink-0 lg:border-l lg:border-[var(--hc-border)] lg:py-12 max-lg:last:pb-8">
      <p className={us ? "hc-mono-label text-[var(--hc-gold)]" : "hc-mono-label text-[var(--hc-fg-subtle)]"}>{label}</p>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <Icon className={us ? "size-4 shrink-0 text-[var(--hc-gold)]" : "size-4 shrink-0 text-[var(--hc-fg-subtle)]"} />
            <span className={us ? "hc-body-s min-w-0 flex-1 text-[var(--hc-fg)]" : "hc-body-s min-w-0 flex-1 text-[var(--hc-fg-muted)]"}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Positioning({ content, id }: { content: OverviewPositioningContent; id?: string }) {
  return (
    <Band tone="light" id={id} innerClassName="flex flex-col lg:flex-row">
      <div className="flex flex-col gap-4 px-6 pt-8 pb-6 md:px-12 lg:min-w-0 lg:flex-1 lg:py-12">
        {/* Max. 448px: de breedte van de stellingkolom in Figma (37:778), zodat de kop zo afbreekt. */}
        <h2 className="hc-h3 max-w-[448px] text-[var(--hc-fg)]">{content.title}</h2>
        <p className="hc-body max-w-[448px] text-[var(--hc-fg-muted)]">{content.body}</p>
      </div>
      <PositioningList label={content.us.label} items={content.us.items} variant="us" />
      <PositioningList label={content.them.label} items={content.them.items} variant="them" />
    </Band>
  );
}
