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
// een <h3>; h3 en h4 blijven wat ze zijn. Voor een insights-artikel is er een aparte artikelmodus
// (V3PortableText variant="article", onderaan dit bestand) met echte h2/h3 en ankers.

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

function Blockquote({ children }: { children?: ReactNode }) {
  return (
    <blockquote className="border-l-2 border-[var(--hc-gold)] py-1 pl-6 text-[1.375rem] leading-[1.3] font-medium tracking-[-0.02em] text-[var(--hc-fg)]">
      {children}
    </blockquote>
  );
}

export const v3PortableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="text-lg leading-[1.6] text-[var(--hc-fg-muted)]">{children}</p>,
    h1: ({ children }) => <h3 className={h3Class}>{children}</h3>,
    h2: ({ children }) => <h3 className={h3Class}>{children}</h3>,
    h3: ({ children }) => <h3 className={h3Class}>{children}</h3>,
    h4: ({ children }) => <h4 className={h4Class}>{children}</h4>,
    blockquote: Blockquote,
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

// ---------- Artikelmodus (insights/[slug], Figma "Article body" 111:1358) ----------
//
// Een artikel heeft zijn <h1> in de hero, dus de tussenkoppen houden hun eigen niveau: h1 en h2 uit
// de tekst (en "Titel + tekst" op H2) worden een <h2>, h3 (en "Titel + tekst" op H3) een <h3>, h4
// blijft <h4>. Elke h2/h3 krijgt een id voor de inhoudsopgave; getArticleHeadings levert dezelfde
// ids, zodat de inhoudsopgave en de koppen altijd overeenkomen. De casemodus hierboven verandert
// hier niet door.

type PortableValue = PortableTextProps["value"];
type RawBlock = {
  _type?: string;
  _key?: string;
  style?: string;
  title?: string;
  level?: string;
  children?: { text?: string }[];
};

export type ArticleHeading = { id: string; text: string; level: 2 | 3; key: string };

function slugify(text: string): string {
  const slug = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/g, "");
  return slug || "section";
}

/** Alle h2/h3-koppen van een artikelbody, in volgorde, met unieke ids. */
export function getArticleHeadings(value: PortableValue | undefined): ArticleHeading[] {
  const blocks = (Array.isArray(value) ? value : value ? [value] : []) as RawBlock[];
  const used = new Map<string, number>();
  const headings: ArticleHeading[] = [];

  for (const block of blocks) {
    if (!block?._key) continue;
    let text = "";
    let level: 2 | 3 | null = null;
    if (block._type === "block" && (block.style === "h1" || block.style === "h2" || block.style === "h3")) {
      text = (block.children ?? []).map((child) => child.text ?? "").join("");
      level = block.style === "h3" ? 3 : 2;
    } else if (block._type === "textSection" && block.title) {
      text = block.title;
      level = block.level === "h3" ? 3 : 2;
    }
    text = text.trim();
    if (!level || !text) continue;

    const base = slugify(text);
    const count = (used.get(base) ?? 0) + 1;
    used.set(base, count);
    headings.push({ id: count === 1 ? base : `${base}-${count}`, text, level, key: block._key });
  }
  return headings;
}

// Ruimte boven een ankerkop voor de plakkende header (58px mobiel, 68px vanaf lg) plus lucht.
const anchorClass = "scroll-mt-[80px] lg:scroll-mt-[96px]";
// Koppen: 32px boven een kop (12px spacer + 20px gap, Figma 111:1481), niet boven het eerste blok.
const articleH2Class = cn("hc-h3 pt-3 text-[var(--hc-fg)] first:pt-0", anchorClass);
const articleH3Class = cn(
  "pt-2 text-xl leading-[1.25] font-semibold tracking-[-0.02em] text-[var(--hc-fg)] first:pt-0",
  anchorClass
);
const articleH4Class = "hc-h4 pt-1 text-[var(--hc-fg)] first:pt-0";
const articleItemClass = "flex gap-4 border-b border-[var(--hc-border)] py-3 hc-body text-[var(--hc-fg-muted)]";

function articleComponents(ids: Map<string, string>): PortableTextComponents {
  const idFor = (key?: string) => (key ? ids.get(key) : undefined);
  const components: PortableTextComponents = {
    ...v3PortableTextComponents,
    block: {
      // Body 16px muted (Figma 111:1483). Als utilities in plaats van hc-body: die klasse staat
      // buiten @layer en zou de intro-maat voor de eerste alinea (V3PortableText) overschrijven.
      normal: ({ children }) => (
        <p className="text-base leading-[1.55] tracking-[-0.005em] text-[var(--hc-fg-muted)]">{children}</p>
      ),
      h1: ({ children, value }) => (
        <h2 id={idFor(value?._key)} className={articleH2Class}>
          {children}
        </h2>
      ),
      h2: ({ children, value }) => (
        <h2 id={idFor(value?._key)} className={articleH2Class}>
          {children}
        </h2>
      ),
      h3: ({ children, value }) => (
        <h3 id={idFor(value?._key)} className={articleH3Class}>
          {children}
        </h3>
      ),
      h4: ({ children }) => <h4 className={articleH4Class}>{children}</h4>,
      blockquote: Blockquote,
    },
    listItem: {
      bullet: ({ children }) => (
        <li className={articleItemClass}>
          <span aria-hidden className="shrink-0 text-[var(--hc-gold)]">
            —
          </span>
          <div className="min-w-0 flex-1">{children}</div>
        </li>
      ),
      number: ({ children, index }) => (
        <li className={articleItemClass}>
          <span aria-hidden className="hc-mono shrink-0 pt-[0.2em] text-[var(--hc-gold)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">{children}</div>
        </li>
      ),
    },
    types: {
      ...v3PortableTextComponents.types,
      textSection: ({ value }) => (
        <section className="flex flex-col gap-5 pt-3 first:pt-0">
          {value?.title &&
            (value.level === "h3" ? (
              <h3 id={idFor(value._key)} className={articleH3Class}>
                {value.title}
              </h3>
            ) : (
              <h2 id={idFor(value._key)} className={cn(articleH2Class, "pt-0")}>
                {value.title}
              </h2>
            ))}
          {value?.body && <PortableText value={value.body} components={components} />}
        </section>
      ),
      // Callout met goudtint, gouden lijn en mono-label (Figma 111:1496).
      callout: ({ value }) => {
        if (!value?.text) return null;
        return (
          <aside className="flex flex-col gap-2 border-l-2 border-[var(--hc-gold)] bg-[rgba(197,169,111,0.14)] p-6">
            {value.label && <p className="hc-mono-label text-[var(--hc-gold)]">{value.label}</p>}
            <p className="hc-body whitespace-pre-line text-[var(--hc-fg)]">{value.text}</p>
          </aside>
        );
      },
    },
  };
  return components;
}

/**
 * Portable Text in v3-stijl. `variant="case"` (standaard): casehoofdstukken en casehero, 18px tussen
 * de blokken, koppen als <h3>. `variant="article"`: insights-artikel, 20px tussen de blokken, koppen
 * met hun eigen niveau en een id (zie getArticleHeadings), de eerste alinea als intro in 20px.
 */
export function V3PortableText({
  value,
  className,
  variant = "case",
}: {
  value: PortableValue;
  className?: string;
  variant?: "case" | "article";
}) {
  if (variant === "article") {
    const ids = new Map(getArticleHeadings(value).map((heading) => [heading.key, heading.id]));
    return (
      <div
        className={cn(
          "flex flex-col gap-5",
          // Eerste alinea als intro: Body L in de voorgrondkleur (Figma 111:1480).
          "[&>p:first-child]:text-[clamp(1.0625rem,0.95rem+0.4vw,1.25rem)] [&>p:first-child]:leading-[1.5] [&>p:first-child]:tracking-[-0.01em] [&>p:first-child]:text-[var(--hc-fg)]",
          className
        )}
      >
        <PortableText value={value} components={articleComponents(ids)} />
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-[1.125rem]", className)}>
      <PortableText value={value} components={v3PortableTextComponents} />
    </div>
  );
}
