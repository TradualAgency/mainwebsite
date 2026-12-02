import type { ReactNode } from "react";
import type { HeroContent } from "@/content/service-pages/types";
import { cn } from "@/lib/utils";
import { Band, ConceptButton, SectionLabel } from "./primitives";

/**
 * Hero van een servicepagina (Figma 41:981): mono-label, de enige <h1> van de pagina (visueel
 * hc-h2), lede en één of twee knoppen, met rechts een illustratie van 520×420.
 *
 * - Met `illustration`: tekst max. 502px links, illustratie max. 520×420 rechts vanaf lg (tussen
 *   lg en ±1250px delen ze de breedte, de illustratie schaalt mee); daaronder gestapeld onder de
 *   tekst op w-full max-w-[520px] met dezelfde verhouding. Geef een SVG met
 *   viewBox="0 0 520 420" en className="size-full" mee; het vak bepaalt de maat.
 * - Met `aside` (casepagina, Figma 75:1281): zelfde plek rechts, max. 520px breed maar zonder vaste
 *   verhouding; het vak is zo hoog als de inhoud. Onder lg gestapeld onder de tekst. Wint van
 *   `illustration` als beide zijn meegegeven.
 * - Zonder beide (pijlerpagina's): één bredere tekstkolom.
 * Knoppen zijn onder sm volle breedte.
 */
export function PageHero({
  content,
  illustration,
  aside,
  id,
}: {
  content: HeroContent;
  illustration?: ReactNode;
  aside?: ReactNode;
  id?: string;
}) {
  // Eén vlag voor de tweekoloms opmaak; zonder `aside` is dit precies het oude gedrag.
  const hasSide = Boolean(aside || illustration);

  return (
    <Band
      tone="dark"
      id={id}
      innerClassName={cn(
        "flex flex-col gap-12 overflow-clip px-6 py-16 md:px-12 md:py-24",
        hasSide && "lg:flex-row lg:items-center lg:justify-between lg:gap-16"
      )}
    >
      <div className={cn("flex flex-col gap-6", hasSide ? "max-w-[640px] lg:min-w-0 lg:max-w-[502px] lg:flex-1" : "max-w-[860px]")}>
        <SectionLabel>{content.label}</SectionLabel>
        <h1 className="hc-h2 text-[var(--hc-fg)]">{content.title}</h1>
        <p className={cn("hc-body-l text-[var(--hc-fg-muted)]", !hasSide && "max-w-[680px]")}>{content.lede}</p>
        {/* sm:items-start zoals de CTAs-rij in Figma (41:988): anders rekt de primaire knop (41px)
            mee tot de hoogte van de omrande knop (43px). Met illustratie is de tekstkolom tussen lg
            en xl te smal voor twee lange labels (NL, of "Start with the Agentic Readiness Scan");
            daar staan de knoppen bewust onder elkaar, even breed (w-fit + stretch), in plaats van
            dat de tweede knop half willekeurig naar een nieuwe regel springt. Vanaf xl weer een rij. */}
        <div
          className={cn(
            "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start",
            hasSide && "lg:w-fit lg:flex-col lg:items-stretch xl:w-auto xl:flex-row xl:items-start"
          )}
        >
          <ConceptButton href={content.primaryCta.href} arrow>
            {content.primaryCta.label}
          </ConceptButton>
          {content.secondaryCta && (
            <ConceptButton href={content.secondaryCta.href} variant="secondary">
              {content.secondaryCta.label}
            </ConceptButton>
          )}
        </div>
      </div>
      {aside ? (
        <div className="relative w-full max-w-[520px] lg:min-w-0 lg:flex-1">{aside}</div>
      ) : (
        illustration && (
          <div className="relative aspect-[520/420] w-full max-w-[520px] lg:flex-1">{illustration}</div>
        )
      )}
    </Band>
  );
}
