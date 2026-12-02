import type { PortableTextBlock } from "@sanity/types";
import type { ArticleCtaContent } from "@/content/company-pages/insights";
import { cn } from "@/lib/utils";
import { Band, ConceptButton } from "@/components/v3/primitives";
import { V3PortableText, getArticleHeadings } from "@/components/v3/portable-text";
import { ArticleToc, type TocItem } from "./article-toc";

// Artikelbody (Figma 111:1358): drie cellen naast elkaar, gescheiden door 1px lijnen.
//
// - Links (260px, vanaf xl) de inhoudsopgave "On this page", plakkend naast de tekst. Opgebouwd uit
//   de h2-koppen van de body (kopblokken en "Titel + tekst"); heeft een artikel alleen h3-koppen, dan
//   die. Zonder koppen vervalt de kolom helemaal en schuift de tekst op, zonder lege cel.
// - Midden de tekst (V3PortableText in artikelmodus), max. 680px breed voor de leesbaarheid, met
//   onderaan "Written by" als de post een auteur heeft.
// - Rechts (280px, vanaf lg) de CTA-kaart. Onder lg één kolom: de kaart komt onder de tekst.
// Tussen lg en xl is er geen ruimte voor drie kolommen; daar vervalt de inhoudsopgave.

function CtaCard({ content }: { content: ArticleCtaContent }) {
  return (
    <div className="flex flex-col gap-3 rounded-[12px] border border-[var(--hc-border)] bg-[var(--hc-bg-100)] p-6">
      <p className="hc-mono-label text-[var(--hc-gold)]">{content.eyebrow}</p>
      <p className="hc-h4 text-[var(--hc-fg)]">{content.title}</p>
      <p className="hc-body-s text-[var(--hc-fg-muted)]">{content.body}</p>
      <div aria-hidden className="h-1" />
      <div>
        <ConceptButton href={content.button.href} size="sm">
          {content.button.label}
        </ConceptButton>
      </div>
    </div>
  );
}

export function ArticleBody({
  body,
  tocLabel,
  author,
  writtenByLabel,
  cta,
}: {
  body?: PortableTextBlock[];
  tocLabel: string;
  author?: string;
  writtenByLabel: string;
  cta: ArticleCtaContent;
}) {
  const headings = getArticleHeadings(body);
  const h2 = headings.filter((heading) => heading.level === 2);
  const tocItems: TocItem[] = (h2.length > 0 ? h2 : headings).map(({ id, text }) => ({ id, text }));
  const hasToc = tocItems.length > 0;
  const hasBody = Boolean(body && body.length > 0);

  return (
    <Band
      tone="light"
      innerClassName={cn(
        "grid",
        hasToc
          ? "lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[260px_minmax(0,1fr)_280px]"
          : "lg:grid-cols-[minmax(0,1fr)_280px]"
      )}
    >
      {hasToc && (
        <div className="hidden border-r border-[var(--hc-border)] px-8 py-16 xl:block">
          <div className="sticky top-[100px] max-h-[calc(100vh-132px)] overflow-y-auto">
            <ArticleToc label={tocLabel} items={tocItems} />
          </div>
        </div>
      )}

      <div className="min-w-0 px-6 pt-12 pb-16 md:px-12 lg:px-16 lg:pt-16 lg:pb-24">
        <div className="flex max-w-[680px] flex-col gap-5">
          {hasBody && <V3PortableText value={body!} variant="article" />}
          {author && (
            <dl
              className={cn(
                "flex flex-wrap items-baseline gap-2 border-t border-[var(--hc-border)] pt-6",
                !hasBody && "border-t-0 pt-0"
              )}
            >
              <dt className="hc-mono-label text-[var(--hc-fg-subtle)]">{writtenByLabel}</dt>
              <dd className="hc-mono text-[var(--hc-fg)]">{author}</dd>
            </dl>
          )}
        </div>
      </div>

      <aside className="border-t border-[var(--hc-border)] px-6 py-12 md:px-12 lg:border-t-0 lg:border-l lg:px-6 lg:py-16">
        <div className="max-w-[420px] lg:max-w-none">
          <CtaCard content={cta} />
        </div>
      </aside>
    </Band>
  );
}
