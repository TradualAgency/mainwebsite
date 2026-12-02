import type { PageLink, TwoCellContent } from "@/content/service-pages/types";
import { ArrowLink, Band, CellGrid, SectionHeader } from "./primitives";
import { ArrowSmallIcon } from "./icons";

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

// Gouden regel onderin de kaart. Een "→" aan het begin van de copy wordt een klein pijlicoon: het
// →-teken van Geist Mono is een lange pijl, in Figma (Predictive Layer, Agentic Readiness) is het zo breed als één teken.
function CardFooter({ text }: { text: string }) {
  const arrow = text.startsWith("→");
  return (
    <p className="flex items-start gap-1.5 border-t border-[var(--hc-border)] pt-3 text-[var(--hc-gold)]">
      {arrow && (
        <span className="flex h-[1lh] shrink-0 items-center">
          <ArrowSmallIcon className="size-[14px]" />
        </span>
      )}
      <span className="min-w-0">{arrow ? text.replace(/^→\s*/, "") : text}</span>
    </p>
  );
}

function CellLink({ link }: { link?: PageLink }) {
  if (!link) return null;
  return (
    <div className="mt-auto pt-2">
      <ArrowLink href={link.href}>{link.label}</ArrowLink>
    </div>
  );
}

/**
 * Tweecellige band (Figma 41:1380 "Two sides", 71:1058 "What we predict"): sectiekop, links
 * een cel met een mono key/value-kaart (plus optionele gouden voetregel), rechts een cel met
 * rijen (titel + uitleg). Elke cel kan een tekstlink onderaan krijgen. Naast elkaar vanaf md.
 */
export function TwoCellSplit({
  content,
  tone = "light",
  id,
}: {
  content: TwoCellContent;
  tone?: "dark" | "light";
  id?: string;
}) {
  const { left, right } = content;

  return (
    <Band tone={tone} id={id}>
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />
      <CellGrid className="md:grid-cols-2">
        <div className="flex flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-8">
          <CellIntro eyebrow={left.eyebrow} title={left.title} body={left.body} />
          <div className="hc-mono flex flex-col gap-2 rounded-xl border border-[var(--hc-border)] bg-[var(--hc-bg-100)] p-4">
            <dl className="flex flex-col gap-2">
              {left.fields.map((field) => (
                <div key={field.key} className="flex justify-between gap-3">
                  <dt className="shrink-0 text-[var(--hc-fg-subtle)]">{field.key}</dt>
                  <dd className="min-w-0 text-right break-words text-[var(--hc-fg)]">{field.value}</dd>
                </div>
              ))}
            </dl>
            {left.footer && <CardFooter text={left.footer} />}
          </div>
          <CellLink link={left.link} />
        </div>

        <div className="flex flex-col gap-4 bg-[var(--hc-bg)] p-6 md:p-8">
          <CellIntro eyebrow={right.eyebrow} title={right.title} body={right.body} />
          <ul className="flex flex-col">
            {right.rows.map((row) => (
              <li key={row.title} className="flex flex-col gap-1 border-t border-[var(--hc-border)] py-3">
                <h4 className="hc-h4 text-[var(--hc-fg)]">{row.title}</h4>
                <p className="hc-body-s text-[var(--hc-fg-muted)]">{row.body}</p>
              </li>
            ))}
          </ul>
          <CellLink link={right.link} />
        </div>
      </CellGrid>
    </Band>
  );
}
