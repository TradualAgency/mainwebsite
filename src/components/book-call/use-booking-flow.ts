'use client'

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { booking } from "@/content/booking";
import { site } from "@/content/site";
import { monthOf, ymdInZone } from "@/lib/time";
import type { BookingFormValues } from "./booking-schema";

// De boekingsflow zonder weergave: maand laden, dag en slot kiezen, versturen en de foutcodes van
// /api/booking afhandelen. Gedeeld door BookingWidget (landingspagina's, oude stijl) en
// BookingWidgetV3 (/book-a-call), zodat beide exact hetzelfde doen en alleen het uiterlijk verschilt.
//
// Kalender → tijdslot → kort formulier → bevestiging. Beschikbaarheid komt per maand van
// /api/booking/availability; de boeking gaat naar /api/booking. Geen externe UI.

export type DaySlots = Record<string, string[]>;
export type BookingStep = "pick" | "form" | "success";
export type LoadState = "loading" | "ready" | "error";

export interface UseBookingFlowOptions {
  /** Eén tijdstip voor dezelfde kalendermaand tijdens rendering en hydration. */
  initialNow: string;
  /** Tag voor de notificatiemail, bv. de pagina waar vandaan geboekt is. */
  source?: string;
}

const DAY = 86_400_000;

export function shiftMonth(ym: string, delta: number): string {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function useBookingFlow({ initialNow, source = "book-a-call" }: UseBookingFlowOptions) {
  const t = useTranslations("BookCallPage.widget");
  const locale = useLocale();
  const tz = booking.timeZone;

  // Zelfde maandgrenzen als de server: nu t/m het einde van het boekbare venster.
  const [bounds] = useState(() => {
    const now = new Date(initialNow);
    return {
      today: ymdInZone(now, tz),
      first: monthOf(ymdInZone(now, tz)),
      last: monthOf(ymdInZone(new Date(now.getTime() + booking.maxDaysAhead * DAY), tz)),
    };
  });
  const [month, setMonth] = useState(bounds.first);
  const [cache, setCache] = useState<Record<string, DaySlots>>({});
  const [load, setLoad] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<BookingStep>("pick");
  const [notice, setNotice] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookedEmail, setBookedEmail] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(true);
  const [checkBooking, setCheckBooking] = useState(false);

  const days = cache[month];

  // Maand laden (één keer per maand; na SLOT_TAKEN wordt de cache-entry weggegooid).
  useEffect(() => {
    if (cache[month]) {
      setLoad("ready");
      return;
    }
    let active = true;
    setLoad("loading");
    fetch(`/api/booking/availability?month=${month}`, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(`availability ${res.status}`);
        return (await res.json()) as { days: DaySlots };
      })
      .then((data) => {
        if (!active) return;
        setCache((c) => ({ ...c, [month]: data.days }));
        setLoad("ready");
      })
      .catch(() => {
        if (active) setLoad("error");
      });
    return () => {
      active = false;
    };
  }, [month, cache, attempt]);

  // Eerste vrije dag alvast selecteren zodat de tijden meteen zichtbaar zijn; een lege
  // eerste maand (bv. eind van de maand) slaan we automatisch over.
  useEffect(() => {
    if (!days) return;
    const available = Object.keys(days)
      .filter((d) => days[d].length > 0)
      .sort();
    if (available.length === 0) {
      if (!selectedDay && month < bounds.last) setMonth(shiftMonth(month, 1));
      return;
    }
    if (!selectedDay || monthOf(selectedDay) !== month || !days[selectedDay]?.length) {
      setSelectedDay(available[0]);
    }
  }, [days, month, bounds.last, selectedDay]);

  const slots = selectedDay ? (days?.[selectedDay] ?? []) : [];

  function chooseSlot(iso: string) {
    setSelectedSlot(iso);
    setSubmitError(null);
    setNotice(null);
    setStep("form");
  }

  function changeSlot() {
    if (submitting || checkBooking) return;
    setSelectedSlot(null);
    setStep("pick");
  }

  async function submit(values: BookingFormValues) {
    if (!selectedSlot || submitting || checkBooking) return;
    const slot = selectedSlot;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, start: slot, locale, source }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; confirmationSent?: boolean };
      if (res.ok && data.ok) {
        setBookedEmail(values.email);
        setConfirmationSent(data.confirmationSent !== false);
        setStep("success");
        return;
      }
      if (data.code === "SLOT_TAKEN" || data.code === "SLOT_EXPIRED") {
        // Iemand was net eerder: maand opnieuw laden en terug naar de kalender.
        const slotMonth = monthOf(ymdInZone(new Date(slot), tz));
        setCache((c) => {
          const next = { ...c };
          delete next[slotMonth];
          return next;
        });
        setSelectedSlot(null);
        setNotice(t(data.code === "SLOT_EXPIRED" ? "slotExpired" : "slotTaken"));
        setStep("pick");
        return;
      }
      if (data.code === "CHECK_BOOKING" || !data.code) {
        setCheckBooking(true);
        setSubmitError(t("checkBooking", { email: site.email.general }));
        return;
      }
      if (data.code === "CONFIG") {
        setSubmitError(t("unavailable", { email: site.email.general }));
        return;
      }
      setSubmitError(t("submitError", { email: site.email.general }));
    } catch {
      setCheckBooking(true);
      setSubmitError(t("checkBooking", { email: site.email.general }));
    } finally {
      setSubmitting(false);
    }
  }

  return {
    tz,
    /** Vandaag ("YYYY-MM-DD") in booking.timeZone, op basis van initialNow. */
    today: bounds.today,
    month,
    /** Slots per dag van de getoonde maand; undefined zolang die maand nog niet geladen is. */
    days,
    load,
    selectedDay,
    selectDay: setSelectedDay,
    slots,
    selectedSlot,
    step,
    notice,
    submitError,
    submitting,
    bookedEmail,
    confirmationSent,
    checkBooking,
    canPrev: month > bounds.first,
    canNext: month < bounds.last,
    prevMonth: () => setMonth(shiftMonth(month, -1)),
    nextMonth: () => setMonth(shiftMonth(month, 1)),
    retry: () => setAttempt((n) => n + 1),
    chooseSlot,
    changeSlot,
    submit,
  };
}

export type BookingFlow = ReturnType<typeof useBookingFlow>;
