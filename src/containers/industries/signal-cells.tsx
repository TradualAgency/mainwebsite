import type { SignalsContent } from "@/content/industry-pages/types";
import { cn } from "@/lib/utils";
import { Band, CellGrid, SectionLabel } from "@/components/v3/primitives";

// "01 — Familiar?" (Figma 46:838): kop plus zes signalen in een raster met 1px lijnen. Onder md één
// kolom, vanaf md twee, vanaf lg drie (zoals in Figma, 3×2). Elke cel: goud mono-nummer en één zin.
//
// De eerste cel van elke rij heeft links 48px, gelijk met de kop (Figma 46:847); de andere 32px.
// Welke cel "eerste van de rij" is hangt van het aantal kolommen af, dus de klasse wordt per index
// gekozen (letterlijke strings, zodat Tailwind ze ziet).
//
// De kop is SectionHeader met één verschil: de kolom is 760px breed zoals de H2 in Figma (46:844),
// niet 720px. "Signals we see in B2B & Wholesale." en "… Food & Beverage." staan in Figma op één
// regel en passen niet in 720px. SectionHeader (v3-primitive) heeft geen breedte-prop, dus de
// opmaak staat hier; houd padding en typografie gelijk aan SectionHeader.
function leftPadding(index: number) {
  return cn(index % 2 === 0 ? "md:pl-12" : "md:pl-8", index % 3 === 0 ? "lg:pl-12" : "lg:pl-8");
}

export function SignalCells({
  content,
  tone = "light",
  id,
}: {
  content: SignalsContent;
  tone?: "dark" | "light";
  id?: string;
}) {
  return (
    <Band tone={tone} id={id}>
      <div className="flex flex-col gap-4 px-6 pt-16 pb-12 md:px-12 md:pt-24 md:pb-16">
        <div className="flex max-w-[760px] flex-col gap-4">
          <SectionLabel>{content.label}</SectionLabel>
          <h2 className="hc-h2 text-[var(--hc-fg)]">{content.title}</h2>
        </div>
      </div>
      <CellGrid className="md:grid-cols-2 lg:grid-cols-3">
        {content.signals.map((signal, index) => (
          <div
            key={signal}
            className={cn("flex flex-col gap-4 bg-[var(--hc-bg)] pt-8 pr-6 pb-12 pl-6 md:pr-8", leftPadding(index))}
          >
            <p className="hc-mono-label text-[var(--hc-gold)]">{String(index + 1).padStart(2, "0")}</p>
            <p className="hc-h4 text-[var(--hc-fg)]">{signal}</p>
          </div>
        ))}
      </CellGrid>
    </Band>
  );
}
