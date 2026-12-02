// Copy van de sectorpagina /industries/retail-homegoods (Engels). De IndustryCopy is letterlijk verhuisd uit
// src/content/en/industries.ts, dat de vier sectoren weer samenvoegt tot industriesCopy (nav, footer,
// sitemap en overzicht lezen die). Labels die op alle sectorpagina's gelijk zijn staan in ./common.ts.

import type { IndustryCopy } from "../../types";

export const industryCopy: IndustryCopy = {
  name: "Retail & Homegoods",
  seoTitle: "Shopify for Retail & Homegoods Brands",
  navDescription: "Large catalogs, variants and configurators, served fast enough to keep browsers buying.",
  oneLiner:
    "Wide catalogs, heavy imagery and a longer consideration cycle, all carried by a mobile page that has to stay fast.",
  heroTitle: "The image that sells the product is the same image that loses the sale.",
  heroLede:
    "Homegoods sells on visuals, and visuals are the heaviest thing on your page. Add a wide catalog, variant-rich products, configurators and a consideration cycle measured in weeks, and the gap between what traffic should produce and what arrives gets wide.",
  symptoms: [
    "Product imagery and galleries dominate your page weight on mobile",
    "Collection pages with many variants and swatches are slow to become usable",
    "A configurator or room planner runs as a third-party script on every page",
    "Buyers return several times before ordering, and you can’t see it in your data",
    "Delivery options for bulky items are decided too late in the checkout",
    "Wishlist, comparison and review apps were all added and never removed",
  ],
  forWho: [
    "Your catalog is wide, variant-rich, and still growing",
    "Mobile is the majority of your traffic and the minority of your revenue",
    "You spend real money on traffic that lands on heavy category pages",
  ],
  notForWho: [
    "You sell a small curated range and your pages already load fast: your leak is probably in checkout or tracking",
  ],
  whatWeDo: [
    "Get imagery to the browser at the size and format it actually needs",
    "Rebuild collection, filter and swatch pages so wide catalogs stay usable",
    "Take configurators and planners out of the blocking render path",
    "Surface delivery reality for bulky items before the last checkout step",
    "Clean up the wishlist, comparison and review apps that all load together",
    "Tracking that survives a consideration cycle spread over several visits",
  ],
  band: {
    alt: "Furniture and homegoods showroom interior in low evening light",
    statement: "A buyer who comes back four times pays the load-time tax four times.",
  },
  faq: [
    {
      question: "We can’t compromise on image quality. Is that negotiable?",
      answer:
        "No, and it doesn’t have to be. Most homegoods stores ship images several times larger than the space they’re displayed in. Fixing that is invisible to the buyer and very visible in the load time.",
    },
    {
      question: "Our configurator is core to the product. Can it stay?",
      answer:
        "Usually yes. The question is whether it has to load on pages where nobody uses it, which is where most of its cost sits.",
    },
    {
      question: "Buyers take weeks to decide. Does speed even matter?",
      answer:
        "It matters more, not less. A long consideration cycle means more visits per order, and every visit pays the load-time tax again.",
    },
  ],
  cta: {
    heading: "Find out what your pages weigh you.",
    body: "The Revenue Leak Audit measures speed, catalog architecture and checkout on your store, and puts a monthly number on it.",
  },
};

// Tekst in de hero-illustratie (src/containers/industries/retail-homegoods/illustration.tsx, Figma 46:1303):
// paginagewicht op mobiel voor en na, opgesplitst in beelden, scripts en apps. Labels in gewone
// schrijfwijze; de illustratie zet de mono-labels zelf in hoofdletters. Het type volgt automatisch (zie
// hieronder) en de NL-versie moet dezelfde vorm hebben, anders faalt de typecheck.
export const illustrationCopy = {
  title: "Page weight on mobile",
  before: "Before",
  after: "After",
  legend: {
    images: "Images",
    scripts: "Scripts",
    apps: "Apps",
  },
  caption: "Same image, right size",
};

export type IllustrationCopy = typeof illustrationCopy;
