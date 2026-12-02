'use client'

import { useFormatter, useTranslations } from "next-intl";
import { Clock, Globe, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { CtaButton } from "@/components/marketing/cta-button";
import { site } from "@/content/site";
import { MonthCalendar } from "./month-calendar";
import { SlotList } from "./slot-list";
import { BookingForm } from "./booking-form";
import { useBookingFlow } from "./use-booking-flow";

interface BookingWidgetProps {
  /** Lengte van de call in minuten (alleen voor de tekst; het rooster staat in src/content/booking.ts). */
  duration: number;
  /** Eén server-tijdstip voor dezelfde kalendermaand tijdens rendering en hydration. */
  initialNow: string;
  /** Tag voor de notificatiemail, bv. de pagina waar vandaan geboekt is. */
  source?: string;
  /** Titel van het zijpaneel; standaard de kennismaking van /book-a-call. */
  title?: string;
}

const eyebrow = "font-heading text-[10px] uppercase tracking-[0.18em] text-accent";

// Weergave van de landingspagina's (oude huisstijl, via DeferredBookingWidget). De flow zelf zit in
// useBookingFlow; /book-a-call gebruikt dezelfde hook met de v3-weergave (booking-widget-v3.tsx).
export function BookingWidget({ duration, initialNow, source = "book-a-call", title }: BookingWidgetProps) {
  const t = useTranslations("BookCallPage.widget");
  const format = useFormatter();
  const {
    tz,
    month,
    days,
    load,
    selectedDay,
    selectDay,
    slots,
    selectedSlot,
    step,
    notice,
    submitError,
    submitting,
    bookedEmail,
    confirmationSent,
    checkBooking,
    canPrev,
    canNext,
    prevMonth,
    nextMonth,
    retry,
    chooseSlot,
    changeSlot,
    submit,
  } = useBookingFlow({ initialNow, source });

  const formatLong = (iso: string) =>
    format.dateTime(new Date(iso), { timeZone: tz, weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

  if (step === "success") {
    return (
      <div className="border border-primary/10 bg-surface p-8 text-center md:p-12">
        <p className={cn(eyebrow, "mb-3")}>{t("success.eyebrow")}</p>
        <h3 className="mb-3 font-heading text-2xl text-primary md:text-3xl">{t("success.heading")}</h3>
        {selectedSlot && <p className="mb-2 font-medium text-primary first-letter:uppercase">{formatLong(selectedSlot)}</p>}
        <p className="mx-auto mb-8 max-w-xl leading-relaxed text-body">
          {confirmationSent ? t("success.body", { email: bookedEmail }) : t("success.emailPending", { email: site.email.general })}
        </p>
        <CtaButton href="/" variant="dark">
          {t("success.home")}
        </CtaButton>
      </div>
    );
  }

  return (
    <div className="border border-primary/10 bg-surface">
      <div
        className={cn(
          "grid grid-cols-1 divide-y divide-primary/10 lg:divide-x lg:divide-y-0",
          step === "pick"
            ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)_minmax(0,1fr)]"
            : "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.5fr)]",
        )}
      >
        <aside className="p-6 md:p-8">
          <p className={cn(eyebrow, "mb-3")}>{site.name}</p>
          <h3 className="mb-5 font-heading text-2xl text-primary">{title ?? t("eyebrow")}</h3>
          <ul className="space-y-3 text-sm text-body">
            <li className="flex items-center gap-3">
              <Clock size={16} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden="true" />
              {t("duration", { minutes: duration })}
            </li>
            <li className="flex items-center gap-3">
              <Video size={16} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden="true" />
              {t("location")}
            </li>
            <li className="flex items-center gap-3">
              <Globe size={16} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden="true" />
              {t("timezoneNote")}
            </li>
          </ul>

          {step === "form" && selectedSlot && (
            <div className="mt-6 border-t border-primary/10 pt-6">
              <p className={cn(eyebrow, "mb-2")}>{t("yourSlot")}</p>
              <p className="font-medium text-primary first-letter:uppercase">{formatLong(selectedSlot)}</p>
              <button
                type="button"
                onClick={changeSlot}
                disabled={submitting || checkBooking}
                className="mt-2 text-sm font-medium text-primary underline decoration-accent underline-offset-4 transition hover:text-accent disabled:opacity-50"
              >
                {t("change")}
              </button>
            </div>
          )}
        </aside>

        {step === "pick" ? (
          <>
            <div className="p-6 md:p-8">
              {notice && (
                <p role="status" className="mb-4 border border-accent/40 bg-surface-muted px-4 py-3 text-sm text-primary">
                  {notice}
                </p>
              )}
              {load === "error" ? (
                <div>
                  <p role="alert" className="mb-4 text-sm text-body">{t("error")}</p>
                  <button
                    type="button"
                    onClick={retry}
                    className="border border-primary/30 px-5 py-2 text-sm font-medium text-primary transition hover:bg-primary/5"
                  >
                    {t("retry")}
                  </button>
                </div>
              ) : (
                <MonthCalendar
                  month={month}
                  days={days ?? {}}
                  selectedDay={selectedDay}
                  onSelectDay={selectDay}
                  onPrev={prevMonth}
                  onNext={nextMonth}
                  canPrev={canPrev}
                  canNext={canNext}
                  loading={load === "loading"}
                />
              )}
            </div>
            <div className="p-6 md:p-8">
              <SlotList day={selectedDay} slots={slots} onSelect={chooseSlot} loading={load === "loading"} />
            </div>
          </>
        ) : (
          <div className="relative p-6 md:p-8">
            <BookingForm onSubmit={submit} submitting={submitting} disabled={checkBooking} submitError={submitError} />
          </div>
        )}
      </div>
    </div>
  );
}
