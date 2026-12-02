import type { InsightsLatestContent } from "@/content/company-pages/insights";
import { fillTemplate } from "@/lib/fill-template";
import { Band, SectionLabel } from "@/components/v3/primitives";
import { CardLink } from "@/components/v3/post-card";
import type { PostCardView } from "./post-view";

// "01 — Latest" op /insights (Figma 101:894, mobiel 102:967): de nieuwste post uitgelicht.
//
// - Vanaf lg twee cellen: links label, meta, titel (H2-maat), volledig excerpt en link; rechts het
//   beeld (16:10), verticaal gecentreerd.
// - Daaronder één kolom zoals het mobiele frame: titel boven beeld, dan meta, excerpt en link. De
//   meta staat daarom twee keer in de DOM (één per breakpoint, de andere display:none).
// - Meta = datum en "By {author}", elk alleen als Sanity het heeft; zonder beide geen metaregel.
// - De hele band is één klikvlak: de linkregel is een stretched link (zie CardLink).

function Meta({ post, byline, className }: { post: PostCardView; byline: string; className: string }) {
  const parts = [post.date, post.author ? fillTemplate(byline, { author: post.author }) : undefined].filter(
    (part): part is string => Boolean(part)
  );
  if (parts.length === 0) return null;
  return <p className={`hc-mono whitespace-pre-wrap text-[var(--hc-fg-subtle)] uppercase ${className}`}>{parts.join("  ·  ")}</p>;
}

function PostImage({ post, className }: { post: PostCardView; className: string }) {
  return (
    <div className={`aspect-[16/10] w-full overflow-hidden bg-[var(--hc-bg-100)] ${className}`}>
      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image.src} alt={post.image.alt} decoding="async" className="size-full object-cover" />
      )}
    </div>
  );
}

export function LatestPost({ content, post }: { content: InsightsLatestContent; post: PostCardView }) {
  return (
    <Band tone="light" innerClassName="group relative grid lg:grid-cols-2">
      <div className="flex flex-col gap-4 px-6 pt-16 pb-12 md:px-12 lg:gap-5 lg:border-r lg:border-[var(--hc-border)] lg:py-24">
        <SectionLabel>{content.label}</SectionLabel>
        <Meta post={post} byline={content.byline} className="hidden lg:block" />
        <h2 className="hc-h2 text-[var(--hc-fg)]">{post.title}</h2>
        <PostImage post={post} className="mt-4 lg:hidden" />
        <Meta post={post} byline={content.byline} className="lg:hidden" />
        {post.excerpt && <p className="hc-body-l text-[var(--hc-fg-muted)]">{post.excerpt}</p>}
        <CardLink href={post.href} label={content.linkLabel} context={post.title} />
      </div>
      <div className="hidden items-center px-12 py-16 lg:flex">
        <PostImage post={post} className="" />
      </div>
    </Band>
  );
}
