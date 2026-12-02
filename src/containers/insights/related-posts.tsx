import { Band, CellGrid, SectionHeader } from "@/components/v3/primitives";
import { PostCard } from "@/components/v3/post-card";
import type { PostCardView } from "./post-view";

// "03 — Keep reading" onder een artikel (Figma 111:1368): tot drie andere posts (getRelatedPosts) in
// hetzelfde raster als "All articles". Bij één of twee posts vullen lege cellen in de bandkleur de rij
// aan, anders zou de lijnkleur van het raster als blok zichtbaar worden. Zonder posts geen band.
export function RelatedPosts({
  content,
  posts,
}: {
  content: { label: string; title: string; linkLabel: string };
  posts: PostCardView[];
}) {
  if (posts.length === 0) return null;
  const fillers = (3 - (posts.length % 3)) % 3;

  return (
    <Band tone="light">
      <SectionHeader label={content.label} title={content.title} />
      <CellGrid className="lg:grid-cols-3">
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
        {Array.from({ length: fillers }, (_, index) => (
          <div key={index} aria-hidden className="hidden bg-[var(--hc-bg)] lg:block" />
        ))}
      </CellGrid>
    </Band>
  );
}
