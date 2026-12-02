import type { InsightsAllContent, InsightsRequestTopicContent } from "@/content/company-pages/insights";
import { cn } from "@/lib/utils";
import { Band, CellGrid, SectionHeader } from "@/components/v3/primitives";
import { CardEyebrow, CardLink, PostCard } from "@/components/v3/post-card";
import type { PostCardView } from "./post-view";

// "02 — All articles" op /insights (Figma 101:889, mobiel 102:962): alle posts behalve de nieuwste
// (die staat in "Latest"), in een driekoloms raster, en als laatste cel altijd "Request a topic".
//
// - De cel "Request a topic" vult de rest van zijn rij (1, 2 of 3 kolommen), zodat het raster nooit
//   op een lege cel eindigt (zelfde aanpak als "Your store next" in our-work/more-work.tsx).
// - Geen posts in het raster maar wel een "Latest" (precies één post): geen kop "All articles",
//   alleen de cel "Request a topic" als afsluitende rij onder "Latest".
// - Helemaal geen posts: de kop blijft, met emptyState als intro, plus de cel "Request a topic".
// - Onder lg één kolom met 48px opzij vanaf md, gelijk met de sectiekop, zoals de andere
//   v3-kaartrasters; vanaf lg 32px per cel zoals de Insight card in Figma.

const REQUEST_SPAN: Record<number, string> = {
  1: "",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

function RequestTopicCell({ content, span }: { content: InsightsRequestTopicContent; span: number }) {
  return (
    <article
      className={cn(
        "group relative flex flex-col justify-end gap-3 bg-[var(--hc-bg-100)] px-6 py-8 md:px-12 lg:px-8",
        REQUEST_SPAN[span],
        // Over de volle breedte gelijk met de sectiekop (48px), zoals de cellen onder lg.
        span === 3 && "lg:px-12"
      )}
    >
      <div className="flex max-w-[560px] flex-col gap-3">
        <CardEyebrow>{content.eyebrow}</CardEyebrow>
        <h3 className="hc-h4 text-[var(--hc-fg)]">{content.title}</h3>
        <p className="hc-body-s text-[var(--hc-fg-muted)]">{content.body}</p>
      </div>
      <CardLink href={content.link.href} label={content.link.label} />
    </article>
  );
}

export function AllArticles({
  content,
  posts,
  showHeader,
}: {
  content: InsightsAllContent;
  posts: PostCardView[];
  /** Uit als er precies één post is (die staat al in "Latest"). */
  showHeader: boolean;
}) {
  const span = 3 - (posts.length % 3);

  return (
    <Band tone="light">
      {showHeader && (
        <SectionHeader
          label={content.label}
          title={content.title}
          intro={posts.length === 0 ? content.emptyState : undefined}
        />
      )}
      <CellGrid className={cn("lg:grid-cols-3", !showHeader && "border-t-0")}>
        {posts.map((post) => (
          <PostCard
            key={post.href}
            href={post.href}
            title={post.title}
            excerpt={post.excerpt}
            date={post.date}
            image={post.image}
            linkLabel={content.linkLabel}
          />
        ))}
        <RequestTopicCell content={content.requestTopic} span={span} />
      </CellGrid>
    </Band>
  );
}
