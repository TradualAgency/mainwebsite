// Copy van /book-a-call (Engels), letterlijk uit Figma "Book a call — desktop" (108:1109), met deze
// afwijkingen:
// - {minutes} in hero.lede en book.title wordt gevuld met booking.slotMinutes (src/content/booking.ts),
//   zodat de duur maar op één plek staat. "Thirty minutes" in de derde stap blijft uitgeschreven.
// - Metadata komt ongewijzigd uit de oude next-intl-namespace BookCallPage.metadata.
// De teksten in de boekingswidget zelf staan in messages/*/booking.json (BookCallPage.widget): die
// widget draait ook op de landingspagina's. Hrefs staan in src/content/shared/company-pages/book-a-call.ts.

import type { CtaCopy, StepsCopy } from "../../service-pages/types";

export const bookACallPageCopy = {
  metadata: {
    title: "Book an intro call",
    description:
      "Pick a 30-minute intro call that suits you. Receive a confirmation and calendar file by email, and a Google Meet link before the call.",
  },

  // Hero (Figma 108:1123): geen knoppen, de widget staat direct op de pagina.
  hero: {
    label: "Intro call",
    title: "Pick a moment. It's booked right away.",
    lede: "Choose a {minutes}-minute slot below. Your confirmation and calendar file arrive by email. You'll receive a Google Meet link before the call. Bring your store and your numbers; we'll bring the questions.",
  },

  // "What to expect" (Figma 108:1270).
  expect: {
    label: "01 — What to expect",
    title: "What to expect",
    steps: [
      { title: "Pick a slot", body: "Choose a day and time that suits you." },
      {
        title: "Instant confirmation",
        body: "Your confirmation lands in your inbox the moment you confirm. No back-and-forth, no waiting for a reply.",
      },
      {
        title: "Meet via Google Meet",
        body: "Add the call to your calendar using the attached file. You'll receive the Google Meet link before we meet. Thirty minutes, one engineer, straight to the point.",
      },
    ],
  } satisfies StepsCopy,

  // Kop boven de widget (Figma 108:1155).
  book: {
    label: "02 — Book",
    title: "Choose a {minutes}-minute slot",
  },

  // "Prefer another way?" (Figma 108:1223).
  fallback: {
    label: "Prefer another way?",
    title: "Rather write first?",
    intro: "Send a message through the contact form or email us directly. You'll hear back within one working day.",
    primaryCta: "Go to the contact form",
    secondaryCta: "Email us directly",
  } satisfies CtaCopy,
};
