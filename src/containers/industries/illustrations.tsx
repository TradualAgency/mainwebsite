import type { IndustryIllustrationSlot } from "@/content/industry-pages/types";
import { AutoPartsIllustration, illustrationReady as autoPartsReady } from "./auto-parts/illustration";
import { B2bWholesaleIllustration, illustrationReady as b2bWholesaleReady } from "./b2b-wholesale/illustration";
import {
  RetailHomegoodsIllustration,
  illustrationReady as retailHomegoodsReady,
} from "./retail-homegoods/illustration";
import { FoodBeverageIllustration, illustrationReady as foodBeverageReady } from "./food-beverage/illustration";

// Koppelt elke sector aan zijn hero-illustratie (src/containers/industries/<slug>/illustration.tsx)
// en geeft die de illustratiecopy van die sector. Geeft undefined zolang de illustratie van een
// sector nog niet af is (illustrationReady = false): PageHero toont dan zijn tekstkolom zonder leeg
// vak rechts.
export function industryIllustration(slot: IndustryIllustrationSlot): React.ReactNode | undefined {
  switch (slot.id) {
    case "auto-parts":
      return autoPartsReady ? <AutoPartsIllustration content={slot.content} /> : undefined;
    case "b2b-wholesale":
      return b2bWholesaleReady ? <B2bWholesaleIllustration content={slot.content} /> : undefined;
    case "retail-homegoods":
      return retailHomegoodsReady ? <RetailHomegoodsIllustration content={slot.content} /> : undefined;
    case "food-beverage":
      return foodBeverageReady ? <FoodBeverageIllustration content={slot.content} /> : undefined;
  }
}
