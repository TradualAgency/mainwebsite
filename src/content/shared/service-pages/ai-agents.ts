// Taalonafhankelijke data van /services/agentic-readiness/ai-agents: knopdoelen. De paden van de
// bovenliggende dienst (Agentic Readiness) en de zusterpijler (Agentic Commerce) komen uit het
// register (getPillarById / getServiceSummary), zodat ze niet op twee plekken staan.

import { CALL_HREF } from "./links";

export const aiAgentsShared = {
  heroPrimaryHref: CALL_HREF,
  ctaPrimaryHref: CALL_HREF,
} as const;
