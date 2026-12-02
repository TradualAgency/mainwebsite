import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SectionLabel } from "@/components/v3/primitives";
import type { NavMegaChild, NavMegaItem } from "@/content/types";
import { cn } from "@/lib/utils";

type MegaPanelProps = {
  item: NavMegaItem;
  open: boolean;
  panelId: string;
  pathname: string;
};

// Volledig "stretched link"-patroon: de titel-link spant via ::after de hele cel, zodat de
// cel klikbaar is zonder <a> in <a> te nesten (de sub-links van Agentic Readiness liggen er
// met z-10 bovenop).
const stretchedLink =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[var(--hc-gold)]";

function isActive(pathname: string, href: string) {
  return pathname === href;
}

/**
 * Mega-paneel onder de 68px-balk van de site-header. Het hangt met inset-x-0/top-full aan
 * <header> (sticky = containing block), niet aan zijn trigger, dus het is altijd schermbreed.
 * Het blijft wel een React-kind van het nav-item: hover en focus bubbelen via de fiber-boom,
 * zodat het paneel open blijft zodra de cursor of focus erin komt.
 */
export function MegaPanel({ item, open, panelId, pathname }: MegaPanelProps) {
  const count = item.children.length;

  return (
    <div
      id={panelId}
      className={cn(
        "absolute inset-x-0 top-full border-b border-[var(--hc-border)] bg-[var(--hc-bg)] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)]",
        "transition-[opacity,transform,visibility] duration-150 ease-out motion-reduce:transition-none",
        open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1448px] border-[var(--hc-border)] min-[1448px]:border-x">
        {/* Introkolom: zelfde 48px-inspringing als het logo erboven. */}
        <div className="flex w-[300px] shrink-0 flex-col gap-4 border-r border-[var(--hc-border)] py-8 pr-8 pl-12 xl:w-[320px]">
          <SectionLabel>{item.label}</SectionLabel>
          <p className="hc-body-s text-[var(--hc-fg-muted)]">{item.panelIntro}</p>
          <Link
            href={item.panelCta.href}
            className="hc-button group mt-auto inline-flex items-center gap-2 self-start pt-4 text-[var(--hc-fg)] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]"
          >
            {item.panelCta.label}
            <ArrowRight
              aria-hidden
              size={14}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>

        {item.layout === "cases" ? (
          <div
            className={cn(
              "grid flex-1 gap-px bg-[var(--hc-border)]",
              count >= 3 ? "grid-cols-3" : count === 2 ? "grid-cols-2" : "grid-cols-1",
            )}
          >
            {item.children.map((child) => (
              <CaseCell key={child.href} child={child} wide={count === 1} active={isActive(pathname, child.href)} />
            ))}
          </div>
        ) : (
          <ul
            className={cn(
              "grid flex-1 gap-px bg-[var(--hc-border)]",
              // Vijf diensten: één rij vanaf xl; daaronder 2+2+1 met de laatste tegel over de volle breedte.
              count >= 5
                ? "grid-cols-2 xl:grid-cols-5 max-xl:[&>li:last-child:nth-child(odd)]:col-span-2"
                : count === 4
                  ? "grid-cols-2 xl:grid-cols-4"
                  : count === 3
                    ? "grid-cols-3"
                    : "grid-cols-2",
            )}
          >
            {item.children.map((child, index) => (
              <LinkCell
                key={child.href}
                child={child}
                index={item.layout === "indexed" ? String(index + 1).padStart(2, "0") : undefined}
                pathname={pathname}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function LinkCell({ child, index, pathname }: { child: NavMegaChild; index?: string; pathname: string }) {
  const active = isActive(pathname, child.href);
  const subLinks = child.children ?? [];
  const arrow = (
    <ArrowUpRight
      aria-hidden
      size={16}
      strokeWidth={1.5}
      className="shrink-0 text-[var(--hc-fg-subtle)] transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--hc-fg)] motion-reduce:transition-none"
    />
  );

  return (
    <li
      className={cn(
        "group relative flex flex-col gap-3 p-6 transition-colors xl:p-8",
        active
          ? "bg-[var(--hc-bg-100)]"
          : "bg-[var(--hc-bg)] focus-within:bg-[var(--hc-bg-100)] hover:bg-[var(--hc-bg-100)]",
      )}
    >
      {index ? (
        <div className="flex items-start justify-between gap-4">
          <span className="hc-mono-label text-[var(--hc-gold)]">{index}</span>
          {arrow}
        </div>
      ) : null}
      <div className="flex items-start justify-between gap-4">
        <Link
          href={child.href}
          aria-current={active ? "page" : undefined}
          className={cn("text-[15px] leading-[1.3] font-medium tracking-[-0.01em] text-[var(--hc-fg)]", stretchedLink)}
        >
          {child.label}
        </Link>
        {!index && arrow}
      </div>
      <p className="text-[13px] leading-[1.5] text-[var(--hc-fg-muted)]">{child.description}</p>
      {subLinks.length > 0 && (
        <ul className="relative z-10 mt-auto flex flex-col gap-2 border-t border-[var(--hc-border)] pt-4">
          {subLinks.map((sub) => {
            const subActive = isActive(pathname, sub.href);
            return (
              <li key={sub.href}>
                <Link
                  href={sub.href}
                  aria-current={subActive ? "page" : undefined}
                  className={cn(
                    "hc-body-s group/sub inline-flex items-center gap-2 transition-colors hover:text-[var(--hc-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]",
                    subActive ? "text-[var(--hc-fg)]" : "text-[var(--hc-fg-muted)]",
                  )}
                >
                  <span aria-hidden className="text-[var(--hc-fg-subtle)]">
                    &rarr;
                  </span>
                  {sub.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

function CaseCell({ child, wide, active }: { child: NavMegaChild; wide: boolean; active: boolean }) {
  return (
    <div
      className={cn(
        "group relative flex gap-5 p-6 transition-colors xl:p-8",
        wide ? "flex-row items-center gap-8" : "flex-col",
        active
          ? "bg-[var(--hc-bg-100)]"
          : "bg-[var(--hc-bg)] focus-within:bg-[var(--hc-bg-100)] hover:bg-[var(--hc-bg-100)]",
      )}
    >
      {child.image && (
        <div
          className={cn(
            "overflow-hidden border border-[var(--hc-border)] bg-[var(--hc-bg-100)]",
            wide ? "aspect-[16/9] w-[42%] max-w-[420px] shrink-0" : "h-32 w-full xl:h-36",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={child.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
      )}
      <div className="flex min-w-0 flex-col gap-2">
        {child.eyebrow && <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{child.eyebrow}</p>}
        <Link
          href={child.href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "font-medium tracking-[-0.01em] text-[var(--hc-fg)]",
            wide ? "text-[20px] leading-[1.25]" : "text-[15px] leading-[1.3]",
            stretchedLink,
          )}
        >
          {child.label}
        </Link>
        {child.description && <p className="hc-mono text-[var(--hc-fg-subtle)]">{child.description}</p>}
      </div>
    </div>
  );
}
