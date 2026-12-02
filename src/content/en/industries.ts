import type { IndustryCopy, IndustryId } from "../types";
import { industryCopy as autoParts } from "./industry-pages/auto-parts";
import { industryCopy as b2bWholesale } from "./industry-pages/b2b-wholesale";
import { industryCopy as retailHomegoods } from "./industry-pages/retail-homegoods";
import { industryCopy as foodBeverage } from "./industry-pages/food-beverage";

// Het model is per sector hetzelfde (dezelfde vijf lagen, dezelfde diensten); wat
// verschilt is wáár het geld meestal weglekt. Daarom heeft elk record eigen symptomen,
// eigen werk en een eigen FAQ. De copy per sector staat in ./industry-pages/<slug>.ts; hier
// worden de vier weer samengevoegd voor nav, footer, sitemap, overzicht en getIndustryById.
export const industriesCopy: Record<IndustryId, IndustryCopy> = {
  "auto-parts": autoParts,
  "b2b-wholesale": b2bWholesale,
  "retail-homegoods": retailHomegoods,
  "food-beverage": foodBeverage,
};
