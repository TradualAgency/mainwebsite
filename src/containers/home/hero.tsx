import type { HomeHero } from "@/content";
import { Band, ConceptButton, GridLines } from "@/components/v3/primitives";
import { RaceGlobe } from "./race-globe";

// Band 01 · Hero (Figma 15:597), met hero-idee J "Race globe" (Figma 47:720): wereldbol van
// stippen met de F1-circuits, plus gloed die de muis volgt.
export function Hero({ hero }: { hero: HomeHero }) {
  return (
    <Band
      tone="dark"
      innerClassName="flex flex-col items-center gap-8 overflow-clip px-6 pt-20 pb-16 text-center md:px-16 md:pt-32 md:pb-24"
    >
      <RaceGlobe circuits={hero.circuits} glowTop={335} glowHeight={620} />
      <GridLines />
      <h1 className="hc-display relative max-w-[940px] text-[var(--hc-fg)]">{hero.title}</h1>
      <p className="hc-body-l relative max-w-[660px] text-[var(--hc-fg-muted)]">{hero.intro}</p>
      <div className="relative flex flex-col items-center gap-3 sm:flex-row">
        <ConceptButton href={hero.primaryCta.href} arrow>
          {hero.primaryCta.label}
        </ConceptButton>
        <ConceptButton href={hero.secondaryCta.href} variant="secondary">
          {hero.secondaryCta.label}
        </ConceptButton>
      </div>
      <p className="hc-mono relative text-[var(--hc-fg-subtle)]">{hero.audience}</p>
    </Band>
  );
}
