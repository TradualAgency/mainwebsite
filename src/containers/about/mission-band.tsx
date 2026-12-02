import type { AboutMissionContent } from "@/content/company-pages/about";
import { Band, SectionLabel } from "@/components/v3/primitives";

// "01 — Our mission" (Figma 98:870, mobiel 99:1122): label en de missie als grote tekst, max.
// 1000px breed. Mobiel in H3-maat (24px/1.2, 99:1126), vanaf md in H2-maat (98:874); hc-h3 en
// hc-h2 zijn klassen buiten @layer en laten zich niet per breakpoint wisselen, vandaar dezelfde
// waarden als utilities. Bewust een <p>: het is een uitspraak van twee zinnen, geen kop; het label
// noemt de sectie.
export function MissionBand({ content }: { content: AboutMissionContent }) {
  return (
    <Band tone="light" innerClassName="flex flex-col gap-4 px-6 pt-16 pb-12 md:gap-6 md:px-12 md:py-24">
      <SectionLabel>{content.label}</SectionLabel>
      <p className="max-w-[1000px] text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-[var(--hc-fg)] md:text-[clamp(2.125rem,1.6rem+2vw,3rem)] md:leading-[1.05] md:tracking-[-0.04em]">
        {content.text}
      </p>
    </Band>
  );
}
