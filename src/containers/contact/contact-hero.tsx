import type { ContactHeroContent } from "@/content/company-pages/contact";
import { ArrowLink, Band, SectionLabel } from "@/components/v3/primitives";
import { ContactFormV3 } from "@/components/contact-form/contact-form-v3";

// Hero met formulierkaart (Figma 105:1023, mobiel 106:1067). Geen PageHero: die heeft verplichte
// knoppen en centreert de rechterkolom, hier staan een boekingsbanner en contactrijen links en
// begint de kaart bovenaan. Typografie, padding en de enige <h1> zijn gelijk aan PageHero.
//
// Indeling via een raster, zodat de DOM-volgorde (en dus de tabvolgorde) overal tekst → formulier
// → contactrijen is:
// - mobiel (106:1067): alles onder elkaar, de rijen EMAIL/RESPONSE onder het formulier;
// - vanaf lg (105:1024): twee kolommen, links tekst met daaronder de rijen, rechts de kaart over
//   beide rijen. Twee gelijke kolommen met 64px ertussen, zoals Figma (beide flex-1); onder lg
//   max. 640px breed.
export function ContactHero({ content }: { content: ContactHeroContent }) {
  return (
    <Band
      tone="dark"
      innerClassName="grid gap-12 overflow-clip px-6 py-16 md:px-12 md:py-24 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-6"
    >
      {/* Copy (105:1025) */}
      <div className="flex max-w-[640px] flex-col gap-6 lg:max-w-none lg:col-start-1 lg:row-start-1">
        <SectionLabel>{content.label}</SectionLabel>
        <h1 className="hc-h2 text-[var(--hc-fg)]">{content.title}</h1>
        <p className="hc-body-l text-[var(--hc-fg-muted)]">{content.lede}</p>
        {/* Boekingsbanner (105:1179) */}
        <div className="flex flex-col gap-3 rounded-xl border border-[var(--hc-gold)] bg-[var(--hc-bg-100)] p-4 md:px-6 md:py-5">
          <p className="hc-body-s text-[var(--hc-fg-muted)]">{content.booking.text}</p>
          <div>
            <ArrowLink href={content.booking.link.href}>{content.booking.link.label}</ArrowLink>
          </div>
        </div>
      </div>

      {/* Formulierkaart (105:1192) */}
      <div className="flex w-full max-w-[640px] flex-col gap-5 rounded-xl lg:max-w-none border border-[var(--hc-border)] bg-[var(--hc-bg-100)] px-4 py-6 md:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        <SectionLabel>{content.formLabel}</SectionLabel>
        <ContactFormV3 />
      </div>

      {/* Contactrijen (105:1185) */}
      <dl className="flex max-w-[640px] flex-col lg:max-w-none lg:col-start-1 lg:row-start-2 lg:self-start">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--hc-border)] py-3">
          <dt className="hc-mono-label text-[var(--hc-fg-subtle)]">{content.direct.emailLabel}</dt>
          <dd className="hc-mono min-w-0 text-right break-words text-[var(--hc-fg)]">
            <a href={content.direct.mailto} className="hover:underline hover:underline-offset-4">
              {content.direct.email}
            </a>
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 border-b border-[var(--hc-border)] py-3">
          <dt className="hc-mono-label text-[var(--hc-fg-subtle)]">{content.direct.responseLabel}</dt>
          <dd className="hc-mono min-w-0 text-right text-[var(--hc-fg)]">{content.direct.responseValue}</dd>
        </div>
      </dl>
    </Band>
  );
}
