// Zet een Sanity-post om in wat de insights-banden tonen. Alles wat in Sanity ontbreekt (datum,
// auteur, beeld, excerpt) blijft hier undefined/null, zodat een component het weglaat in plaats van
// een lege regel of een losse scheidingspunt te tonen.
import type { Locale } from "@/i18n/routing";
import type { Post } from "@/sanity/lib/getPosts";
import { urlFor } from "@/sanity/lib/image";
import { INSIGHTS_HREF } from "@/content/shared/company-pages/insights";

export type PostImageView = { src: string; alt: string };

export type PostCardView = {
  href: string;
  title: string;
  excerpt?: string;
  /** Al geformatteerd in de paginataal ("26 May 2025" / "26 mei 2025"); hoofdletters via CSS. */
  date?: string;
  author?: string;
  image: PostImageView | null;
};

/** "26 May 2025" (EN, en-GB-stijl) / "26 mei 2025" (NL), in de tijdzone van de site. */
export function formatPostDate(iso: string | undefined, locale: Locale): string | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat(locale === "nl" ? "nl-NL" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  })
    .format(date)
    .replace(".", "");
}

export function postHref(post: Pick<Post, "slug">): string {
  return `${INSIGHTS_HREF}/${post.slug.current}`;
}

/** Beeld in 16:10, zoals de Insight card (Figma 100:847) en "Latest" (101:1014). */
export function toPostCardView(post: Post, locale: Locale, width = 800): PostCardView {
  return {
    href: postHref(post),
    title: post.title,
    excerpt: post.excerpt?.trim() || undefined,
    date: formatPostDate(post.publishedAt, locale),
    author: post.author?.name?.trim() || undefined,
    image: post.mainImage?.asset
      ? {
          src: urlFor(post.mainImage).width(width).height(Math.round(width / 1.6)).auto("format").url(),
          // Het beeld staat naast de titel; zonder eigen alt-tekst is het decoratief.
          alt: post.mainImage.alt?.trim() || "",
        }
      : null,
  };
}
