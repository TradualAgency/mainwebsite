// Taalonafhankelijke data van de homepage: hrefs, beeldpaden, percentages, cijfers en de
// circuits op de racewereldbol. De tekst staat in src/content/{en,nl}/home.ts.

import type { HomeShared } from "../home-types";

const AUDIT_HREF = "/services/revenue-leak-audit";
const CALL_HREF = "/book-a-call";

// Ciao Bella: 3,6× meer omzet op hetzelfde advertentiebudget (proof strip én case).
const CIAO_BELLA_MULTIPLIER = { value: 3.6, suffix: "×" };

export const homeShared: HomeShared = {
  hero: { primaryHref: AUDIT_HREF, secondaryHref: CALL_HREF },

  // Eén bron voor het leak-dashboard (showcase) en de tabel "Five layers".
  leakLayers: [
    { index: "01", level: 60, impact: "high" },
    { index: "02", level: 38, impact: "medium" },
    { index: "03", level: 78, impact: "high" },
    { index: "04", level: 18, impact: "low" },
    { index: "05", level: 8, impact: "low" },
  ],

  showcase: { videoSrc: "/images/hero-loop-f1.mp4", videoPoster: "/images/v3/f1-poster.jpg" },

  proofStats: [CIAO_BELLA_MULTIPLIER, { value: 0, prefix: "€" }, { value: 5 }, { value: 1 }],

  whyTradual: { icons: ["/images/v3/icon-bolt.svg", "/images/v3/icon-gauge.svg", "/images/v3/icon-euro.svg"] },

  fiveLayers: { ctaHref: "/revenue-leak" },

  route: {
    steps: [
      { number: "01", href: AUDIT_HREF },
      { number: "02", href: "/services/stack-rebuild" },
      { number: "03", href: "/services/performance-layer" },
      { number: "04", href: "/services/agentic-readiness" },
    ],
    checkIcon: "/images/v3/check.svg",
    dashIcon: "/images/v3/dash.svg",
  },

  aiAgents: {
    ctaHref: "/services/agentic-readiness",
    bottomCtaHref: "/services/agentic-readiness",
    // Vaste waarden uit het schema.org-voorbeeld; naam en merk komen uit de copy.
    productSchema: { type: "Product", gtin13: "87·········", availability: "InStock", priceCurrency: "EUR" },
    segments: [
      { share: 46, tone: "gold" },
      { share: 32, tone: "subtle" },
      { share: 22, tone: "ember" },
    ],
  },

  cases: {
    ctaHref: "/our-work",
    items: [
      { value: CIAO_BELLA_MULTIPLIER, client: "Ciao Bella Fashion", href: "/our-work/ciaobella-fashion" },
      { value: { value: 120, prefix: "+", suffix: "%" }, client: "Plumelle", href: "/our-work/plumelle" },
      // TODO(figures): placeholder — replace with verified figure before launch
      { value: { value: 1, prefix: "<", suffix: "s" }, client: "Easseli", href: "/our-work/easseli-e-commerce-webshop" },
    ],
  },

  /** Drempel uit de intro van de zelftest: vanaf zoveel keer "nee" verwijzen we naar de audit. */
  selfTest: { blindSpotThreshold: 3, ctaHref: AUDIT_HREF },

  finalCta: { primaryHref: AUDIT_HREF, secondaryHref: CALL_HREF },

  // Circuits op de racewereldbol in de hero (Figma "Hero idea J — Race globe", node 47:720).
  // Coördinaten van de baan, lengte van een ronde in km. Namen zijn eigennamen en blijven gelijk.
  globeCircuits: [
    { name: "Zandvoort", country: "NL", lat: 52.389, lon: 4.541, km: 4.259, home: true },
    { name: "Spa-Francorchamps", country: "BE", lat: 50.437, lon: 5.971, km: 7.004 },
    { name: "Silverstone", country: "GB", lat: 52.073, lon: -1.015, km: 5.891 },
    { name: "Monza", country: "IT", lat: 45.616, lon: 9.281, km: 5.793 },
    { name: "Monaco", country: "MC", lat: 43.734, lon: 7.421, km: 3.337 },
    { name: "Barcelona", country: "ES", lat: 41.57, lon: 2.261, km: 4.657 },
    { name: "Red Bull Ring", country: "AT", lat: 47.22, lon: 14.765, km: 4.318 },
    { name: "Hungaroring", country: "HU", lat: 47.579, lon: 19.249, km: 4.381 },
    { name: "Baku", country: "AZ", lat: 40.373, lon: 49.853, km: 6.003 },
    { name: "Jeddah", country: "SA", lat: 21.632, lon: 39.104, km: 6.174 },
    { name: "Bahrain", country: "BH", lat: 26.032, lon: 50.511, km: 5.412 },
    { name: "Lusail", country: "QA", lat: 25.49, lon: 51.454, km: 5.419 },
    { name: "Yas Marina", country: "AE", lat: 24.467, lon: 54.603, km: 5.281 },
    { name: "Montréal", country: "CA", lat: 45.5, lon: -73.522, km: 4.361 },
    { name: "Miami", country: "US", lat: 25.958, lon: -80.239, km: 5.412 },
    { name: "Austin", country: "US", lat: 30.133, lon: -97.641, km: 5.513 },
    { name: "Las Vegas", country: "US", lat: 36.115, lon: -115.173, km: 6.201 },
    { name: "Mexico City", country: "MX", lat: 19.404, lon: -99.091, km: 4.304 },
    { name: "Interlagos", country: "BR", lat: -23.701, lon: -46.697, km: 4.309 },
  ],
};
