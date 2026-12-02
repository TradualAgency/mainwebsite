// Content van /book-a-call (Figma "Book a call — desktop" 108:1109, mobiel 109:1181): hero, "What to
// expect", de kop boven de boekingswidget en "Prefer another way?". Importeer rechtstreeks: niet via
// src/content/index.ts.
//
// Waar de data vandaan komt:
// - tekst: src/content/{en,nl}/company-pages/book-a-call.ts;
// - hrefs en de auditbron: src/content/shared/company-pages/book-a-call.ts;
// - de duur ({minutes}): booking.slotMinutes in src/content/booking.ts;
// - teksten ín de widget (kalender, formulier, bevestiging): messages/*/booking.json, BookCallPage.widget,
//   omdat dezelfde widget ook op de landingspagina's draait.

import type { Locale } from "@/i18n/routing";
import { fillTemplate } from "@/lib/fill-template";
import { booking } from "../booking";
import type { CtaContent, StepsContent } from "../service-pages/types";
import { mergeCta } from "../service-pages/merge";
import { bookACallPageCopy as en } from "../en/company-pages/book-a-call";
import { bookACallPageCopy as nl } from "../nl/company-pages/book-a-call";
import { bookACallShared } from "../shared/company-pages/book-a-call";

const copy = { en, nl } as const;

/** Hero zonder knoppen (Figma 108:1123): de widget staat verderop op dezelfde pagina. */
export type BookACallHero = { label: string; title: string; lede: string };

/** Kop boven de widget (Figma 108:1155). */
export type BookACallBook = { label: string; title: string };

export type BookACallPage = {
  metadata: { title: string; description: string };
  hero: BookACallHero;
  expect: StepsContent;
  book: BookACallBook;
  fallback: CtaContent;
};

export function getBookACallPage(locale: Locale): BookACallPage {
  const c = copy[locale] ?? copy.en;
  const minutes = { minutes: booking.slotMinutes };

  return {
    metadata: c.metadata,
    hero: { ...c.hero, lede: fillTemplate(c.hero.lede, minutes) },
    expect: c.expect,
    book: { label: c.book.label, title: fillTemplate(c.book.title, minutes) },
    fallback: mergeCta(c.fallback, bookACallShared.fallback, `book-a-call/${locale}: fallback`),
  };
}
