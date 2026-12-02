"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

/**
 * Zet data-inview="true" op een wrapper zodra die voor het eerst in beeld komt (eenmalig). De
 * wrapper is een benoemde groep (`group/reveal`), dus kinderen animeren met CSS, bijv.:
 *
 *   <Reveal>
 *     <div className="motion-safe:opacity-0 motion-safe:translate-y-2 motion-safe:transition
 *       group-data-[inview=true]/reveal:opacity-100 group-data-[inview=true]/reveal:translate-y-0" />
 *   </Reveal>
 *
 * Bewust een benoemde groep: een kale `group` zou de hover-pijlen van alle knoppen erin laten
 * meebewegen. Zet de begintoestand altijd achter motion-safe:, zodat niets verborgen blijft bij
 * prefers-reduced-motion. Geen animatiebibliotheek.
 */
export function Reveal({
  children,
  className,
  threshold = 0.2,
}: {
  children: ReactNode;
  className?: string;
  /** Deel van de wrapper dat in beeld moet zijn (0–1). */
  threshold?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(threshold);

  return (
    <div ref={ref} data-inview={inView ? "true" : "false"} className={cn("group/reveal", className)}>
      {children}
    </div>
  );
}
