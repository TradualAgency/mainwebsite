import type { GalleryImage } from "@/sanity/lib/getProjects";
import { urlFor } from "@/sanity/lib/image";
import { cn } from "@/lib/utils";
import { Band } from "@/components/v3/primitives";

// Galerij (Figma 75:1400, rij 79:984): vanaf md drie kolommen van 352px hoog met 16px tussenruimte.
// Geen aantal van 1 tot 6 laat een gat: één of twee vullen de breedte, vier worden twee bij twee,
// vijf twee bij twee plus het laatste beeld over de hele breedte, drie en zes drie per rij.
// Mobiel één kolom.
const COLUMNS: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  4: "md:grid-cols-2",
  5: "md:grid-cols-2",
};

export function CaseGallery({ images, fallbackAlt }: { images: GalleryImage[]; fallbackAlt: string }) {
  const visible = images.filter((image) => image.asset);
  if (visible.length === 0) return null;
  const columns = COLUMNS[visible.length] ?? "md:grid-cols-3";
  const sizes = columns === "md:grid-cols-3" ? "(min-width: 768px) 33vw, 100vw" : "(min-width: 768px) 50vw, 100vw";
  // Bij twee kolommen en een oneven aantal pakt het laatste beeld de hele rij.
  const lastSpans = columns === "md:grid-cols-2" && visible.length % 2 === 1;

  return (
    <Band tone="light" innerClassName="px-6 py-8 md:p-12">
      <ul className={cn("grid grid-cols-1 gap-4", columns)}>
        {visible.map((image, index) => {
          const caption = image.caption?.trim();
          const spans = lastSpans && index === visible.length - 1;
          return (
            // _key, niet de asset-ref: hetzelfde beeld mag twee keer in de galerij staan.
            <li key={image._key ?? index} className={spans ? "md:col-span-2" : undefined}>
              <figure className="flex flex-col gap-3">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[var(--hc-bg-100)] md:aspect-auto md:h-[352px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={urlFor(image).width(1200).auto("format").url()}
                    srcSet={[600, 1200].map((w) => `${urlFor(image).width(w).auto("format").url()} ${w}w`).join(", ")}
                    sizes={spans ? "100vw" : sizes}
                    alt={image.alt || caption || fallbackAlt}
                    width={352}
                    height={352}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </div>
                {caption && (
                  <figcaption className="[font-family:var(--font-geist-mono),ui-monospace,monospace] text-[0.6875rem] leading-[1.3] font-medium tracking-[0.04em] text-[var(--hc-fg-subtle)] uppercase">
                    {caption}
                  </figcaption>
                )}
              </figure>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
