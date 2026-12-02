import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { booking } from "@/content/booking";
import { getBookACallPage } from "@/content/company-pages/book-a-call";
import { AUDIT_BOOKING_SOURCE } from "@/content/shared/company-pages/book-a-call";
import { StepCells } from "@/components/v3/step-cells";
import { CtaBand } from "@/components/v3/cta-band";
import { BookACallHero } from "@/containers/book-a-call/hero";
import { BookingBand } from "@/containers/book-a-call/booking-band";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ for?: string | string[] }>;
};

// De eerste kalendermaand volgt het moment van het verzoek, niet de builddatum.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getBookACallPage(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: staticAlternates(locale, "/book-a-call"),
  };
}

// Kennismaking boeken in v3 (Figma "Book a call — desktop" 108:1109, mobiel 109:1181): hero, wat je
// kunt verwachten, de eigen boekingswidget (geen Calendly/iframe; mails via /api/booking) en een
// alternatief via het contactformulier of e-mail.
//
// ?for=audit komt van de aanvraagknoppen op /services/revenue-leak-audit (AUDIT_BOOKING_HREF): de
// notificatiemail krijgt een eigen bron en het zijpaneel de audit-titel in plaats van de kennismaking.
export default async function BookACall({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getBookACallPage(locale);
  const forAudit = (await searchParams).for === "audit";
  const auditPanelTitle = forAudit
    ? (await getTranslations("AuditLanding.booking"))("panelTitle")
    : undefined;

  return (
    <div className="hc-root">
      {/* 108:1123 */}
      <BookACallHero content={page.hero} />
      {/* 108:1270 */}
      <StepCells content={page.expect} tone="light" />
      {/* 108:1153 */}
      <BookingBand
        content={page.book}
        duration={booking.slotMinutes}
        initialNow={new Date().toISOString()}
        source={forAudit ? AUDIT_BOOKING_SOURCE : undefined}
        panelTitle={auditPanelTitle}
      />
      {/* 108:1223 */}
      <CtaBand content={page.fallback} />
    </div>
  );
}
