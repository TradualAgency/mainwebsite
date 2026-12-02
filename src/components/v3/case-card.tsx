import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ArrowSmallIcon } from "./icons";

// Casekaart voor een driekoloms CellGrid: "More work" op het overzicht (Figma 75:893, cellen
// 77:950/77:960) en "Other cases" op de casepagina (75:1458, cellen 79:989/79:998). De tekstkaarten
// "Your store next" (77:968) en "All work" (79:1005) gebruiken dezelfde CaseCardShell.
//
// De hele kaart is één klikvlak zonder geneste links: de linkregel onderaan is de enige <a>, en
// zijn ::after rekt over de hele kaart (stretched link). De focusring zit op die ::after, dus de
// hele cel krijgt de gouden rand. De toegankelijke naam is het linklabel plus (sr-only) de titel.

type CaseCardShellProps = {
  href: string;
  /** Zichtbaar linklabel onderaan, bijv. "Read the case" of "Back to all work". */
  linkLabel: string;
  /** Alleen voor schermlezers achter het label geplakt (bijv. de casetitel), zodat "Read the case" niet drie keer hetzelfde klinkt. */
  linkContext?: string;
  /** "back" zet een pijl naar links vóór het label ("← Back to all work", Figma 79:1009). */
  direction?: "forward" | "back";
  /** Witte vulling (--hc-bg-100 op licht) zoals de tekstkaarten 77:968 en 79:1005; standaard de bandkleur. */
  raised?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Gedeelde schil: padding, achtergrond en de linkregel die onderaan vastzit, zodat links over
 * kaarten met verschillende inhoud op één lijn staan. Vanaf lg krijgt de eerste cel links en de
 * laatste rechts 48px, gelijk met de sectiekop (Figma 77:950 en 77:968).
 */
export function CaseCardShell({
  href,
  linkLabel,
  linkContext,
  direction = "forward",
  raised = false,
  className,
  children,
}: CaseCardShellProps) {
  const back = direction === "back";
  const arrow = (
    <ArrowSmallIcon
      className={cn(
        "size-3.5 shrink-0 transition-transform motion-reduce:transition-none",
        back ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
      )}
    />
  );

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-3.5 px-6 pt-6 pb-8 md:px-8 md:pt-8 md:pb-12 lg:first:pl-12 lg:last:pr-12",
        raised ? "bg-[var(--hc-bg-100)]" : "bg-[var(--hc-bg)]",
        className
      )}
    >
      {children}
      {/* Duwt de linkregel naar de onderkant (Figma "Spacer"). */}
      <div aria-hidden className="flex-1" />
      <p>
        <Link
          href={href}
          className={cn(
            "inline-flex items-center gap-2 text-base leading-[1.3] font-medium text-[var(--hc-fg)] underline-offset-4 group-hover:underline",
            "after:absolute after:inset-0",
            "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[var(--hc-gold)]"
          )}
        >
          {back && arrow}
          <span>
            {linkLabel}
            {linkContext && <span className="sr-only">: {linkContext}</span>}
          </span>
          {!back && arrow}
        </Link>
      </p>
    </article>
  );
}

type CaseCardProps = {
  href: string;
  image: { src: string; alt: string } | null;
  /** Mono-label, bijv. "PLUMELLE · SHOPIFY" (hoofdletters via CSS). */
  eyebrow: string;
  title: string;
  /** Groot cijfer met een bijschrift ernaast. */
  figure?: { value: string; caption: string };
  /** Eén mono-regel "NEXT.JS · SHOPIFY · CRO", alleen als er geen cijfer is. */
  tags?: string[];
  /** "Read the case". */
  linkLabel: string;
  className?: string;
  /** Overschrijft de beeldhoogte, bijv. "md:h-[240px]" voor "Other cases" op de casepagina (Figma 79:990). */
  imageClassName?: string;
};

/** Casekaart met beeld (260px vanaf md, 200px mobiel zoals Figma 81:916), meta, cijfer of tags en link. */
export function CaseCard({ href, image, eyebrow, title, figure, tags, linkLabel, className, imageClassName }: CaseCardProps) {
  return (
    <CaseCardShell href={href} linkLabel={linkLabel} linkContext={title} className={className}>
      <div
        className={cn(
          "h-[200px] w-full shrink-0 overflow-hidden rounded-[6px] bg-[var(--hc-bg-100)] md:h-[260px]",
          imageClassName
        )}
      >
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="size-full object-cover" />
        )}
      </div>
      <div className="flex flex-col gap-2.5 pt-2.5">
        <p className="hc-mono-label text-[var(--hc-gold)]">{eyebrow}</p>
        <h3 className="text-xl leading-[1.25] font-medium tracking-[-0.02em] text-[var(--hc-fg)] md:text-[1.375rem]">
          {title}
        </h3>
      </div>
      {figure ? (
        <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--hc-gold)]">
            {figure.value}
          </span>
          <span className="hc-body-s text-[var(--hc-fg-muted)]">{figure.caption}</span>
        </p>
      ) : (
        tags &&
        tags.length > 0 && (
          // Elke tag draagt zijn eigen scheidingspunt in de ruimte links ervan. De lijst schuift die
          // ruimte naar links weg (overflow-hidden), zodat een regel na een afbreking nooit met of
          // zonder losse "·" aan het eind of begin staat.
          <div className="overflow-hidden">
            <ul className="-ml-9 flex flex-wrap gap-y-1 [font-family:var(--font-geist-mono),ui-monospace,monospace] text-xs leading-[1.3] tracking-[0.02em] text-[var(--hc-fg-subtle)] uppercase">
              {tags.map((tag, index) => (
                <li
                  key={`${index}-${tag}`}
                  className="relative pl-9 before:absolute before:left-0 before:w-9 before:text-center before:content-['·']"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        )
      )}
    </CaseCardShell>
  );
}
