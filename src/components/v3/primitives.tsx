import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ArrowIcon, ArrowSmallIcon } from "./icons";

// Bouwstenen die in de Figma als "v2 / …"-componenten terugkomen.

type Tone = "dark" | "light";

/** Volle breedte band met de omrande kolom van 1448px uit het ontwerp. */
export function Band({
  tone,
  id,
  className,
  innerClassName,
  bottomBorder = true,
  children,
}: {
  tone: Tone;
  id?: string;
  className?: string;
  innerClassName?: string;
  bottomBorder?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(tone === "dark" ? "hc-dark" : "hc-light", "bg-[var(--hc-bg)]", className)}>
      <div
        className={cn(
          "relative mx-auto w-full max-w-[1448px] border-[var(--hc-border)] min-[1448px]:border-x",
          bottomBorder && "border-b",
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** "v2 / Section label": gouden blokje plus mono-label. */
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2">
      <span aria-hidden className="size-1.5 shrink-0 bg-[var(--hc-gold)]" />
      <span className="hc-mono-label text-[var(--hc-fg-muted)]">{children}</span>
    </p>
  );
}

/**
 * Kop van een sectie: H2, intro en optioneel een knop rechtsonder. `label` wordt niet meer
 * getoond (geen eyebrows boven H2's); de prop blijft optioneel voor bestaande aanroepen.
 */
export function SectionHeader({
  title,
  intro,
  note,
  action,
}: {
  label?: React.ReactNode;
  title: string;
  intro?: string;
  note?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 px-6 pt-16 pb-12 md:px-12 md:pt-24 md:pb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex max-w-[720px] flex-col gap-4">
        <h2 className="hc-h2 text-[var(--hc-fg)]">{title}</h2>
        {intro && <p className="hc-body-l max-w-[640px] text-[var(--hc-fg-muted)]">{intro}</p>}
        {note && <p className="hc-mono text-[var(--hc-fg-subtle)]">{note}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/**
 * "v2 / Button". primary = lichte vulling (op donker), secondary = omrand. De pijl volgt de
 * tekstkleur (currentColor), dus hij is op elke achtergrond zichtbaar; `tone` blijft voor
 * bestaande aanroepen bestaan maar bepaalt de kleur niet meer.
 */
export function ConceptButton({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
}: {
  href: string;
  variant?: "primary" | "secondary";
  tone?: Tone;
  size?: "sm" | "md";
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <V3Link
      href={href}
      className={cn(
        "hc-button group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-colors",
        size === "sm" ? "px-4 py-2" : "px-6 py-3",
        variant === "primary"
          ? "bg-[var(--hc-fg)] text-[var(--hc-bg)] hover:bg-[var(--hc-fg)]/85"
          : "border border-[var(--hc-border-strong)] bg-[var(--hc-bg-100)] text-[var(--hc-fg)] hover:border-[var(--hc-fg-subtle)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]",
        className
      )}
    >
      {children}
      {arrow && <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </V3Link>
  );
}

/** Tekstlink met kleine pijl ("Learn more →", "Read the case →"). */
export function ArrowLink({
  href,
  muted = false,
  children,
}: {
  href: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <V3Link
      href={href}
      className={cn(
        "hc-button group inline-flex items-center gap-2 hover:underline hover:underline-offset-4",
        muted ? "text-[var(--hc-fg-muted)]" : "text-[var(--hc-fg)]"
      )}
    >
      {children}
      <ArrowSmallIcon className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </V3Link>
  );
}

/**
 * Een #anker, mailto:, tel: of externe http(s)-link blijft een gewone <a> (geen locale-prefix,
 * geen client-navigatie); externe links openen in een nieuw tabblad, zoals in portable-text.
 * De rest gaat via next-intl.
 */
function V3Link({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Rij cellen met 1px scheidingslijnen, ook als ze op kleine schermen omslaan. */
export function CellGrid({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid gap-px border-t border-[var(--hc-border)] bg-[var(--hc-border)]", className)}>
      {children}
    </div>
  );
}

/** Drie verticale hulplijnen op 1/4, 1/2 en 3/4 van de kolom (hero en slot-CTA). */
export function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
      {["left-1/4", "left-1/2", "left-3/4"].map((pos) => (
        <span key={pos} className={cn("absolute inset-y-0 w-px -translate-x-px bg-[var(--hc-border)] opacity-60", pos)} />
      ))}
    </div>
  );
}

/** Radiale gloed onderaan hero en slot-CTA. */
export function Glow({ top, height }: { top: number; height: number }) {
  return (
    <div
      aria-hidden
      className="hc-glow pointer-events-none absolute left-1/2 w-[1100px] max-w-none -translate-x-1/2"
      style={{ top, height }}
    />
  );
}
