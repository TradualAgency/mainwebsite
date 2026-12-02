'use client'

import { useFormatter, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { booking } from "@/content/booking";

// Tijdencel van de v3-widget (Figma "Cell · Slots" in 108:1153, mobiel 109:1499) met de states
// 01 "geen dag gekozen" (110:1256) en 02 "dag zonder tijden" (110:1393). Knoppen volgen het
// component "Time slot" (107:1122). Twee kolommen op desktop en mobiel; tussen sm en lg vier.
//
// Een slot kiezen opent direct het formulier (zelfde flow als altijd), dus de variant "Selected"
// is hier de ingedrukte toestand (:active). Hover: rand naar --hc-fg-subtle; focus: gouden outline.

interface V3SlotListProps {
  /** Gekozen dag "YYYY-MM-DD", of null zolang er nog geen dag is gekozen. */
  day: string | null;
  /** UTC ISO-starttijden van de vrije slots op die dag. */
  slots: string[];
  onSelect: (iso: string) => void;
  loading: boolean;
}

export function V3SlotList({ day, slots, onSelect, loading }: V3SlotListProps) {
  const t = useTranslations("BookCallPage.widget");
  const format = useFormatter();
  const tz = booking.timeZone;

  // Middag-UTC valt in Amsterdam altijd op dezelfde civiele dag.
  const dayLabel = day
    ? format.dateTime(new Date(`${day}T12:00:00Z`), { timeZone: tz, weekday: "long", day: "numeric", month: "long" })
    : null;

  let content: React.ReactNode;
  if (!day) {
    content = <p className="hc-body-s text-[var(--hc-fg-muted)]">{t("selectDayFirst")}</p>;
  } else if (loading) {
    content = (
      <p role="status" className="hc-body-s flex items-center gap-2 text-[var(--hc-fg-muted)]">
        <span aria-hidden className="size-1.5 shrink-0 animate-pulse bg-[var(--hc-gold)]" />
        {t("loading")}
      </p>
    );
  } else if (slots.length === 0) {
    content = <p className="hc-body-s text-[var(--hc-fg-muted)]">{t("noSlots")}</p>;
  } else {
    content = (
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
        {slots.map((iso) => (
          <li key={iso}>
            <button
              type="button"
              onClick={() => onSelect(iso)}
              className={cn(
                "hc-mono flex h-11 w-full items-center justify-center rounded-lg border border-[var(--hc-border-strong)] bg-[var(--hc-bg-100)] text-[var(--hc-fg)] transition-colors",
                "hover:border-[var(--hc-fg-subtle)] active:border-[var(--hc-fg)] active:bg-[var(--hc-fg)] active:text-[var(--hc-bg)]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]"
              )}
            >
              {format.dateTime(new Date(iso), { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })}
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      <p className="hc-h4 text-[var(--hc-fg)]">{t("pickTime")}</p>
      {dayLabel && <p className="hc-mono text-[var(--hc-fg-muted)] first-letter:uppercase">{dayLabel}</p>}
      {content}
    </div>
  );
}
