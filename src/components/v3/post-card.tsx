import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ArrowSmallIcon } from "./icons";

// "Insight card" (Figma 100:847) voor een driekoloms CellGrid: "All articles" op /insights (101:889)
// en "Keep reading" onder een artikel (111:1368). Beeld 16:10 over de volle celbreedte, daaronder
// mono-datum, titel, excerpt en de linkregel.
//
// Zelfde klikgedrag als de casekaart (case-card.tsx): de linkregel onderaan is de enige <a> en zijn
// ::after rekt over de hele kaart; de focusring zit op die ::after. Wat in Sanity ontbreekt valt weg:
// geen datum = geen datumregel, geen excerpt = geen alinea, geen beeld = een leeg vlak in de
// bandkleur van dezelfde maat, zodat titels in een rij op één lijn blijven.

/** Linkregel met pijl die als stretched link de hele (relative) kaart klikbaar maakt. */
export function CardLink({
  href,
  label,
  context,
}: {
  href: string;
  label: string;
  /** Alleen voor schermlezers achter het label (bijv. de titel), zodat de links te onderscheiden zijn. */
  context?: string;
}) {
  return (
    <p>
      <Link
        href={href}
        className={cn(
          "hc-button inline-flex items-center gap-1.5 text-[var(--hc-fg)] underline-offset-4 group-hover:underline",
          "after:absolute after:inset-0",
          "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[var(--hc-gold)]"
        )}
      >
        <span>
          {label}
          {context && <span className="sr-only">: {context}</span>}
        </span>
        <ArrowSmallIcon className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </Link>
    </p>
  );
}

/** Mono-regel boven de titel ("26 MAY 2025", "REQUEST A TOPIC"). */
export function CardEyebrow({ children }: { children: ReactNode }) {
  return <p className="hc-mono text-[var(--hc-fg-subtle)] uppercase">{children}</p>;
}

type PostCardProps = {
  href: string;
  title: string;
  excerpt?: string;
  date?: string;
  image: { src: string; alt: string } | null;
  /** "Read the article". */
  linkLabel: string;
  className?: string;
};

export function PostCard({ href, title, excerpt, date, image, linkLabel, className }: PostCardProps) {
  return (
    <article className={cn("group relative flex flex-col bg-[var(--hc-bg)]", className)}>
      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[var(--hc-bg-100)]">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="size-full object-cover" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 px-6 pt-6 pb-8 md:px-12 lg:px-8">
        {date && <CardEyebrow>{date}</CardEyebrow>}
        <h3 className="hc-h4 text-[var(--hc-fg)]">{title}</h3>
        {excerpt && <p className="hc-body-s line-clamp-3 text-[var(--hc-fg-muted)]">{excerpt}</p>}
        {/* 4px spacer (Figma 100:853) plus de rest van de hoogte: linkregels in een rij op één lijn. */}
        <div aria-hidden className="min-h-1 flex-1" />
        <CardLink href={href} label={linkLabel} context={title} />
      </div>
    </article>
  );
}
