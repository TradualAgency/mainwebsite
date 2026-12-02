import type { HomeAiAgents } from "@/content";
import { Band, CellGrid, ConceptButton, SectionHeader } from "@/components/v3/primitives";

const segmentColor = {
  gold: "bg-[var(--hc-gold)]",
  subtle: "bg-[var(--hc-fg-subtle)]",
  ember: "bg-[var(--hc-ember)]",
} as const;

function CellIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <>
      <p className="hc-mono-label text-[var(--hc-gold)]">{eyebrow}</p>
      <div className="flex flex-col gap-2">
        <h3 className="hc-h3 text-[var(--hc-fg)]">{title}</h3>
        <p className="hc-body-s text-[var(--hc-fg-muted)]">{body}</p>
      </div>
    </>
  );
}

// Band 06b · AI & agents (Figma 30:658): drie cellen met een eigen mini-visual en een CTA-rij.
export function AiAgents({ aiAgents }: { aiAgents: HomeAiAgents }) {
  const { foundByAgents, agentsOnTeam, whoIsLeaving, bottom } = aiAgents;

  return (
    <Band tone="dark">
      <SectionHeader
        label={aiAgents.label}
        title={aiAgents.title}
        intro={aiAgents.intro}
        note={aiAgents.note}
        action={
          <ConceptButton href={aiAgents.cta.href} variant="secondary" arrow>
            {aiAgents.cta.label}
          </ConceptButton>
        }
      />
      <CellGrid className="lg:grid-cols-3">
        <div className="flex flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-8">
          <CellIntro {...foundByAgents} />
          <div className="hc-mono flex flex-col gap-2 rounded-xl border border-[var(--hc-border)] bg-[var(--hc-bg-100)] p-4">
            <dl className="flex flex-col gap-2">
              {foundByAgents.fields.map((field) => (
                <div key={field.key} className="flex justify-between gap-3 whitespace-nowrap">
                  <dt className="text-[var(--hc-fg-subtle)]">{field.key}</dt>
                  <dd className="text-[var(--hc-fg)]">{field.value}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-[var(--hc-border)] pt-3 text-[var(--hc-gold)]">{foundByAgents.readBy}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-8">
          <CellIntro {...agentsOnTeam} />
          <ul className="flex flex-col">
            {agentsOnTeam.agents.map((agent) => (
              <li key={agent.name} className="flex flex-col gap-1 border-t border-[var(--hc-border)] py-3">
                <p className="hc-h4 text-[var(--hc-fg)]">{agent.name}</p>
                <p className="hc-body-s text-[var(--hc-fg-muted)]">{agent.does}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-8">
          <CellIntro {...whoIsLeaving} />
          <div className="flex flex-col gap-3">
            <div aria-hidden className="flex gap-1">
              {whoIsLeaving.segments.map((segment) => (
                <span
                  key={segment.label}
                  className={`h-2 min-w-px rounded-full ${segmentColor[segment.tone]}`}
                  style={{ flex: `${segment.share} 0 0` }}
                />
              ))}
            </div>
            <ul className="flex flex-col gap-2">
              {whoIsLeaving.segments.map((segment) => (
                <li key={segment.label} className="flex items-center gap-2">
                  <span aria-hidden className={`size-2 shrink-0 rounded-full ${segmentColor[segment.tone]}`} />
                  <span className="hc-body-s text-[var(--hc-fg-muted)]">{segment.label}</span>
                </li>
              ))}
            </ul>
            <p className="hc-mono border-t border-[var(--hc-border)] pt-3 text-[var(--hc-fg-subtle)]">
              {whoIsLeaving.note}
            </p>
          </div>
        </div>
      </CellGrid>
      <div className="flex flex-col gap-6 border-t border-[var(--hc-border)] px-6 py-8 md:px-12 lg:flex-row lg:items-center lg:justify-between">
        <p className="hc-body-s max-w-[620px] text-[var(--hc-fg-muted)]">{bottom.text}</p>
        <ConceptButton href={bottom.cta.href} arrow className="self-start lg:self-auto">
          {bottom.cta.label}
        </ConceptButton>
      </div>
    </Band>
  );
}
