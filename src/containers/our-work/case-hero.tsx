import type { ReactNode } from "react";
import type { CaseHeroLabels } from "@/content/work-pages/case";
import type { Project } from "@/sanity/lib/getProjects";
import { urlFor } from "@/sanity/lib/image";
import { Band, SectionLabel } from "@/components/v3/primitives";
import { V3PortableText } from "@/components/v3/portable-text";
import { ArrowSmallIcon } from "@/components/v3/icons";

// Casehero (Figma 75:1295): links label, de enige <h1>, lede en een key/value-tabel; rechts de
// hoofdafbeelding in een omlijste kaart met bijschrift (79:919). Onder lg gestapeld.

/** Mono 11px uit de metatabel en het bijschrift (Figma 79:1012, 79:921). */
const META_LABEL =
  "[font-family:var(--font-geist-mono),ui-monospace,monospace] text-[0.6875rem] leading-[1.3] font-medium tracking-[0.04em] uppercase text-[var(--hc-fg-subtle)]";

/** "https://www.plumelle.com/" → "plumelle.com"; een kapotte URL levert niets op. */
export function hostnameOf(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, "") || undefined;
  } catch {
    return undefined;
  }
}

// Verhouding van het beeld in de kaart: 494×440 (Figma 79:920).
const IMAGE_W = 494;
const IMAGE_H = 440;

function crop(source: NonNullable<Project["mainImageMobile"]>, width: number) {
  return urlFor(source)
    .width(width)
    .height(Math.round((width * IMAGE_H) / IMAGE_W))
    .fit("crop")
    .auto("format")
    .url();
}

// Zonder mobiele variant één <img>; mét variant een <picture>, zodat de browser alleen het beeld
// downloadt dat bij het scherm past. Breekpunt md (768px), zoals de oude hero.
function HeroImage({ project, alt }: { project: Project; alt: string }) {
  const main = project.mainImage;
  const desktopSet = [520, 1040].map((w) => `${crop(main, w)} ${w}w`).join(", ");
  const sizes = "(min-width: 1024px) 520px, calc(100vw - 48px)";
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={crop(main, 1040)}
      srcSet={desktopSet}
      sizes={sizes}
      alt={alt}
      width={IMAGE_W}
      height={IMAGE_H}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      className="size-full object-cover"
    />
  );

  if (!project.mainImageMobile?.asset) return img;

  const mobileSet = [480, 800].map((w) => `${crop(project.mainImageMobile!, w)} ${w}w`).join(", ");
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSet} sizes={sizes} />
      <source srcSet={mobileSet} sizes={sizes} />
      {img}
    </picture>
  );
}

export function CaseHero({ project, labels }: { project: Project; labels: CaseHeroLabels }) {
  // Klant achter "Case"; branche of eerste tag alleen als terugval, zoals de oude hero.
  const subject = project.client?.trim() || project.industry?.trim() || project.tags?.[0]?.trim();
  const label = [labels.labelPrefix, subject].filter(Boolean).join(" · ");
  const host = hostnameOf(project.projectUrl);
  const markets = project.markets?.trim();
  const alt = project.mainImage?.alt || project.title;

  // Alleen gevulde regels; een case zonder platform krijgt geen lege rij.
  const meta: { key: string; label: string; value: ReactNode }[] = [];
  if (project.client?.trim()) meta.push({ key: "client", label: labels.meta.client, value: project.client.trim() });
  if (project.tags?.length) meta.push({ key: "services", label: labels.meta.services, value: project.tags.join(" · ") });
  if (project.platform?.trim()) meta.push({ key: "platform", label: labels.meta.platform, value: project.platform.trim() });
  if (host) {
    meta.push({
      key: "live",
      label: labels.meta.live,
      value: (
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--hc-gold)] underline-offset-4 hover:underline focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]"
        >
          {host}
          <ArrowSmallIcon className="size-3.5 shrink-0 -rotate-45" />
        </a>
      ),
    });
  }

  return (
    <Band
      tone="dark"
      innerClassName="flex flex-col gap-12 overflow-clip px-6 py-16 md:px-12 md:py-24 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
    >
      <div className="flex max-w-[640px] min-w-0 flex-col gap-6 lg:max-w-[502px] lg:flex-1">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="hc-h2 text-[var(--hc-fg)]">
          {/* Eén regel per regel uit Studio; de spatie houdt de titel leesbaar voor crawlers. */}
          {project.titleLines.map((line, index) => (
            <span key={index} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>
        {project.heroDescription?.length ? (
          <V3PortableText
            value={project.heroDescription}
            className="[&_p]:text-[clamp(1.0625rem,0.95rem+0.4vw,1.25rem)] [&_p]:leading-[1.5] [&_p]:tracking-[-0.01em]"
          />
        ) : (
          project.description && (
            <p className="hc-body-l whitespace-pre-line text-[var(--hc-fg-muted)]">{project.description}</p>
          )
        )}
        {meta.length > 0 && (
          <dl className="border-t border-[var(--hc-border)]">
            {meta.map((row) => (
              <div key={row.key} className="flex items-baseline gap-4 border-b border-[var(--hc-border)] py-3">
                <dt className={`${META_LABEL} w-[88px] shrink-0 sm:w-[110px]`}>{row.label}</dt>
                <dd className="min-w-0 flex-1 text-[0.9375rem] leading-[1.35] font-medium text-[var(--hc-fg)]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {project.mainImage?.asset && (
        // Omlijste kaart (Figma 79:919): radius 8, 12px binnenrand, rand en het bijschrift eronder.
        <figure className="w-full max-w-[520px] rounded-[8px] border border-[var(--hc-border-strong)] bg-[var(--hc-bg-100)] p-3 lg:min-w-0 lg:flex-1">
          <div className="aspect-[494/440] w-full overflow-hidden rounded-[6px] bg-[var(--hc-bg)]">
            <HeroImage project={project} alt={alt} />
          </div>
          {(host || markets) && (
            <figcaption className={`${META_LABEL} flex justify-between gap-4 px-1 pt-3 pb-0.5`}>
              <span>{host}</span>
              {markets && <span className="text-right">{markets}</span>}
            </figcaption>
          )}
        </figure>
      )}
    </Band>
  );
}
