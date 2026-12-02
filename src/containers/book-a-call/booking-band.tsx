import type { BookACallBook } from "@/content/company-pages/book-a-call";
import { Band, SectionHeader } from "@/components/v3/primitives";
import { BookingWidgetV3 } from "@/components/book-call/booking-widget-v3";

// Band "02 — Book" (Figma 108:1153, mobiel 109:1363): sectiekop plus de v3-boekingswidget, die met
// zijn eigen bovenrand direct onder de kop aansluit. Het anker #book (scroll-marge voor de plakkende
// header, zoals #cases op /our-work) blijft het doel van links naar de kalender.
export function BookingBand({
  content,
  duration,
  initialNow,
  source,
  panelTitle,
}: {
  content: BookACallBook;
  duration: number;
  initialNow: string;
  source?: string;
  panelTitle?: string;
}) {
  return (
    <Band tone="light" id="book" className="scroll-mt-[58px] lg:scroll-mt-[68px]">
      <SectionHeader label={content.label} title={content.title} />
      <BookingWidgetV3 duration={duration} initialNow={initialNow} source={source} title={panelTitle} />
    </Band>
  );
}
