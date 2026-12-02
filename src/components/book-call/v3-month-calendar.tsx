'use client'

import { useFormatter, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { booking } from "@/content/booking";
import { daysInMonth, weekdayOf } from "@/lib/time";
import { ChevronLeftIcon, ChevronRightIcon } from "./v3-icons";

// Kalendercel van de v3-widget (Figma "Cell · Calendar" in 108:1153, mobiel 109:1404). Dag-knoppen
// volgen het component "Calendar day" (107:1117): Available, Selected, Unavailable en Today.
// Desktop 44px met 8px tussenruimte (grid 356px), mobiel 40px met 4px (grid 304px).
//
// Niet in Figma, eigen ontwerp in lijn met de formuliervelden en ConceptButton:
// - hover op een vrije dag: rand naar --hc-fg-subtle; focus: gouden outline van 2px met 2px afstand;
// - vandaag én vrij: de vrije stijl met de gouden rand van "Today";
// - laden: raster op 40% dekking, alle dagen uitgeschakeld, statusregel met pulserend goud blokje;
// - maand zonder vrije dagen: omrande melding onder het raster;
// - vorige/volgende maand uitgeschakeld: chevron in --hc-fg-subtle (zoals de linker chevron in Figma).

interface V3MonthCalendarProps {
  /** "YYYY-MM" */
  month: string;
  /** "YYYY-MM-DD" → slots; dagen zonder slots zijn niet klikbaar. */
  days: Record<string, string[]>;
  selectedDay: string | null;
  /** "YYYY-MM-DD" van vandaag in booking.timeZone. */
  today: string;
  onSelectDay: (ymd: string) => void;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  loading: boolean;
}

// 2024-01-01 was een maandag; daarmee maken we de koppen ma…zo in de actieve taal.
const A_MONDAY = Date.UTC(2024, 0, 1, 12);
const DAY = 86_400_000;

const navButton = cn(
  "-m-2 inline-flex size-8 items-center justify-center rounded-lg text-[var(--hc-fg)] transition-colors",
  "hover:bg-[var(--hc-border)] disabled:cursor-default disabled:text-[var(--hc-fg-subtle)] disabled:hover:bg-transparent",
  "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--hc-gold)]"
);

export function V3MonthCalendar({
  month,
  days,
  selectedDay,
  today,
  onSelectDay,
  onPrev,
  onNext,
  canPrev,
  canNext,
  loading,
}: V3MonthCalendarProps) {
  const t = useTranslations("BookCallPage.widget");
  const format = useFormatter();
  const tz = booking.timeZone;

  const [y, m] = month.split("-").map(Number);
  const title = format.dateTime(new Date(Date.UTC(y, m - 1, 1, 12)), { timeZone: tz, month: "long", year: "numeric" });
  const lead = (weekdayOf(`${month}-01`) + 6) % 7; // maandag eerst
  const count = daysInMonth(month);
  const cells: (string | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  ];
  const hasAny = Object.values(days).some((slots) => slots.length > 0);

  return (
    <div aria-busy={loading} className="flex w-full flex-col gap-4 lg:gap-5">
      <p className="hc-h4 text-[var(--hc-fg)]">{t("pickDay")}</p>

      <div className="mx-auto flex w-full flex-col gap-4 lg:w-[356px] lg:gap-5">
        <div className="flex h-6 items-center justify-between">
          <button type="button" onClick={onPrev} disabled={!canPrev} aria-label={t("prevMonth")} className={navButton}>
            <ChevronLeftIcon className="size-4" />
          </button>
          <p className="hc-mono text-[var(--hc-fg)] first-letter:uppercase" aria-live="polite">
            {title}
          </p>
          <button type="button" onClick={onNext} disabled={!canNext} aria-label={t("nextMonth")} className={navButton}>
            <ChevronRightIcon className="size-4" />
          </button>
        </div>

        <div className="mx-auto grid w-fit grid-cols-[repeat(7,2.5rem)] gap-1 lg:grid-cols-[repeat(7,2.75rem)] lg:gap-2">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="hc-mono h-4 text-center leading-4 text-[var(--hc-fg-subtle)]">
              {format.dateTime(new Date(A_MONDAY + i * DAY), { timeZone: tz, weekday: "short" })}
            </span>
          ))}

          {cells.map((ymd, i) => {
            if (ymd === null) return <span key={`empty-${i}`} aria-hidden="true" />;
            const available = (days[ymd]?.length ?? 0) > 0;
            const selected = ymd === selectedDay;
            const isToday = ymd === today;
            return (
              <button
                key={ymd}
                type="button"
                disabled={!available || loading}
                onClick={() => onSelectDay(ymd)}
                aria-label={format.dateTime(new Date(`${ymd}T12:00:00Z`), { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                aria-pressed={selected}
                aria-current={isToday ? "date" : undefined}
                className={cn(
                  "hc-button flex size-10 items-center justify-center rounded-lg border transition-[colors,opacity] lg:size-11",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]",
                  loading && "opacity-40",
                  selected
                    ? "border-[var(--hc-fg)] bg-[var(--hc-fg)] text-[var(--hc-bg)]"
                    : available
                      ? cn(
                          "bg-[var(--hc-bg-100)] text-[var(--hc-fg)]",
                          isToday ? "border-[var(--hc-gold)]" : "border-[var(--hc-border)] enabled:hover:border-[var(--hc-fg-subtle)]"
                        )
                      : cn("cursor-default text-[var(--hc-fg-subtle)]", isToday ? "border-[var(--hc-gold)]" : "border-transparent")
                )}
              >
                {Number(ymd.slice(-2))}
              </button>
            );
          })}
        </div>

        {loading ? (
          <p role="status" className="hc-body-s flex items-center justify-center gap-2 text-[var(--hc-fg-muted)]">
            <span aria-hidden className="size-1.5 shrink-0 animate-pulse bg-[var(--hc-gold)]" />
            {t("loading")}
          </p>
        ) : (
          !hasAny && (
            <p className="hc-body-s rounded-lg border border-[var(--hc-border)] bg-[var(--hc-bg-100)] px-4 py-3 text-center text-[var(--hc-fg-muted)]">
              {t("noSlotsMonth")}
            </p>
          )
        )}
      </div>
    </div>
  );
}
