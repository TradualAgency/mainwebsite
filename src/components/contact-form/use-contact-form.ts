'use client'

// Gedeelde logica van het contactformulier: zod-schema per taal, react-hook-form, versturen naar
// /api/contact-send-email en de verzendstatus. Twee weergaven gebruiken dit:
// - ContactForm (./index.tsx): de oorspronkelijke opmaak, op de landingspagina's;
// - ContactFormV3 (./contact-form-v3.tsx): v3-stijl, op /contact.
// Payload-keys, de vaste omzetwaarden en de validatieregels staan alleen hier, zodat beide
// weergaven altijd hetzelfde versturen.

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

// De waarden blijven vast (ze gaan zo naar de mail); de labels komen uit messages.
export const revenueRanges = ["< €1M", "€1M – €3M", "€3M – €8M", "€8M+"] as const;

type ErrorKey = "nameMin" | "nameMax" | "email" | "phone" | "revenue" | "messageMin" | "messageMax";

// Schema als factory, zodat de foutmeldingen uit de actieve taal komen.
function buildSchema(msg: (key: ErrorKey) => string) {
    return z.object({
        name: z.string()
            .min(2, { message: msg("nameMin") })
            .max(50, { message: msg("nameMax") }),
        email: z.string().email({ message: msg("email") }),
        contactNumber: z.string()
            .min(10, { message: msg("phone") })
            .max(14, { message: msg("phone") }),
        revenueRange: z.enum(revenueRanges, { message: msg("revenue") }),
        bericht: z.string()
            .min(2, { message: msg("messageMin") })
            .max(2000, { message: msg("messageMax") }),
    });
}

export type ContactFormSchema = z.infer<ReturnType<typeof buildSchema>>;
export type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export interface ContactFormProps {
    /** Komt als "[source] " vóór het bericht in de mail (bijv. de slug van een landingspagina). */
    source?: string;
}

export function useContactForm({ source }: ContactFormProps) {
    const t = useTranslations("ContactForm");
    const rangeLabels = t.raw("ranges") as string[];
    const [status, setStatus] = useState<SubmitState>('idle');

    const formSchema = useMemo(() => buildSchema((key) => t(`errors.${key}`)), [t]);

    const form = useForm<ContactFormSchema>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            contactNumber: "",
            revenueRange: undefined,
            bericht: "",
        },
    })

    async function onSubmit(values: ContactFormSchema){
        setStatus('submitting');

        try {
            const response = await fetch('/api/contact-send-email', {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: values.name,
                    email: values.email,
                    mobileNumber: values.contactNumber,
                    revenueRange: values.revenueRange,
                    message: source ? `[${source}] ${values.bericht}` : values.bericht,
                }),
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong sending the form');
            }

            form.reset();
            setStatus('success');
        } catch (error) {
            console.error('Error sending the form:', error);
            setStatus('error');
        }
    }

    return {
        t,
        form,
        status,
        /** Opties van de omzetselect: vaste waarde plus label uit messages. */
        rangeOptions: revenueRanges.map((value, index) => ({ value, label: rangeLabels[index] ?? value })),
        /** Gebonden submit-handler voor <form onSubmit>. */
        submit: form.handleSubmit(onSubmit),
    };
}
