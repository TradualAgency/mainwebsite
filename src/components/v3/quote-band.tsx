import { Band } from "./primitives";

// Citaatband (Figma 75:919 op het overzicht, 79:976 op de casepagina; mobiel 81:934): label, dan
// een gouden lijn van 2px naast citaat en naam. Desktop 112px boven en onder, mobiel 48px.

// Dubbele aanhalingstekens (recht, krul, laag, guillemets) mogen altijd weg aan de randen.
const DOUBLE_QUOTES = /^["“”„«»\s]+|["“”„«»\s]+$/g;
// Enkele alleen als ze aan beide kanten staan: een apostrof aan het eind ("the kids'") hoort bij de tekst.
const SINGLE_WRAPPED = /^['‘’‚‹›]\s*([\s\S]*?)\s*['‘’‚‹›]$/;

/** Haalt omringende aanhalingstekens weg (recht of typografisch) en zet er typografische omheen. */
export function normaliseQuote(text: string): string {
  let inner = text.trim().replace(DOUBLE_QUOTES, "");
  const single = inner.match(SINGLE_WRAPPED);
  if (single) inner = single[1].replace(DOUBLE_QUOTES, "");
  return `“${inner}”`;
}

export function QuoteBand({
  label,
  text,
  attribution,
  id,
}: {
  label: string;
  text: string;
  attribution?: string;
  id?: string;
}) {
  return (
    <Band tone="dark" id={id} innerClassName="flex flex-col gap-6 px-6 py-12 md:px-12 md:py-[112px]">
      {/* Label in goud zonder blokje ervoor (Figma 75:921 en 79:978), anders dan de sectielabels. */}
      <p className="hc-mono-label text-[var(--hc-gold)]">{label}</p>
      {/* Gouden lijn (Figma 77:991) als linkerrand van de figure, dus even hoog als citaat plus naam.
          blockquote en figcaption zijn directe kinderen, zoals HTML dat voor figcaption eist. */}
      <figure className="flex flex-col gap-4 border-l-2 border-[var(--hc-gold)] pl-4 md:gap-6 md:pl-8">
        <blockquote className="max-w-[900px]">
          <p className="text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.25] font-medium tracking-[-0.02em] text-[var(--hc-fg)]">
            {normaliseQuote(text)}
          </p>
        </blockquote>
        {attribution && <figcaption className="hc-mono-label max-w-[900px] text-[var(--hc-gold)]">{attribution}</figcaption>}
      </figure>
    </Band>
  );
}
