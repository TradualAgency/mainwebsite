import type { HomeRoute } from "@/content";
import { ArrowLink, Band, CellGrid, SectionHeader } from "@/components/v3/primitives";

function CheckList({
  label,
  items,
  icon,
  variant,
}: {
  label: string;
  items: string[];
  icon: string;
  variant: "us" | "them";
}) {
  const us = variant === "us";
  return (
    <div className="flex flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-12 lg:w-[320px] lg:shrink-0">
      <p className={`hc-mono-label ${us ? "text-[var(--hc-gold)]" : "text-[var(--hc-fg-subtle)]"}`}>{label}</p>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icon}
              alt=""
              width={16}
              height={16}
              className="size-4 shrink-0"
            />
            <span className={`hc-body-s ${us ? "text-[var(--hc-fg)]" : "text-[var(--hc-fg-muted)]"}`}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Band 06 · Route (Figma 15:602): vier stappen plus de positionering naast een CRO-specialist.
export function Route({ route }: { route: HomeRoute }) {
  const { positioning } = route;

  return (
    <Band tone="light">
      <SectionHeader label={route.label} title={route.title} intro={route.intro} />
      <CellGrid className="sm:grid-cols-2 lg:grid-cols-4">
        {route.steps.map((step) => (
          <div key={step.step} className="flex flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-8">
            <p className="hc-mono-label text-[var(--hc-gold)]">{step.step}</p>
            <h3 className="hc-h4 text-[var(--hc-fg)]">{step.title}</h3>
            <p className="hc-body-s text-[var(--hc-fg-muted)]">{step.body}</p>
            <ArrowLink href={step.href}>{route.linkLabel}</ArrowLink>
          </div>
        ))}
      </CellGrid>
      <div className="flex flex-col gap-px border-t border-[var(--hc-border)] bg-[var(--hc-border)] lg:flex-row">
        <div className="flex flex-1 flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-12">
          <h3 className="hc-h3 max-w-[445px] text-[var(--hc-fg)]">{positioning.title}</h3>
          <p className="hc-body max-w-[445px] text-[var(--hc-fg-muted)]">{positioning.body}</p>
        </div>
        <CheckList label={positioning.us.label} items={positioning.us.items} icon={route.checkIcon} variant="us" />
        <CheckList label={positioning.them.label} items={positioning.them.items} icon={route.dashIcon} variant="them" />
      </div>
    </Band>
  );
}
