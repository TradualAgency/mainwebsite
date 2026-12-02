'use client'

// v3-weergave van het contactformulier, voor de donkere formulierkaart op /contact (Figma 105:1192,
// mobiel 106:1221). Zelfde logica, payload en validatie als de landingsversie (./index.tsx), via
// useContactForm. Velden: FieldInput/FieldSelect/FieldTextarea uit src/components/v3/form-field.tsx.
//
// Teksten uit messages ContactForm. In Figma staan "Enter your full name" enz. in het hulptekstvak
// onder het veld; dat is een vergissing in het ontwerp: het zijn placeholders ín het veld. Alleen
// omzet heeft een echte placeholder ("Choose a range") én een hulptekst eronder.
//
// Staten die niet in Figma staan (eigen ontwerp, v3 op donker):
// - fout per veld: `error` van de Field-componenten (ember-rand plus fouttekst onder het veld);
//   react-hook-form zet de focus op het eerste ongeldige veld;
// - verzenden: knop uitgeschakeld met spinner en "Sending…", aria-busy op het formulier;
// - succes: het formulier maakt plaats voor een bevestiging (role="status") die de focus krijgt;
// - fout: ember-omlijnd blok (role="alert") boven de knop, met de mailto-fallback.

import { useEffect, useRef } from "react";
import { FieldInput, FieldSelect, FieldTextarea } from "@/components/v3/form-field";
import { ArrowIcon, CheckIcon } from "@/components/v3/icons";
import { site } from "@/content/site";
import { useContactForm, type ContactFormProps } from "./use-contact-form";

// Ember gemengd met de voorgrond, zoals de fouttekst in form-field.tsx: leesbaar op donker.
const emberText = "text-[color:color-mix(in_oklab,var(--hc-ember)_65%,var(--hc-fg))]";

export function ContactFormV3({ source }: ContactFormProps) {
    const { t, form, status, rangeOptions, submit } = useContactForm({ source });
    const {
        register,
        formState: { errors },
    } = form;
    const submitting = status === 'submitting';
    const successRef = useRef<HTMLDivElement>(null);

    // Na verzenden verdwijnt het formulier; zet de focus op de bevestiging, anders valt de
    // toetsenbordfocus terug naar <body> en hoort een schermlezer niets.
    useEffect(() => {
        if (status === 'success') successRef.current?.focus();
    }, [status]);

    if (status === 'success') {
        return (
            <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="flex flex-col gap-4 rounded-lg border border-[var(--hc-border)] bg-[var(--hc-bg)] p-6 outline-none focus-visible:outline-1 focus-visible:outline-[var(--hc-gold)]"
            >
                <p className="hc-mono-label flex items-center gap-2 text-[var(--hc-gold)]">
                    <span className="flex size-5 items-center justify-center rounded-full border border-[var(--hc-gold)]">
                        <CheckIcon className="size-3" />
                    </span>
                    {t("success.eyebrow")}
                </p>
                <div className="flex flex-col gap-2">
                    <h3 className="hc-h3 text-[var(--hc-fg)]">{t("success.heading")}</h3>
                    <p className="hc-body-s text-[var(--hc-fg-muted)]">{t("success.body")}</p>
                </div>
            </div>
        );
    }

    return (
        // noValidate: type="email"/"tel" zijn er voor autofill en het mobiele toetsenbord; de
        // validatie (en de meldingen in de juiste taal) komt van zod, niet van de browser.
        <form onSubmit={submit} noValidate aria-busy={submitting} className="flex flex-col gap-5">
            <div className="grid items-start gap-x-4 gap-y-5 sm:grid-cols-2">
                <FieldInput
                    label={t("fields.name.label")}
                    placeholder={t("fields.name.description")}
                    autoComplete="name"
                    error={errors.name?.message}
                    {...register("name")}
                />
                <FieldInput
                    label={t("fields.email.label")}
                    placeholder={t("fields.email.description")}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    error={errors.email?.message}
                    {...register("email")}
                />
                <FieldInput
                    label={t("fields.phone.label")}
                    placeholder={t("fields.phone.description")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    error={errors.contactNumber?.message}
                    {...register("contactNumber")}
                />
                <FieldSelect
                    label={t("fields.revenue.label")}
                    placeholder={t("fields.revenue.placeholder")}
                    help={t("fields.revenue.description")}
                    defaultValue=""
                    error={errors.revenueRange?.message}
                    {...register("revenueRange")}
                >
                    {rangeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </FieldSelect>
                <FieldTextarea
                    label={t("fields.message.label")}
                    placeholder={t("fields.message.description")}
                    className="sm:col-span-2"
                    error={errors.bericht?.message}
                    {...register("bericht")}
                />
            </div>

            {status === 'error' && (
                <div
                    role="alert"
                    className="hc-body-s rounded-lg border border-[color:color-mix(in_oklab,var(--hc-ember)_70%,transparent)] bg-[color:color-mix(in_oklab,var(--hc-ember)_12%,transparent)] px-4 py-3 text-[var(--hc-fg)]"
                >
                    {t.rich("error", {
                        email: site.email.general,
                        link: (chunks) => (
                            <a
                                href={`mailto:${site.email.general}`}
                                className={`${emberText} underline underline-offset-4 hover:text-[var(--hc-fg)]`}
                            >
                                {chunks}
                            </a>
                        ),
                    })}
                </div>
            )}

            <button
                type="submit"
                disabled={submitting}
                className="hc-button group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--hc-fg)] px-6 py-3 text-[var(--hc-bg)] transition-colors hover:bg-[var(--hc-fg)]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)] disabled:cursor-wait disabled:bg-[var(--hc-fg)]/70"
            >
                {submitting ? t("submitting") : t("submit")}
                {submitting ? (
                    <Spinner />
                ) : (
                    <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                )}
            </button>
        </form>
    );
}

/** Draaiend ringetje van 16px op de plek van de pijl; staat stil bij prefers-reduced-motion. */
function Spinner() {
    return (
        <svg
            viewBox="0 0 16 16"
            width={16}
            height={16}
            fill="none"
            aria-hidden
            focusable={false}
            className="size-4 shrink-0 animate-spin motion-reduce:animate-none"
        >
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
            <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}
