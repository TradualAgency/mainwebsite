import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import { toLocale, type Locale } from "@/i18n/routing";
import { absoluteUrl, localizedAlternates } from "@/lib/seo";
import { getInsightArticleCopy } from "@/content/company-pages/insights";
import { getPostBySlug, getPostSlugs, getRelatedPosts, getTranslatedPostSlug } from "@/sanity/lib/getPosts";
import { urlFor } from "@/sanity/lib/image";
import { FaqAccordion } from "@/components/v3/faq-accordion";
import { CtaBand } from "@/components/v3/cta-band";
import { ArticleHero, type ArticleHeroMeta } from "@/containers/insights/article-hero";
import { ArticleBody } from "@/containers/insights/article-body";
import { RelatedPosts } from "@/containers/insights/related-posts";
import { formatPostDate, toPostCardView } from "@/containers/insights/post-view";

type Params = Promise<{ locale: Locale; slug: string }>;

// Vangnet; een publish in Sanity ververst de pagina direct via /api/revalidate.
export const revalidate = 3600;

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const slugs = await getPostSlugs(toLocale(params.locale));
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, locale);

  if (!post) {
    return { title: getInsightArticleCopy(locale).notFound };
  }

  const ogImage = post.mainImage ? urlFor(post.mainImage).width(1200).height(630).url() : undefined;
  // seoTitle bevat in Studio zelf al "| Tradual"; absolute voorkomt dat het layout-template
  // ("%s | Tradual") er nog een keer achter plakt (zelfde aanpak als /our-work/[id]).
  const title = post.seoTitle ? { absolute: post.seoTitle } : post.title;
  const description = post.seoDescription || post.excerpt;

  return {
    title,
    description,
    alternates: localizedAlternates(locale, {
      [locale]: `/insights/${post.slug.current}`,
      ...Object.fromEntries(
        (post._translations ?? []).filter((t) => t?.slug && t.language).map((t) => [t.language, `/insights/${t.slug}`])
      ),
    }),
    openGraph: {
      type: "article",
      title: post.seoTitle || post.title,
      description,
      publishedTime: post.publishedAt,
      images: ogImage ? [{ url: ogImage, alt: post.mainImage?.alt || post.title }] : undefined,
    },
  };
}

// Artikelpagina in v3 (Figma "Article — desktop" 111:1338; geen mobiel ontwerp): hero met beeld,
// body met inhoudsopgave en CTA-kaart, de FAQ van de post (alleen als die er is; niet in Figma),
// "Keep reading" en de slot-CTA van de company pages. De layout rendert al een <main>.
export default async function InsightArticlePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await getPostBySlug(slug, locale);

  if (!post) {
    // Bestaat de slug wel in een andere taal en heeft die een vertaling in deze
    // locale (bv. via de taalswitcher)? Dan door naar de vertaalde slug.
    const translated = await getTranslatedPostSlug(slug, locale);
    if (translated) redirect({ href: `/insights/${translated}`, locale });
    notFound();
  }

  const copy = getInsightArticleCopy(locale);
  const related = await getRelatedPosts(
    post._id,
    (post.categories ?? []).map((c) => c._id),
    locale,
  );

  const author = post.author?.name?.trim() || undefined;
  const date = formatPostDate(post.publishedAt, locale);
  const meta: ArticleHeroMeta[] = [
    ...(author ? [{ label: copy.byLabel, value: author }] : []),
    ...(date ? [{ label: copy.publishedLabel, value: date }] : []),
  ];
  const heroImage = post.mainImage?.asset
    ? { src: urlFor(post.mainImage).width(2400).auto("format").url(), alt: post.mainImage.alt?.trim() || "" }
    : undefined;

  // CTA-kaart naast de tekst: per post te overschrijven in Sanity (serviceCta), per veld terugvallend
  // op de standaard (Revenue Leak Audit, Figma 111:1505); de knop alleen met label én href.
  const serviceCta = post.serviceCta;
  const cta = {
    eyebrow: serviceCta?.eyebrow || copy.cta.eyebrow,
    title: serviceCta?.heading || copy.cta.title,
    body: serviceCta?.body || copy.cta.body,
    button:
      serviceCta?.button?.href && serviceCta.button.label
        ? { label: serviceCta.button.label, href: serviceCta.button.href }
        : copy.cta.button,
  };

  const url = absoluteUrl(locale, `/insights/${post.slug.current}`);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.publishedAt,
    image: post.mainImage ? urlFor(post.mainImage).width(1200).height(630).url() : undefined,
    author: post.author ? { "@type": "Person", name: post.author.name } : undefined,
    publisher: { "@type": "Organization", name: "Tradual" },
    mainEntityOfPage: url,
    inLanguage: locale,
  };

  return (
    <div className="hc-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleHero
        label={copy.heroLabel}
        title={post.title}
        dek={post.excerpt?.trim() || undefined}
        meta={meta}
        cta={post.heroCta?.href && post.heroCta.label ? post.heroCta : undefined}
        image={heroImage}
      />
      <ArticleBody
        body={post.body}
        tocLabel={copy.tocLabel}
        author={author}
        writtenByLabel={copy.writtenByLabel}
        cta={cta}
      />
      {post.faq && post.faq.length > 0 && (
        <FaqAccordion
          content={{ label: copy.faqLabel, title: post.faqTitle || copy.faqTitle, items: post.faq }}
          tone="light"
        />
      )}
      <RelatedPosts content={copy.related} posts={related.map((p) => toPostCardView(p, locale))} />
      <CtaBand content={copy.finalCta} />
    </div>
  );
}
