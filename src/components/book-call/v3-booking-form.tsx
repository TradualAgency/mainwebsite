'use client'

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { cn } from "@/lib/utils";
import { FieldInput, FieldTextarea } from "@/components/v3/form-field";
import { ArrowIcon } from "@/components/v3/icons";
import { bookingFormDefaults, buildBookingSchema, type BookingFormValues } from "./booking-schema";

// Detailformulier van de v3-widget (Figma "Cell · Details" in 110:1531): naam en e-mail naast
// elkaar (vanaf sm), bedrijf, notitie en de primaire knop "Confirm booking". Zelfde schema en
// honeypot als de landingsweergave (booking-form.tsx).
//
// Niet in Figma, eigen ontwerp: veldfouten via FieldInput (ember-rand plus tekst eronder), de
// algemene verzendfout als ember-omrande melding met role="alert", en de knop tijdens verzenden:
// tekst "Booking…", aria-busy en halve dekking; uitgeschakeld (na CHECK_BOOKING) ook halve dekking.

interface V3BookingFormProps {
  onSubmit: (values: BookingFormValues) => Promise<void>;
  submitting: boolean;
  disabled?: boolean;
  submitError: string | null;
}

export function V3BookingForm({ onSubmit, submitting, disabled = false, submitError }: V3BookingFormProps) {
  const t = useTranslations("BookCallPage.widget");
  const schema = useMemo(() => buildBookingSchema((key) => t(`errors.${key}`)), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: bookingFormDefaults,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <FieldInput label={t("form.name")} autoComplete="name" error={errors.name?.message} {...register("name")} />
        <FieldInput
          label={t("form.email")}
          type="email"
          autoComplete="email"
          inputMode="email"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>
      <FieldInput
        label={t("form.company")}
        autoComplete="organization"
        error={errors.company?.message}
        {...register("company")}
      />
      <FieldTextarea label={t("form.notes")} error={errors.notes?.message} {...register("notes")} />

      {/* Honeypot: buiten beeld (de ouder in de widget is relative), niet focusbaar en verborgen voor
          schermlezers. Echte bezoekers laten hem dus leeg; de server weigert een gevuld veld. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      {submitError && (
        <p
          role="alert"
          className="hc-body-s rounded-lg border border-[var(--hc-ember)] bg-[color:color-mix(in_oklab,var(--hc-ember)_6%,var(--hc-bg-100))] px-4 py-3 text-[var(--hc-fg)]"
        >
          {submitError}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={submitting || disabled}
          aria-busy={submitting}
          className={cn(
            "hc-button group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 transition-colors sm:w-auto",
            "bg-[var(--hc-fg)] text-[var(--hc-bg)] hover:bg-[var(--hc-fg)]/85",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]",
            "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[var(--hc-fg)]"
          )}
        >
          {submitting ? t("submitting") : t("submit")}
          {!submitting && <ArrowIcon className="size-4 shrink-0 transition-transform group-enabled:group-hover:translate-x-0.5" />}
        </button>
      </div>
    </form>
  );
}
