import type { PageLink } from "@/content/service-pages/types";
import { cn } from "@/lib/utils";
import { Band, ConceptButton, SectionLabel } from "@/components/v3/primitives";

// Hero van een artikel (Figma 111:1352): label "Insights / Article", de enige <h1> (visueel hc-h2),
// het volledige excerpt als dek, de meta (By / Published) en het beeld over de volle kolombreedte
// zonder ruimte eronder.
//
// - Meta: elk veld alleen als Sanity het heeft; zonder auteur en datum geen metaregel.
// - post.heroCta (label + href): een primaire knop onder de meta, zoals de oude hero hem toonde.
// - Zonder beeld krijgt de band onderaan dezelfde ruimte als bovenaan.
// - Beeld vanaf lg 560px hoog (Figma), daaronder 16:10.

export type ArticleHeroMeta = { label: string; value: string };

export function ArticleHero({
  label,
  title,
  dek,
  meta,
  cta,
  image,
}: {
  label: string;
  title: string;
  dek?: string;
  meta: ArticleHeroMeta[];
  cta?: PageLink;
  image?: { src: string; alt: string };
}) {
  return (
    <Band
      tone="dark"
      innerClassName={cn("flex flex-col gap-12 overflow-clip px-6 pt-16 md:px-12 md:pt-24", !image && "pb-16 md:pb-24")}
    >
      <div className="flex max-w-[760px] flex-col gap-6">
        <SectionLabel>
          <span className="whitespace-pre">{label}</span>
        </SectionLabel>
        <h1 className="hc-h2 text-[var(--hc-fg)]">{title}</h1>
        {dek && <p className="hc-body-l max-w-[640px] text-[var(--hc-fg-muted)]">{dek}</p>}
        {meta.length > 0 && (
          <dl className="flex flex-wrap gap-x-6 gap-y-2">
            {meta.map((row) => (
              <div key={row.label} className="flex items-baseline gap-2">
                <dt className="hc-mono-label text-[var(--hc-fg-subtle)]">{row.label}</dt>
                <dd className="hc-mono text-[var(--hc-fg)]">{row.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {cta && (
          <div className="pt-2">
            <ConceptButton href={cta.href} arrow>
              {cta.label}
            </ConceptButton>
          </div>
        )}
      </div>
      {image && (
        <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--hc-bg-100)] lg:aspect-auto lg:h-[560px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover"
          />
        </div>
      )}
    </Band>
  );
}
