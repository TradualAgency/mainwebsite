'use client'

// Oorspronkelijke weergave van het contactformulier (landingspagina's, contact-form-section).
// De logica (schema, versturen, status) zit in ./use-contact-form.ts; /contact gebruikt dezelfde
// hook met de v3-weergave in ./contact-form-v3.tsx. Opmaak en gedrag hier bewust ongewijzigd.

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input"
import { site } from "@/content/site";
import { useContactForm, type ContactFormProps } from "./use-contact-form";

export default function ContactForm({ source }: ContactFormProps) {
    const { t, form, status, rangeOptions, submit } = useContactForm({ source });

    if (status === 'success') {
        return (
            <div className="text-surface">
                <p className="font-heading text-[10px] uppercase tracking-[0.14em] text-accent mb-3">{t("success.eyebrow")}</p>
                <h3 className="font-heading text-2xl mb-3">{t("success.heading")}</h3>
                <p className="text-surface/70 leading-relaxed">
                    {t("success.body")}
                </p>
            </div>
        );
    }

    return(
            <Form {...form}>
                <form onSubmit={submit} className="space-y-7 text-surface">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="font-heading text-[10px] uppercase tracking-[0.14em] text-accent">{t("fields.name.label")}</FormLabel>
                                <FormControl>
                                    <Input className="h-12 border-surface/20 bg-surface/5 text-surface placeholder:text-surface/40 focus-visible:border-accent focus-visible:ring-accent/30" placeholder="" {...field} />
                                </FormControl>
                                <FormDescription className="text-surface/50">
                                    {t("fields.name.description")}
                                </FormDescription>
                                <FormMessage className="text-red-300" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="font-heading text-[10px] uppercase tracking-[0.14em] text-accent">{t("fields.email.label")}</FormLabel>
                                <FormControl>
                                    <Input className="h-12 border-surface/20 bg-surface/5 text-surface placeholder:text-surface/40 focus-visible:border-accent focus-visible:ring-accent/30" placeholder="" {...field} />
                                </FormControl>
                                <FormDescription className="text-surface/50">
                                    {t("fields.email.description")}
                                </FormDescription>
                                <FormMessage className="text-red-300" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="contactNumber"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="font-heading text-[10px] uppercase tracking-[0.14em] text-accent">{t("fields.phone.label")}</FormLabel>
                                <FormControl>
                                    <Input className="h-12 border-surface/20 bg-surface/5 text-surface placeholder:text-surface/40 focus-visible:border-accent focus-visible:ring-accent/30" placeholder="" {...field} />
                                </FormControl>
                                <FormDescription className="text-surface/50">
                                    {t("fields.phone.description")}
                                </FormDescription>
                                <FormMessage className="text-red-300" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="revenueRange"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="font-heading text-[10px] uppercase tracking-[0.14em] text-accent">{t("fields.revenue.label")}</FormLabel>
                                <FormControl>
                                    <select
                                        className="h-12 w-full border border-surface/20 bg-surface/5 text-surface px-3 rounded-md focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                                        value={field.value ?? ""}
                                        onChange={field.onChange}
                                        onBlur={field.onBlur}
                                        name={field.name}
                                    >
                                        <option value="" disabled className="text-primary">{t("fields.revenue.placeholder")}</option>
                                        {rangeOptions.map((option) => (
                                            <option key={option.value} value={option.value} className="text-primary">
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </FormControl>
                                <FormDescription className="text-surface/50">
                                    {t("fields.revenue.description")}
                                </FormDescription>
                                <FormMessage className="text-red-300" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="bericht"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="font-heading text-[10px] uppercase tracking-[0.14em] text-accent">{t("fields.message.label")}</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder=""
                                        className="min-h-32 resize-none border-surface/20 bg-surface/5 text-surface placeholder:text-surface/40 focus-visible:border-accent focus-visible:ring-accent/30"
                                        {...field}
                                    />
                                </FormControl>
                                <FormDescription className="text-surface/50">
                                    {t("fields.message.description")}
                                </FormDescription>
                                <FormMessage className="text-red-300" />
                            </FormItem>
                        )}
                    />
                    {status === 'error' && (
                        <p className="text-red-300 text-sm">
                            {t.rich("error", {
                                email: site.email.general,
                                link: (chunks) => (
                                    <a href={`mailto:${site.email.general}`} className="underline">{chunks}</a>
                                ),
                            })}
                        </p>
                    )}
                    <Button className="bg-accent text-primary hover:bg-accent/90" variant="default" size="lg" type="submit" disabled={status === 'submitting'}>
                        {status === 'submitting' ? t("submitting") : t("submit")}
                    </Button>
                </form>
            </Form>
    )
}
