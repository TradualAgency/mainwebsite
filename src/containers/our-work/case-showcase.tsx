import type { CaseShowcase as CaseShowcaseData } from "@/sanity/lib/getProjects";
import type { CaseShowcaseLabels } from "@/content/work-pages/case";
import { urlFor } from "@/sanity/lib/image";
import { Band } from "@/components/v3/primitives";
import { CaseShowcaseVideo } from "./case-showcase-video";

// Showcase (Figma 75:1370): één beeld of stille video op 1086:620 met een mono-bijschrift (79:975).
export function CaseShowcase({
  showcase,
  fallbackAlt,
  labels,
}: {
  showcase?: CaseShowcaseData;
  fallbackAlt: string;
  labels: CaseShowcaseLabels;
}) {
  if (!showcase) return null;
  const isImage = showcase.mediaType === "image";
  const hasMedia = isImage ? Boolean(showcase.image?.asset) : Boolean(showcase.videoUrl);
  if (!hasMedia) return null;

  const alt = showcase.alt || fallbackAlt;
  const caption = showcase.caption?.trim();

  return (
    <Band tone="light" innerClassName="px-6 py-8 md:p-12">
      <figure className="flex flex-col gap-3">
        <div className="relative aspect-[1086/620] w-full overflow-hidden rounded-[6px] bg-[var(--hc-bg-100)]">
          {isImage && showcase.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={urlFor(showcase.image).width(2200).auto("format").url()}
              srcSet={[800, 1400, 2200].map((w) => `${urlFor(showcase.image!).width(w).auto("format").url()} ${w}w`).join(", ")}
              sizes="(min-width: 1448px) 1352px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
              alt={alt}
              width={1086}
              height={620}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          ) : (
            <CaseShowcaseVideo
              src={showcase.videoUrl!}
              poster={showcase.posterUrl}
              label={alt}
              playLabel={labels.playLabel}
              pauseLabel={labels.pauseLabel}
            />
          )}
        </div>
        {caption && (
          <figcaption className="[font-family:var(--font-geist-mono),ui-monospace,monospace] text-[0.6875rem] leading-[1.3] font-medium tracking-[0.04em] whitespace-pre-wrap text-[var(--hc-fg-subtle)] uppercase">
            {caption}
          </figcaption>
        )}
      </figure>
    </Band>
  );
}
