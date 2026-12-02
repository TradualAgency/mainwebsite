// Content van /contact (Figma "Contact — desktop" 105:1009, mobiel 106:1060): hero met
// formulierkaart, "What we look at" en de slot-CTA "Next step". Importeer rechtstreeks: niet via
// src/content/index.ts. Clientcomponenten importeren hier alleen types uit (`import type`).
//
// Waar de data vandaan komt:
// - paginatekst: src/content/{en,nl}/company-pages/contact.ts;
// - formulierteksten: messages/{en,nl}/about.json, namespace ContactForm (gedeeld met de
//   landingspagina's);
// - hrefs en het e-mailadres (site.email.general): src/content/shared/company-pages/contact.ts.

import type { Locale } from "@/i18n/routing";
import type { CtaContent, PageLink } from "../service-pages/types";
import { mergeCta, requiredLink } from "../service-pages/merge";
import { contactPageCopy as en } from "../en/company-pages/contact";
import { contactPageCopy as nl } from "../nl/company-pages/contact";
import { CONTACT_EMAIL, CONTACT_MAILTO, contactShared } from "../shared/company-pages/contact";

const copy = { en, nl } as const;

/** Rijen onder de boekingsbanner (Figma 105:1185): e-mailadres en reactietijd. */
export type ContactDirectContent = {
  emailLabel: string;
  email: string;
  mailto: string;
  responseLabel: string;
  responseValue: string;
};

/** Hero met formulierkaart (Figma 105:1023). Bevat de enige <h1> van de pagina. */
export type ContactHeroContent = {
  label: string;
  title: string;
  lede: string;
  /** Boekingsbanner (105:1179): tekst plus pijllink naar /book-a-call. */
  booking: { text: string; link: PageLink };
  direct: ContactDirectContent;
  /** Mono-kop van de formulierkaart (105:1193). */
  formLabel: string;
};

/** Eén cel van "What we look at" (105:1228): gouden label, uitspraak en bron. */
export type ContactLookAtCell = { eyebrow: string; statement: string; source: string };

export type ContactLookAtContent = { label: string; title: string; cells: ContactLookAtCell[] };

export type ContactPage = {
  metadata: { title: string; description: string };
  hero: ContactHeroContent;
  lookAt: ContactLookAtContent;
  cta: CtaContent;
};

export function getContactPage(locale: Locale): ContactPage {
  const c = copy[locale] ?? copy.en;
  const s = contactShared;
  const where = `contact/${locale}`;

  return {
    metadata: c.metadata,
    hero: {
      label: c.hero.label,
      title: c.hero.title,
      lede: c.hero.lede,
      booking: {
        text: c.hero.booking.text,
        link: requiredLink(c.hero.booking.link, s.bookingHref, `${where}: hero.booking.link`),
      },
      direct: { ...c.hero.direct, email: CONTACT_EMAIL, mailto: CONTACT_MAILTO },
      formLabel: c.hero.formLabel,
    },
    lookAt: c.lookAt,
    cta: mergeCta(c.cta, s.cta, `${where}: cta`),
  };
}
