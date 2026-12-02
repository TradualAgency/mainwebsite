// Extra copy voor de v3-versie van /nl/services/agentic-readiness/agentic-commerce (Nederlands).
// Zelfde vorm als de Engelse versie: het type komt van de EN-export, dus een ontbrekende of extra
// sleutel is een compileerfout.

import type { agenticCommerceCopy as en } from "../../en/service-pages/agentic-commerce";

export const agenticCommerceCopy: typeof en = {
  qualifier: {
    // Zelfde label als "For you if" op /nl/services/stack-rebuild.
    forYouLabel: "Voor jou als",
  },
  faq: {
    // Sectielabel van de FAQ: "FAQ" zoals op de andere v3-servicepagina's, in plaats van de
    // pijler-eyebrow "Vragen".
    label: "FAQ",
  },
  related: {
    // Overgenomen uit ServiceDetail.agentic-readiness.pillars.link in messages/nl/services.json.
    pillarLink: "Bekijk {name}",
  },
};
