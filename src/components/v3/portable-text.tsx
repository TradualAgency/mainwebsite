import type { ReactNode } from "react";
import { PortableText, type PortableTextComponents, type PortableTextProps } from "@portabletext/react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { urlFor } from "@/sanity/lib/image";
import { ConceptButton } from "./primitives";

// Portable Text in v3-stijl voor de casehoofdstukken en de lede van de casehero (Figma 75:1344,
// hoofdstuk 02 = 79:945). Dekt dezelfde set als src/components/portable-text-components.tsx
// (blockContent: normal, h1–h4, blockquote, bullet/number, strong/em/link, image, textSection,
// callout, button). Ruimte tussen blokken komt van de gap in V3PortableText (18px, Figma 79:949),
// niet van marges, zodat het eerste en laatste blok strak tegen de rand staan.
//
// Koppen: een hoofdstuk heeft zelf al een <h2> (de hoofdstuktitel), dus h1/h2 uit de tekst worden
// een <h3>; h3 en h4 blijven wat ze zijn.

const SITE_HOSTS = new Set(["tradual.com", "www.tradual.com"]);

function isExternal(href: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    return !SITE_HOSTS.has(new URL(href).hostname);
  } catch {
    return true;
  }
}

const linkClass =
  "underline decoration-[var(--hc-gold)] decoration-1 underline-offset-4 transition-colors hover:text-[var(--hc-fg)] focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]";

function TextLink({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return <>{children}</>;
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {children}
      </a>
    );
  }
  // Eigen pagina's via next-intl (locale-prefix); mailto:, tel:, #ankers en absolute
  // tradual.com-links blijven een gewone <a>.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={linkClass}>
      {children}
    </a>
  );
}

const h3Class = "hc-h3 pt-4 text-[var(--hc-fg)] first:pt-0";
const h4Class = "hc-h4 pt-2 text-[var(--hc-fg)] first:pt-0";
// Lijstitems: 16px medium in de voorgrondkleur, 14px boven/onder, 1px lijnen (Figma 79:952).
const listClass = "border-t border-[var(--hc-border)]";
const itemClass = "flex gap-4 border-b border-[var(--hc-border)] py-3.5 text-base leading-[1.5] font-medium text-[var(--hc-fg)]";

export const v3PortableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="text-lg leading-[1.6] text-[var(--hc-fg-muted)]">{children}</p>,
    h1: ({ children }) => <h3 className={h3Class}>{children}</h3>,
    h2: ({ children }) => <h3 className={h3Class}>{children}</h3>,
    h3: ({ children }) => <h3 className={h3Class}>{children}</h3>,
    h4: ({ children }) => <h4 className={h4Class}>{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-[var(--hc-gold)] py-1 pl-6 text-[1.375rem] leading-[1.3] font-medium tracking-[-0.02em] text-[var(--hc-fg)]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className={listClass}>{children}</ul>,
    number: ({ children }) => <ol className={listClass}>{children}</ol>,
  },
  listItem: {
    // Gouden streep vóór elk item; de <ul> geeft schermlezers al de lijstsemantiek.
    bullet: ({ children }) => (
      <li className={itemClass}>
        <span aria-hidden className="shrink-0 text-[var(--hc-gold)]">
          —
        </span>
        <div className="min-w-0 flex-1">{children}</div>
      </li>
    ),
    // Zelfde ritme met een gouden mono-nummer "01"; de <ol> telt voor schermlezers.
    number: ({ children, index }) => (
      <li className={itemClass}>
        <span aria-hidden className="hc-mono shrink-0 pt-[0.15em] text-[var(--hc-gold)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">{children}</div>
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-[var(--hc-fg)]">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => <TextLink href={value?.href}>{children}</TextLink>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-2 overflow-hidden rounded-[6px] bg-[var(--hc-bg-100)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={urlFor(value).width(1600).auto("format").url()}
            alt={value.alt || ""}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </figure>
      );
    },
    // "Titel + tekst": kop (h2-niveau wordt h3, h3-niveau h4, zie boven) en de body met dezelfde componenten.
    textSection: ({ value }) => (
      <section className="flex flex-col gap-[1.125rem] pt-4 first:pt-0">
        {value?.title &&
          (value.level === "h3" ? (
            <h4 className="hc-h4 text-[var(--hc-fg)]">{value.title}</h4>
          ) : (
            <h3 className="hc-h3 text-[var(--hc-fg)]">{value.title}</h3>
          ))}
        {value?.body && <PortableText value={value.body} components={v3PortableTextComponents} />}
      </section>
    ),
    // Uitgelichte zin: gouden lijn links en optioneel mono-label, zoals de citaatband maar kleiner.
    callout: ({ value }) => {
      if (!value?.text) return null;
      return (
        <aside className="my-2 flex flex-col gap-3 border-l-2 border-[var(--hc-gold)] pl-6">
          {value.label && <p className="hc-mono-label text-[var(--hc-gold)]">{value.label}</p>}
          <p className="text-[1.375rem] leading-[1.3] font-medium tracking-[-0.02em] text-[var(--hc-fg)]">{value.text}</p>
        </aside>
      );
    },
    button: ({ value }) => {
      if (!value?.href || !value?.label) return null;
      return (
        <div className="pt-2">
          <ConceptButton href={value.href} variant="secondary" arrow>
            {value.label}
          </ConceptButton>
        </div>
      );
    },
  },
};

/** Eén import voor de volgende fase: Portable Text in v3-stijl met 18px tussen de blokken. */
export function V3PortableText({ value, className }: { value: PortableTextProps["value"]; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-[1.125rem]", className)}>
      <PortableText value={value} components={v3PortableTextComponents} />
    </div>
  );
}
