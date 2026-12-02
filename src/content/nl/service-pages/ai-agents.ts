// Extra copy voor /nl/services/agentic-readiness/ai-agents. Zelfde vorm als de Engelse versie: het
// type komt van de EN-export, dus een ontbrekende of extra sleutel is een compileerfout. Labels
// volgen de NL-conventies van src/content/nl/service-pages/stack-rebuild.ts; namen blijven Engels.

import type { aiAgentsCopy as en } from "../../en/service-pages/ai-agents";

export const aiAgentsCopy: typeof en = {
  labels: {
    hero: "Agentic Readiness — AI Agents",
    agents: "01 — Vier agents",
    qualifier: "02 — Voor wie het is",
    steps: "03 — Hoe het werkt",
    faq: "04 — FAQ",
    related: "05 — Agentic Readiness",
  },
  qualifier: {
    forYou: "Voor jou als",
    notForYou: "Niet voor jou als",
  },
  related: {
    link: "Bekijk {name}",
  },
};
