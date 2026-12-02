"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { Nav } from "@/content";
// Uit types, niet uit "@/content": die index trekt alle copy van beide talen de client-bundle in.
import { isMegaItem, type NavMegaItem } from "@/content/types";
import { site } from "@/content/site";
import { Logo } from "@/components/v3/logo";
import { ConceptButton } from "@/components/v3/primitives";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";
import { MegaPanel } from "./mega-panel";

type Props = Pick<Nav, "mainNav" | "headerCtas">;

// Genadetijd voordat een mega-paneel sluit. Bij de oversteek van trigger naar paneel ligt de
// 1px onderrand van de balk ertussen, en bij een schuine muisbeweging glipt de cursor soms
// even buiten beide; zonder uitstel klapt het paneel dan dicht. 200ms dekt een trage beweging
// en blijft onder de ~300ms waarop een menu "blijft hangen" gaat voelen.
const PANEL_CLOSE_DELAY_MS = 200;

// Breekpunt waarop de desktop-nav verschijnt (Tailwind lg).
const DESKTOP_QUERY = "(min-width: 1024px)";

function panelIdFor(href: string) {
  // Deterministisch, dus SSR en client komen op dezelfde id uit.
  return `nav-panel${href.replace(/\//g, "-")}`;
}

// Actief = de pagina zelf of een subpagina ervan.
function isSectionActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeaderClient({ mainNav, headerCtas }: Props) {
  const t = useTranslations("Chrome.header");
  const pathname = usePathname();

  // Gesleuteld op href: met een gedeelde boolean opende hover over het ene item ook het
  // paneel van het andere.
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  // Sluit alles bij navigatie. Tijdens render (i.p.v. in een effect), zodat er geen extra
  // render-cyclus nodig is. Ook het desktop-paneel: na navigatie vanaf toetsenbordfocus komt
  // er nooit een mouseleave.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setOpenMobileGroup(null);
  }

  // Eén gedeelde timer voor alle panelen: openen van Industries annuleert zo ook de lopende
  // sluiter van Services, en de wissel gebeurt meteen.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Na Escape zetten we de focus terug op de trigger; die focus mag het paneel niet meteen
  // weer openen.
  const suppressFocusOpen = useRef(false);
  const headerRef = useRef<HTMLElement>(null);

  const cancelPendingClose = () => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openPanel = (href: string) => {
    cancelPendingClose();
    setOpenMenu(href);
  };

  // Direct sluiten (blur, Escape). Functionele guard: bij een snelle diagonale beweging
  // (leave A → enter B → late leave A) mag de sluiter van A paneel B niet dichtgooien.
  const closePanelNow = (href: string) => {
    cancelPendingClose();
    setOpenMenu((cur) => (cur === href ? null : cur));
  };

  // Uitgesteld sluiten, voor de muis. Bereikt de cursor het paneel, dan vuurt onMouseEnter
  // op het nav-item (het paneel is een React-kind ervan) en annuleert openPanel de timer.
  const closePanelSoon = (href: string) => {
    cancelPendingClose();
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      setOpenMenu((cur) => (cur === href ? null : cur));
    }, PANEL_CLOSE_DELAY_MS);
  };

  useEffect(
    () => () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    },
    [],
  );

  // Open desktop-paneel: Escape sluit ook als de focus er niet in staat (geopend met de
  // muis), en een klik buiten de header sluit het.
  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu]);

  // Draai je naar desktopbreedte terwijl het mobiele menu open is, dan verdwijnt de knop;
  // zonder deze reset bleef de scroll-lock hangen.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Fullscreen mobiel menu: pagina eronder niet laten scrollen, en Escape sluit.
  useEffect(() => {
    if (!mobileOpen) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const desktopItem = (item: Props["mainNav"][number]) => {
    const active = isSectionActive(pathname, item.href);
    const linkClass = cn(
      "hc-body-s flex items-center gap-1 transition-colors hover:text-[var(--hc-fg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hc-gold)]",
      active ? "text-[var(--hc-fg)]" : "text-[var(--hc-fg-muted)]",
    );

    if (!isMegaItem(item)) {
      return (
        <li key={item.href} className="flex items-center">
          <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={linkClass}>
            {item.label}
          </Link>
        </li>
      );
    }

    const panelId = panelIdFor(item.href);
    const isPanelOpen = openMenu === item.href;
    return (
      // Bewust géén `relative`: het paneel hangt aan <header>. Het item rekt op tot de volle
      // balkhoogte, zodat er tussen label en paneel geen dode zone zit.
      <li
        key={item.href}
        className="flex items-center"
        onMouseEnter={() => openPanel(item.href)}
        onMouseLeave={() => closePanelSoon(item.href)}
        // onFocus/onBlur bubbelen (focusin/focusout): één paar dekt trigger én paneel-links.
        onFocus={() => {
          if (suppressFocusOpen.current) {
            suppressFocusOpen.current = false;
            return;
          }
          openPanel(item.href);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closePanelNow(item.href);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          closePanelNow(item.href);
          // Focus stond mogelijk op een link in het (nu onzichtbare) paneel: terug naar de trigger.
          const trigger = e.currentTarget.querySelector<HTMLAnchorElement>("a[aria-controls]");
          if (trigger && document.activeElement !== trigger) {
            suppressFocusOpen.current = true;
            trigger.focus();
          }
        }}
      >
        <Link
          href={item.href}
          aria-expanded={isPanelOpen}
          aria-controls={panelId}
          aria-current={pathname === item.href ? "page" : undefined}
          className={cn(linkClass, isPanelOpen && "text-[var(--hc-fg)]")}
        >
          {item.label}
          <ChevronDown
            aria-hidden
            size={12}
            strokeWidth={1.75}
            className={cn(
              "text-[var(--hc-fg-subtle)] transition-transform duration-150 motion-reduce:transition-none",
              isPanelOpen && "rotate-180",
            )}
          />
        </Link>
        <MegaPanel item={item} open={isPanelOpen} panelId={panelId} pathname={pathname} />
      </li>
    );
  };

  return (
    <header ref={headerRef} className="hc-root hc-dark sticky top-0 z-50 bg-[var(--hc-bg)]">
      <div className="h-[58px] border-b border-[var(--hc-border)] lg:h-[68px]">
        <div className="mx-auto flex h-full w-full max-w-[1448px] items-stretch justify-between gap-6 px-4 sm:px-6 md:px-12">
          <div className="flex items-stretch gap-8 xl:gap-12">
            <div className="flex items-center">
              <Logo tone="dark" />
            </div>
            <nav aria-label={t("mainNav")} className="hidden lg:flex">
              <ul className="flex items-stretch gap-6 xl:gap-8">{mainNav.map(desktopItem)}</ul>
            </nav>
          </div>

          {/* Desktop: taal + beide knoppen. De secundaire knop pas vanaf xl, anders past de rij
              bij 1024px niet (zeker niet met de Nederlandse labels). */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher variant="v3" className="mr-1" />
            <ConceptButton
              href={headerCtas.secondary.href}
              variant="secondary"
              size="sm"
              className="hidden xl:inline-flex"
            >
              {headerCtas.secondary.label}
            </ConceptButton>
            <ConceptButton href={headerCtas.primary.href} size="sm">
              {headerCtas.primary.label}
            </ConceptButton>
          </div>

          {/* Mobiel (Figma 37:894): primaire knop + menuknop. */}
          <div className="flex items-center gap-3 lg:hidden">
            <ConceptButton href={headerCtas.primary.href} size="sm">
              {headerCtas.primary.label}
            </ConceptButton>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? t("closeMenu") : t("menu")}
              aria-expanded={mobileOpen}
              aria-controls="site-mobile-menu"
              className="relative size-10 -mr-2 text-[var(--hc-fg)] focus-visible:outline-2 focus-visible:outline-[var(--hc-gold)]"
            >
              {/* Twee lijnen ("=") uit de Figma, die naar een kruis draaien. */}
              <span
                aria-hidden
                className={cn(
                  "absolute left-1/2 h-px w-[18px] -translate-x-1/2 bg-current transition-[top,transform] duration-200 motion-reduce:transition-none",
                  mobileOpen ? "top-1/2 rotate-45" : "top-[calc(50%-3.5px)]",
                )}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute left-1/2 h-px w-[18px] -translate-x-1/2 bg-current transition-[top,transform] duration-200 motion-reduce:transition-none",
                  mobileOpen ? "top-1/2 -rotate-45" : "top-[calc(50%+3.5px)]",
                )}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Zachte verduistering van de pagina onder een open mega-paneel. -z-10 binnen de
          stacking context van de header: boven de pagina, onder balk en paneel. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-x-0 top-[68px] bottom-0 -z-10 hidden bg-[#0d1311]/40 transition-opacity duration-150 motion-reduce:transition-none lg:block",
          openMenu ? "opacity-100" : "opacity-0",
        )}
      />

      <MobileMenu
        open={mobileOpen}
        mainNav={mainNav}
        headerCtas={headerCtas}
        pathname={pathname}
        openGroup={openMobileGroup}
        onToggleGroup={(href) => setOpenMobileGroup((cur) => (cur === href ? null : href))}
        label={t("menu")}
      />
    </header>
  );
}

function MobileMenu({
  open,
  mainNav,
  headerCtas,
  pathname,
  openGroup,
  onToggleGroup,
  label,
}: Props & {
  open: boolean;
  pathname: string;
  openGroup: string | null;
  onToggleGroup: (href: string) => void;
  label: string;
}) {
  // Geen portal nodig: de header heeft geen transform of backdrop-filter, dus `fixed` hangt
  // hier gewoon aan de viewport. top-[58px] laat de balk met het kruis als sluitknop staan.
  return (
    <div
      id="site-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={cn(
        "fixed inset-x-0 top-[58px] bottom-0 z-40 overflow-y-auto overscroll-contain bg-[var(--hc-bg)] transition-[opacity,visibility] duration-200 motion-reduce:transition-none lg:hidden",
        open ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
      )}
    >
      <div className="flex min-h-full flex-col px-4 pt-2 pb-8 sm:px-6">
        <nav>
          <ul className="flex flex-col">
            {mainNav.map((item) => {
              const active = isSectionActive(pathname, item.href);
              const rowClass = cn(
                "flex w-full items-center justify-between py-4 text-[18px] leading-[1.3] font-medium tracking-[-0.01em] transition-colors",
                active ? "text-[var(--hc-fg)]" : "text-[var(--hc-fg)]/90 hover:text-[var(--hc-fg)]",
              );

              if (!isMegaItem(item)) {
                return (
                  <li key={item.href} className="border-b border-[var(--hc-border)]">
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={rowClass}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const expanded = openGroup === item.href;
              const groupId = `mobile-group${item.href.replace(/\//g, "-")}`;
              return (
                <li key={item.href} className="border-b border-[var(--hc-border)]">
                  {/* Eén groep tegelijk open, anders wordt het een lange lijst in een paneel dat al scrolt. */}
                  <button
                    type="button"
                    onClick={() => onToggleGroup(item.href)}
                    aria-expanded={expanded}
                    aria-controls={groupId}
                    className={rowClass}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      size={18}
                      strokeWidth={1.5}
                      className={cn(
                        "text-[var(--hc-fg-subtle)] transition-transform duration-200 motion-reduce:transition-none",
                        expanded && "rotate-180",
                      )}
                    />
                  </button>
                  {expanded && <MobileGroup id={groupId} item={item} pathname={pathname} />}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <ConceptButton href={headerCtas.primary.href} className="w-full">
            {headerCtas.primary.label}
          </ConceptButton>
          <ConceptButton href={headerCtas.secondary.href} variant="secondary" className="w-full">
            {headerCtas.secondary.label}
          </ConceptButton>
          <div className="flex items-center justify-between gap-4 pt-5">
            <LanguageSwitcher variant="v3" />
            <a
              href={`mailto:${site.email.general}`}
              className="hc-mono text-[var(--hc-fg-subtle)] transition-colors hover:text-[var(--hc-fg)]"
            >
              {site.email.general}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileGroup({ id, item, pathname }: { id: string; item: NavMegaItem; pathname: string }) {
  return (
    <div id={id} className="flex flex-col gap-1 pb-5">
      <ul className="flex flex-col">
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              aria-current={pathname === child.href ? "page" : undefined}
              className="flex flex-col gap-0.5 py-2.5"
            >
              {child.eyebrow && <span className="hc-mono-label text-[var(--hc-fg-subtle)]">{child.eyebrow}</span>}
              <span
                className={cn(
                  "text-[15px] leading-[1.35]",
                  pathname === child.href ? "text-[var(--hc-fg)]" : "text-[var(--hc-fg-muted)]",
                )}
              >
                {child.label}
              </span>
            </Link>
            {child.children && child.children.length > 0 && (
              <ul className="mb-1 ml-1 flex flex-col border-l border-[var(--hc-border)] pl-4">
                {child.children.map((sub) => (
                  <li key={sub.href}>
                    <Link
                      href={sub.href}
                      aria-current={pathname === sub.href ? "page" : undefined}
                      className={cn(
                        "block py-2 text-[14px] leading-[1.35]",
                        pathname === sub.href ? "text-[var(--hc-fg)]" : "text-[var(--hc-fg-subtle)]",
                      )}
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <Link
        href={item.panelCta.href}
        className="hc-button mt-2 inline-flex items-center gap-2 self-start text-[var(--hc-fg)] hover:underline hover:underline-offset-4"
      >
        {item.panelCta.label}
        <span aria-hidden>&rarr;</span>
      </Link>
    </div>
  );
}
