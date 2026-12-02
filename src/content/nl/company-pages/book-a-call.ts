// Copy van /book-a-call (Nederlands). Zelfde vorm als de Engelse copy (typeof), dus een ontbrekende
// key is een compileerfout. Overgenomen uit messages/nl/booking.json (BookCallPage); nieuw vertaald
// zijn alleen de sectielabels en kop boven de widget ("01 — Wat je kunt verwachten", "02 — Boeken",
// "Kies een moment van {minutes} minuten"). Metadata ongewijzigd uit BookCallPage.metadata.

import type { bookACallPageCopy as en } from "../../en/company-pages/book-a-call";

export const bookACallPageCopy: typeof en = {
  metadata: {
    title: "Plan een gesprek",
    description:
      "Kies een kennismaking van 30 minuten op een moment dat jou uitkomt. Ontvang een bevestiging en agenda-bestand per mail en vóór het gesprek een Google Meet-link.",
  },

  hero: {
    label: "Kennismaking",
    title: "Kies een moment. Het staat meteen vast.",
    lede: "Kies hieronder een moment van {minutes} minuten. Je bevestiging en agenda-bestand ontvang je per mail. De Google Meet-link krijg je vóór het gesprek. Neem je webshop en je cijfers mee; wij nemen de vragen mee.",
  },

  expect: {
    label: "01 — Wat je kunt verwachten",
    title: "Wat je kunt verwachten",
    steps: [
      { title: "Kies een moment", body: "Kies een dag en tijd die jou uitkomt." },
      {
        title: "Direct bevestigd",
        body: "Zodra je bevestigt, staat de bevestiging in je inbox. Geen heen-en-weer, geen wachten op antwoord.",
      },
      {
        title: "Kennismaken via Google Meet",
        body: "Zet de afspraak in je agenda met het bijgevoegde bestand. De Google Meet-link krijg je vóór het gesprek. Dertig minuten, één engineer, meteen ter zake.",
      },
    ],
  },

  book: {
    label: "02 — Boeken",
    title: "Kies een moment van {minutes} minuten",
  },

  fallback: {
    label: "Liever anders?",
    title: "Liever eerst schrijven?",
    intro: "Stuur een bericht via het contactformulier of mail ons direct. Je hoort binnen één werkdag van ons.",
    primaryCta: "Naar het contactformulier",
    secondaryCta: "Mail ons direct",
  },
};
