import Image from "next/image";
import type { AboutImage } from "@/content/company-pages/about";
import { Band, SectionLabel } from "@/components/v3/primitives";
import { cn } from "@/lib/utils";

// Tweekoloms band met beeld van /about: "Where it started" (Figma 98:828, mobiel 99:1146) en
// "The team" (98:1040, mobiel 99:1174). Vanaf lg links een kolom van 440px met label, H2 en
// optionele alinea's (lijn rechts, zoals ChecklistSplit), rechts het beeld met daaronder
// `children`, beide max. 646px breed. Onder lg gestapeld in de volgorde van het mobiele ontwerp:
// kop, alinea's, beeld, children. Het beeld houdt zijn eigen verhouding (gelijk aan het Figma-vak).
export function ImageSplit({
  tone,
  label,
  title,
  paragraphs,
  image,
  children,
}: {
  tone: "dark" | "light";
  label: string;
  title: string;
  /** Alinea's onder de kop: links op desktop, tussen kop en beeld op mobiel. */
  paragraphs?: string[];
  image: AboutImage;
  children: React.ReactNode;
}) {
  const hasParagraphs = Boolean(paragraphs?.length);

  return (
    <Band tone={tone} innerClassName="grid lg:grid-cols-[440px_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
      <div
        className={cn(
          "flex flex-col gap-4 px-6 pt-16 pb-8 md:px-12 md:pt-24 lg:border-r lg:border-[var(--hc-border)]",
          hasParagraphs ? "lg:pb-4" : "lg:row-span-2 lg:pb-24"
        )}
      >
        <SectionLabel>{label}</SectionLabel>
        <h2 className="hc-h2 text-[var(--hc-fg)]">{title}</h2>
      </div>
      {hasParagraphs && (
        <div className="flex flex-col gap-4 px-6 pb-4 md:px-12 lg:col-start-1 lg:row-start-2 lg:border-r lg:border-[var(--hc-border)] lg:pb-24">
          {paragraphs?.map((paragraph) => (
            <p key={paragraph} className="hc-body text-[var(--hc-fg-muted)]">
              {paragraph}
            </p>
          ))}
        </div>
      )}
      <div className="flex min-w-0 flex-col gap-4 px-6 pb-12 md:gap-6 md:px-12 md:pb-16 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-16">
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes="(min-width: 1024px) 646px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
          className="h-auto w-full max-w-[646px]"
        />
        <div className="w-full max-w-[646px]">{children}</div>
      </div>
    </Band>
  );
}
