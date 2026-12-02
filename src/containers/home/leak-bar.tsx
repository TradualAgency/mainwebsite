"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

// Balk van 4px met een gouden niveau dat volloopt zodra hij in beeld komt.
export function LeakBar({ level, label, className }: { level: number; label: string; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);

  return (
    <div
      ref={ref}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={level}
      className={cn("h-1 overflow-hidden rounded-full bg-[var(--hc-border)]", className)}
    >
      <div
        className="h-full rounded-full bg-[var(--hc-gold)] transition-[width] duration-1000 ease-out motion-reduce:transition-none"
        style={{ width: inView ? `${level}%` : "0%" }}
      />
    </div>
  );
}
