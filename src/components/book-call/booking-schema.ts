import { z } from "zod";

// Formulierschema van de boekingswidget, gedeeld door de landingsweergave (booking-form.tsx) en de
// v3-weergave op /book-a-call (v3-booking-form.tsx). Als factory, zodat de foutmeldingen uit de
// actieve taal komen (zelfde patroon als het contactformulier). De server (/api/booking) valideert
// dezelfde grenzen nog een keer.

export type BookingErrorKey = "nameMin" | "nameMax" | "email" | "companyMax" | "notesMax";

export function buildBookingSchema(msg: (key: BookingErrorKey) => string) {
  return z.object({
    name: z.string().trim().min(2, { message: msg("nameMin") }).max(80, { message: msg("nameMax") }),
    email: z.string().trim().email({ message: msg("email") }).max(254, { message: msg("email") }),
    company: z.string().trim().max(120, { message: msg("companyMax") }),
    notes: z.string().trim().max(1000, { message: msg("notesMax") }),
    // Honeypot: mensen zien dit veld niet, dus het moet leeg blijven.
    website: z.string().max(0),
  });
}

export type BookingFormValues = z.infer<ReturnType<typeof buildBookingSchema>>;

export const bookingFormDefaults: BookingFormValues = { name: "", email: "", company: "", notes: "", website: "" };
