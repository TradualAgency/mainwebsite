// Extra copy voor /services/agentic-readiness/ai-agents (Engels) die de v3-opbouw nodig heeft en
// die niet in de pijler-copy staat. Alle andere tekst (hero, agents, voor wie, werkwijze, FAQ,
// doorlinken, CTA) komt uit src/content/en/pillars/ai-agents.ts via getPillarById.

export const aiAgentsCopy = {
  // Mono-labels boven hero en secties, genummerd zoals op de andere v3-servicepagina's
  // (src/content/en/service-pages/stack-rebuild.ts). De koppen zelf komen uit pillar.sections.
  labels: {
    hero: "Agentic Readiness — AI Agents",
    agents: "01 — Four agents",
    qualifier: "02 — Who it’s for",
    steps: "03 — How it works",
    faq: "04 — FAQ",
    related: "05 — Agentic Readiness",
  },
  // Kolomlabels boven forWho / notForWho (QualifierCells).
  qualifier: {
    forYou: "For you if",
    notForYou: "Not for you if",
  },
  // Tekstlink onder de kaarten in "The other side of agents". Was messages ServiceDetail.
  // agentic-readiness.pillars.link; {name} = naam van de pijler of dienst.
  related: {
    link: "View {name}",
  },
};
