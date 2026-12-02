import { getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getNav, type NavMegaChild } from "@/content";
import { getFeaturedProjects } from "@/sanity/lib/getProjects";
import { urlFor } from "@/sanity/lib/image";
import { SiteHeaderClient } from "./site-header-client";

// Maximaal drie cases in het "Our work"-paneel; meer past niet naast de introkolom.
const MAX_CASES = 3;

// Uitgelichte cases uit Sanity voor het mega-menu. Faalt Sanity, dan valt "Our work" terug
// op een gewone link: een kapotte header op elke pagina is erger dan een paneel minder.
async function getNavCases(locale: Locale): Promise<NavMegaChild[]> {
  try {
    const projects = await getFeaturedProjects(locale);
    return projects.slice(0, MAX_CASES).map((project) => ({
      label: project.title,
      href: `/our-work/${project.slug.current}`,
      // Geen klantnaam boven een titel die al de klantnaam is (bv. "Plumelle").
      eyebrow:
        project.client && project.client.trim().toLowerCase() !== project.title.trim().toLowerCase()
          ? project.client
          : undefined,
      description: (project.tags ?? []).slice(0, 3).join(" · "),
      image: project.mainImage?.asset
        ? urlFor(project.mainImage).width(640).height(360).fit("crop").auto("format").url()
        : undefined,
    }));
  } catch (error) {
    console.error("[site-header] featured projects ophalen mislukt", error);
    return [];
  }
}

// Server-deel van de site-header: haalt nav-data en cases op en geeft ze als props door
// aan de client-header (die de open/dicht-state van de panelen beheert).
export async function SiteHeader() {
  const locale = (await getLocale()) as Locale;
  const cases = await getNavCases(locale);
  const { mainNav, headerCtas } = getNav(locale, { cases });

  return <SiteHeaderClient mainNav={mainNav} headerCtas={headerCtas} />;
}
