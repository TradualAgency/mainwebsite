import type { StatementContent } from "@/content/industry-pages/types";
import { Band } from "@/components/v3/primitives";

// Statementband (Figma 46:894): alleen tekst, geen beeld. Gouden mono-label met de sectornaam en
// een gecentreerde zin van max. 860px in hc-h2. De zin is visueel een kop maar inhoudelijk een
// uitspraak, dus een <p>: zo blijft de koppenstructuur (h1 → h2 per sectie) schoon. Hoogte volgt
// de inhoud.
export function StatementBand({
  content,
  tone = "dark",
  id,
}: {
  content: StatementContent;
  tone?: "dark" | "light";
  id?: string;
}) {
  return (
    <Band
      tone={tone}
      id={id}
      innerClassName="flex flex-col items-center gap-6 px-6 py-20 text-center md:px-12 md:py-32"
    >
      <p className="hc-mono-label text-[var(--hc-gold)]">{content.label}</p>
      <p className="hc-h2 max-w-[860px] text-[var(--hc-fg)]">{content.statement}</p>
    </Band>
  );
}
