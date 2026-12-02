// Labels die op alle vier v3-sectorpagina's gelijk zijn (Figma "Industries", Auto & Parts 46:806).
// De sectorcopy zelf staat in ./<slug>.ts; src/content/industry-pages/detail.ts voegt alles samen.
//
// Sectielabels staan hier zonder nummer: de adapter zet er "01 — ", "02 — " … voor, in de volgorde
// van de banden. {name} = naam van de sector, {n} = stapnummer uit funnelStep ("01").

export const industryPageCommon = {
  hero: {
    // Mono-label boven de h1: "Industries — Auto & Parts".
    label: "Industries — {name}",
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "View all industries",
  },
  signals: {
    label: "Familiar?",
    title: "Signals we see in {name}.",
  },
  qualifier: {
    label: "Who this is for",
    title: "Is this you?",
    forYouLabel: "This is you if",
    notForYouLabel: "Not for you if",
  },
  fix: {
    label: "What we fix",
    title: "What we go after first",
  },
  approach: {
    label: "Where to start",
    title: "How we’d approach it.",
    intro: "Same route as always: measure first, then fix what demonstrably costs the most.",
    step: "Step {n}",
    // Achter het stapnummer van de auditkaart: "Step 01 · Start here".
    startHere: "Start here",
    link: "View service",
  },
  faq: {
    label: "FAQ",
    title: "What people in this sector ask us.",
  },
  cta: {
    primaryCta: "Request a Revenue Leak Audit",
    secondaryCta: "View all industries",
  },
};
