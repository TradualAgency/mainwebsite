// Copy van /contact (Engels), letterlijk uit Figma "Contact — desktop" (105:1009), met deze
// afwijkingen (beslissingen van de eigenaar):
// - Boekingsbanner: Figma belooft "an instant confirmation with a Google Meet link". De
//   bevestigingsmail bevat de Meet-link alleen als booking.meetUrl (src/content/booking.ts) gevuld
//   is; zolang dat leeg is zegt de mail dat de link volgt. De tekst zegt daarom hetzelfde als de
//   boekpagina. Komt er een vaste meetUrl, dan kan de oorspronkelijke zin terug.
// - "Next step": geen aantal diensten en geen "speak in person" (mailen is geen gesprek).
// - Metadata komt ongewijzigd uit de oude next-intl-namespace ContactPage.metadata.
// De formulierteksten (labels, placeholders, fouten, succes) staan in messages/{en,nl}/about.json
// onder ContactForm: het formulier wordt ook op de landingspagina's gebruikt. Hrefs en het
// e-mailadres staan in src/content/shared/company-pages/contact.ts.

import type { CtaCopy } from "../../service-pages/types";

export const contactPageCopy = {
  metadata: {
    title: "Contact",
    description:
      "Get in touch with Tradual. Tell us about your store and we'll get back to you within one working day.",
  },

  // Hero met formulierkaart (Figma 105:1023).
  hero: {
    label: "Contact",
    title: "Let's find out where your revenue leaks.",
    lede: "A question or a brief? Send a message and we reply within a working day.",
    booking: {
      text: "Prefer to pick a time right away? You get an instant confirmation, no waiting for a reply. The Google Meet link follows before the call.",
      link: "Book an intro call",
    },
    direct: {
      emailLabel: "Email",
      responseLabel: "Response",
      responseValue: "Within one working day",
    },
    formLabel: "Send a message",
  },

  // "01 — What we look at" (Figma 105:1053).
  lookAt: {
    label: "01 — What we look at",
    title: "What we look at",
    cells: [
      {
        eyebrow: "Performance",
        statement:
          "Faster load times, better tracking, and a more stable Shopify base immediately return more from the same traffic.",
        source: "Tradual infrastructure",
      },
      {
        eyebrow: "Shopify",
        statement:
          "We look at the full store: checkout, data, apps, performance, and the technical choices that make growth possible.",
        source: "E-commerce stack",
      },
    ],
  },

  // "Next step" (Figma 105:1123): slot-CTA zonder label.
  cta: {
    title: "Prefer to see what we do first?",
    intro: "View the services and how they work, or email us directly.",
    primaryCta: "Email us directly",
    secondaryCta: "View services",
  } satisfies CtaCopy,
};
