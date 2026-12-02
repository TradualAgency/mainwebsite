import { cn } from "@/lib/utils";
import { CrossIcon, DashIcon, ListCheckIcon } from "./icons";

// Lijst met een icoon per regel. Kleuren komen uit de --hc-*-variabelen, dus de lijst werkt in
// zowel een hc-dark- als een hc-light-band.

const icons = {
  check: { Icon: ListCheckIcon, color: "text-[var(--hc-gold)]" },
  dash: { Icon: DashIcon, color: "text-[var(--hc-fg-subtle)]" },
  cross: { Icon: CrossIcon, color: "text-[var(--hc-fg-subtle)]" },
} as const;

export type CheckListIcon = keyof typeof icons;

/**
 * - `divided` (Figma 41:1005, "What you get"): regels met een lijn ertussen, icoon verticaal
 *   gecentreerd, 16px tussen icoon en tekst.
 * - standaard (Figma 41:1034, "Who it's for"): losse regels, icoon bovenaan gelijk met de tekst
 *   (items-start, zoals in Figma).
 */
export function CheckList({
  items,
  icon = "check",
  divided = false,
  className,
}: {
  items: string[];
  icon?: CheckListIcon;
  divided?: boolean;
  className?: string;
}) {
  const { Icon, color } = icons[icon];

  return (
    <ul className={cn("flex flex-col", !divided && "gap-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex",
            divided
              ? "items-center gap-4 border-t border-[var(--hc-border)] py-4 first:border-t-0"
              : "items-start gap-3 py-3"
          )}
        >
          <Icon className={cn("size-[18px] shrink-0", color)} />
          <span className="hc-body min-w-0 flex-1 text-[var(--hc-fg)]">{item}</span>
        </li>
      ))}
    </ul>
  );
}
