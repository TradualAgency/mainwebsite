// Taalonafhankelijke data van /about (Figma "About — desktop" 98:776, mobiel 99:810): knopdoelen,
// de volgorde van de key/value-kaart in de hero en de twee beelden. De tekst staat in
// src/content/{en,nl}/company-pages/about.ts; samenvoegen via getAboutPage
// (src/content/company-pages/about.ts).

import type { HeroShared } from "../../service-pages/types";
import { CALL_HREF } from "../service-pages/links";
import { OUR_WORK_HREF } from "../work-pages/our-work";

/** Rijen van de kaart "Tradual — how we work" in de hero (Figma 98:1012), in deze volgorde. */
export const HOW_WE_WORK_ROWS = ["company", "team", "contact", "engagements", "reporting"] as const;

export type HowWeWorkRowId = (typeof HOW_WE_WORK_ROWS)[number];

/** Een lokaal beeld met zijn echte afmetingen (bepaalt de verhouding op de pagina). */
export type AboutImageShared = { src: string; width: number; height: number };

export const aboutShared = {
  // Hero (Figma 98:790): "Book an intro call" en "View our work".
  hero: { primaryHref: CALL_HREF, secondaryHref: OUR_WORK_HREF },
  // De mobiele kaart (99:1104) laat de rij "Company" weg; de overige rijen houden de desktoptekst.
  hiddenOnMobile: ["company"],
  // Dezelfde bestanden als de beelden "the-start" en "team" in Figma (byte voor byte vergeleken).
  images: {
    origin: { src: "/images/the-start.png", width: 1456, height: 816 },
    team: { src: "/images/over-ons-img.png", width: 1536, height: 1024 },
  },
} satisfies {
  hero: HeroShared;
  hiddenOnMobile: readonly HowWeWorkRowId[];
  images: Record<"origin" | "team", AboutImageShared>;
};
