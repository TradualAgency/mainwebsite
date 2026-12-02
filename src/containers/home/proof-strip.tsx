import type { HomeStat } from "@/content";
import { Band } from "@/components/v3/primitives";

// Band 03 · Proof strip (Figma 15:599): vier "v2 / Stat cell".
export function ProofStrip({ stats }: { stats: HomeStat[] }) {
  return (
    <Band tone="dark">
      <dl className="grid grid-cols-2 gap-px bg-[var(--hc-border)] lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col-reverse justify-end gap-2 bg-[var(--hc-bg)] p-6 md:p-8">
            <dt className="hc-body-s text-[var(--hc-fg-muted)]">{stat.label}</dt>
            <dd className="hc-stat text-[var(--hc-fg)]">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}
