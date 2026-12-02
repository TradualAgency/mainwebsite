import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getNav, type NavLink } from "@/content";
import { site } from "@/content/site";
import { Logo } from "@/components/v3/logo";
import { LanguageSwitcher } from "@/components/language-switcher";

type Column = { title: string; links: (NavLink & { external?: boolean })[] };

// Site-footer in het v3-ontwerp (Figma 15:606): lichte band met de 1448px-kolom.
export async function SiteFooter() {
  const locale = (await getLocale()) as Locale;
  const { footerNav } = getNav(locale);
  const t = await getTranslations("Chrome.footer");

  const columns: Column[] = [
    { title: t("services"), links: footerNav.services },
    { title: t("industries"), links: footerNav.industries },
    { title: t("company"), links: footerNav.company },
    {
      title: t("contact"),
      links: [
        { label: t("bookCall"), href: "/book-a-call" },
        { label: t("sendMessage"), href: "/contact" },
        { label: site.email.general, href: `mailto:${site.email.general}`, external: true },
      ],
    },
  ];

  return (
    // hc-root (Geist) buiten, thema binnen: .hc-root zet een donkere achtergrond buiten elke
    // @layer, dus een bg-utility op hetzelfde element verliest het. Zelfde opbouw als Band.
    <footer className="hc-root">
      <div className="hc-light bg-[var(--hc-bg)]">
        <div className="mx-auto flex w-full max-w-[1448px] flex-col gap-16 border-[var(--hc-border)] px-6 pt-16 pb-12 min-[1448px]:border-x md:px-12">
          <div className="flex flex-col gap-12 lg:flex-row">
            <div className="flex w-full max-w-[320px] shrink-0 flex-col gap-4">
              <Logo tone="light" />
              <p className="hc-body-s text-[var(--hc-fg-muted)]">{t("tagline")}</p>
              <a
                href={`mailto:${site.email.general}`}
                className="hc-mono self-start text-[var(--hc-fg)] hover:underline hover:underline-offset-4"
              >
                {site.email.general}
              </a>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-x-12 gap-y-10 md:grid-cols-4 md:gap-x-12">
              {columns.map((column) => (
                <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
                  <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{column.title}</p>
                  <ul className="hc-body-s flex flex-col gap-3 text-[var(--hc-fg-muted)]">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        {link.external ? (
                          <a href={link.href} className="break-words transition-colors hover:text-[var(--hc-fg)]">
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href} className="transition-colors hover:text-[var(--hc-fg)]">
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          <div className="hc-mono flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hc-border)] pt-6 text-[var(--hc-fg-subtle)]">
            <p>{t("rights", { year: new Date().getFullYear(), name: site.name })}</p>
            <LanguageSwitcher variant="v3" />
          </div>
        </div>
      </div>
    </footer>
  );
}
