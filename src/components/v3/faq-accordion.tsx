import type { ReactNode } from "react";
import type { FaqContent } from "@/content/service-pages/types";
import { Band, SectionHeader } from "./primitives";
import { PlusMinusIcon } from "./icons";

// FAQ (Figma 41:1101) met native <details>/<summary>: werkt zonder JavaScript, met toetsenbord
// (Tab + Enter/Spatie) en de antwoorden staan altijd in de HTML. Daarnaast altijd FAQPage-
// JSON-LD, in dezelfde vorm als src/components/marketing/faq-section.tsx.
export function FaqAccordion({
  content,
  tone = "light",
  defaultOpen = 0,
  id,
  label,
}: {
  content: FaqContent;
  tone?: "dark" | "light";
  /** Index van de vraag die bij laden open staat; null = alles dicht. */
  defaultOpen?: number | null;
  id?: string;
  /** Vervangt content.label, bijv. een label met ander sectienummer op mobiel (overzicht 75:804/75:1043). */
  label?: ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <Band tone={tone} id={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SectionHeader label={label ?? content.label} title={content.title} intro={content.intro} />
      <div>
        {content.items.map((item, index) => (
          <details
            key={item.question}
            open={index === defaultOpen}
            className="group border-t border-[var(--hc-border)]"
          >
            <summary className="flex cursor-pointer list-none items-center gap-6 px-6 py-6 group-open:pb-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--hc-gold)] md:px-12 [&::-webkit-details-marker]:hidden">
              <h3 className="hc-h4 min-w-0 flex-1 text-[var(--hc-fg)]">{item.question}</h3>
              {/* 29px hoog, zoals de "+"/"–"-tekst in Figma: zo klopt de rijhoogte. */}
              <span className="flex h-[29px] shrink-0 items-center">
                <PlusMinusIcon
                  className="size-5 text-[var(--hc-fg-subtle)]"
                  verticalClassName="transition-transform duration-200 group-open:scale-y-0 motion-reduce:transition-none"
                />
              </span>
            </summary>
            <div className="px-6 pb-6 md:px-12">
              <p className="hc-body max-w-[760px] text-[var(--hc-fg-muted)]">{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </Band>
  );
}
