"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  // "v3" = Geist Mono in de v3-tokens (site-header en -footer); "default" = de oude stijl,
  // nog gebruikt door de landingsfooter.
  variant?: "default" | "v3";
};

// EN / NL-wissel. `usePathname()` uit @/i18n/navigation geeft het pad zónder prefix,
// dus dezelfde href met een andere `locale` levert de vertaalde URL op. Op
// Sanity-detailpagina's verwijst dat naar dezelfde slug in de andere taal; de
// detailpagina redirect dan zelf naar de vertaalde slug (of geeft een 404).
export function LanguageSwitcher({ className = "", variant = "default" }: Props) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("LanguageSwitcher");
  const v3 = variant === "v3";

  return (
    <nav
      aria-label={t("label")}
      className={cn(
        "flex items-center",
        v3 ? "hc-mono gap-1.5 text-[var(--hc-fg-subtle)]" : "gap-2 font-heading text-xs uppercase tracking-[0.18em]",
        className
      )}
    >
      {routing.locales.map((l, i) => (
        <span key={l} className={cn("flex items-center", v3 ? "gap-1.5" : "gap-2")}>
          {i > 0 && (
            <span aria-hidden="true" className={v3 ? undefined : "opacity-40"}>
              /
            </span>
          )}
          {l === locale ? (
            <span aria-current="true" className={v3 ? "text-[var(--hc-fg)]" : "text-accent"}>
              {t(l)}
            </span>
          ) : (
            <Link
              href={pathname}
              locale={l}
              hrefLang={l}
              className={v3 ? "transition-colors hover:text-[var(--hc-fg)]" : "hover:text-accent transition"}
            >
              {t(l)}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
