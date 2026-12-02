'use client'

import { useFormatter, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import { ArrowLink } from "@/components/v3/primitives";
import { ArrowSmallIcon } from "@/components/v3/icons";
import { useBookingFlow } from "./use-booking-flow";
import { V3MonthCalendar } from "./v3-month-calendar";
import { V3SlotList } from "./v3-slot-list";
import { V3BookingForm } from "./v3-booking-form";
import { BookedCheckIcon, ClockIcon, GlobeIcon, VideoIcon } from "./v3-icons";

// Boekingswidget in v3-stijl voor /book-a-call (Figma "Booking widget" 108:1300, mobiel 109:1363,
// states in 110:1251). Zelfde flow als de landingswidget (useBookingFlow); alleen de weergave is
// anders. Hoort in een lichte Band (.hc-light): alle kleuren komen uit de --hc-*-tokens.
//
// Indeling vanaf lg: zijpaneel 300px | kalender | tijden 340px (stap "pick"), of zijpaneel | één
// brede cel (stappen "form" en "success"). Daaronder gestapeld zoals het mobiele frame.
//
// Figma-states:  01 geen dag gekozen (laden of geen beschikbaarheid) → V3SlotList "selectDayFirst";
//                02 dag zonder tijden → "noSlots"; 03 details → kaart "Your slot" + formulier;
//                04 geboekt → "Booked" met {email}, plus de geboekte datum en tijd.
// Eigen ontwerp (niet in Figma): laden, maand zonder beschikbaarheid, laadfout, "slot net bezet",
// verzendfouten en de mobiele versie van de states.

interface BookingWidgetV3Props {
  /** Lengte van de call in minuten (alleen voor de tekst; het rooster staat in src/content/booking.ts). */
  duration: number;
  /** Eén server-tijdstip voor dezelfde kalendermaand tijdens rendering en hydration. */
  initialNow: string;
  /** Tag voor de notificatiemail, bv. de pagina waar vandaan geboekt is. */
  source?: string;
  /** Titel van het zijpaneel; standaard de kennismaking. */
  title?: string;
}

export function BookingWidgetV3({ duration, initialNow, source = "book-a-call", title }: BookingWidgetV3Props) {
  const t = useTranslations("BookCallPage.widget");
  const format = useFormatter();
  const flow = useBookingFlow({ initialNow, source });
  const { tz, step, selectedSlot } = flow;

  // "Thursday, December 3 · 10:30" (Figma 110:1638); in het NL "donderdag 3 december · 10:30".
  const formatSlot = (iso: string) => {
    const date = new Date(iso);
    const day = format.dateTime(date, { timeZone: tz, weekday: "long", day: "numeric", month: "long" });
    const time = format.dateTime(date, { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    return `${day} · ${time}`;
  };

  return (
    <div
      className={cn(
        "grid grid-cols-1 divide-y divide-[var(--hc-border)] border-t border-[var(--hc-border)] lg:divide-x lg:divide-y-0",
        step === "pick" ? "lg:grid-cols-[300px_minmax(0,1fr)_340px]" : "lg:grid-cols-[300px_minmax(0,1fr)]"
      )}
    >
      {/* Zijpaneel (108:1301 / mobiel 109:1387). Het mini-label staat alleen op desktop. Met een
          eigen titel (?for=audit) is het label de bedrijfsnaam, zoals in de landingswidget, zodat er
          geen "Intro call" boven "Audit call" staat. */}
      <aside className="flex flex-col gap-3 bg-[var(--hc-bg-100)] px-6 py-6 lg:gap-5 lg:p-8">
        <p className="hidden items-center gap-2 lg:flex">
          <span aria-hidden className="size-1.5 shrink-0 bg-[var(--hc-gold)]" />
          <span className="hc-mono-label text-[var(--hc-fg-muted)]">{title ? site.name : t("eyebrow")}</span>
        </p>
        <h3 className="hc-h3 text-[var(--hc-fg)]">{title ?? t("eyebrow")}</h3>
        <ul className="flex flex-col gap-3 lg:gap-5">
          <InfoRow icon={<ClockIcon className="size-4" />}>{t("duration", { minutes: duration })}</InfoRow>
          <InfoRow icon={<VideoIcon className="size-4" />}>{t("location")}</InfoRow>
          <InfoRow icon={<GlobeIcon className="size-4" />}>{t("timezoneNote")}</InfoRow>
        </ul>
      </aside>

      {step === "pick" && (
        <>
          {/* Kalender (108:1321 / 109:1404). */}
          <div className="flex flex-col gap-4 px-6 py-6 lg:px-10 lg:py-8">
            {flow.notice && (
              <p
                role="status"
                className="hc-body-s rounded-lg border border-[var(--hc-gold)] bg-[color:color-mix(in_oklab,var(--hc-gold)_8%,var(--hc-bg-100))] px-4 py-3 text-[var(--hc-fg)]"
              >
                {flow.notice}
              </p>
            )}
            {flow.load === "error" ? (
              <div className="flex flex-col items-start gap-4">
                <p className="hc-h4 text-[var(--hc-fg)]">{t("pickDay")}</p>
                <p role="alert" className="hc-body-s text-[var(--hc-fg-muted)]">
                  {t("error")}
                </p>
                <button
                  type="button"
                  onClick={flow.retry}
                  className={cn(
                    "hc-button inline-flex items-center justify-center rounded-full border border-[var(--hc-border-strong)] bg-[var(--hc-bg-100)] px-4 py-2 text-[var(--hc-fg)] transition-colors",
                    "hover:border-[var(--hc-fg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]"
                  )}
                >
                  {t("retry")}
                </button>
              </div>
            ) : (
              <V3MonthCalendar
                month={flow.month}
                days={flow.days ?? {}}
                selectedDay={flow.selectedDay}
                today={flow.today}
                onSelectDay={flow.selectDay}
                onPrev={flow.prevMonth}
                onNext={flow.nextMonth}
                canPrev={flow.canPrev}
                canNext={flow.canNext}
                loading={flow.load === "loading"}
              />
            )}
          </div>

          {/* Tijden (108:1416 / 109:1499). */}
          <div className="px-6 pt-6 pb-8 lg:p-8">
            <V3SlotList
              day={flow.selectedDay}
              slots={flow.slots}
              onSelect={flow.chooseSlot}
              loading={flow.load === "loading"}
            />
          </div>
        </>
      )}

      {step === "form" && (
        // Details (110:1634). `relative` voor het honeypot-veld in het formulier.
        <div className="relative flex flex-col gap-5 px-6 py-6 lg:px-12 lg:pt-8 lg:pb-10">
          {selectedSlot && (
            <div className="flex flex-col items-start gap-3 rounded-xl border border-[var(--hc-border)] bg-[var(--hc-bg-100)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="flex min-w-0 flex-col gap-1">
                <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{t("yourSlot")}</p>
                <p className="hc-h4 text-[var(--hc-fg)] first-letter:uppercase">{formatSlot(selectedSlot)}</p>
              </div>
              <button
                type="button"
                onClick={flow.changeSlot}
                disabled={flow.submitting || flow.checkBooking}
                className={cn(
                  "hc-button group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-[var(--hc-fg)]",
                  "enabled:hover:underline enabled:hover:underline-offset-4 disabled:cursor-not-allowed disabled:opacity-50",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]"
                )}
              >
                {t("change")}
                <ArrowSmallIcon className="size-3.5 shrink-0 transition-transform group-enabled:group-hover:translate-x-0.5" />
              </button>
            </div>
          )}
          <V3BookingForm
            onSubmit={flow.submit}
            submitting={flow.submitting}
            disabled={flow.checkBooking}
            submitError={flow.submitError}
          />
        </div>
      )}

      {step === "success" && (
        // Geboekt (110:1775). De geboekte datum en tijd staan erbij, zoals in de landingswidget.
        <div className="flex flex-col items-start gap-4 px-6 py-10 lg:p-12">
          <BookedCheckIcon className="size-8 text-[var(--hc-gold)]" />
          <p className="hc-mono-label text-[var(--hc-gold)]">{t("success.eyebrow")}</p>
          <h3 className="hc-h3 text-[var(--hc-fg)]">{t("success.heading")}</h3>
          {selectedSlot && <p className="hc-h4 text-[var(--hc-fg)] first-letter:uppercase">{formatSlot(selectedSlot)}</p>}
          <p className="hc-body max-w-[560px] text-[var(--hc-fg-muted)]">
            {flow.confirmationSent
              ? t("success.body", { email: flow.bookedEmail })
              : t("success.emailPending", { email: site.email.general })}
          </p>
          <ArrowLink href="/">{t("success.home")}</ArrowLink>
        </div>
      )}
    </div>
  );
}

function InfoRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="flex h-[21px] shrink-0 items-center text-[var(--hc-gold)]">{icon}</span>
      <span className="hc-body-s min-w-0 flex-1 text-[var(--hc-fg-muted)]">{children}</span>
    </li>
  );
}
