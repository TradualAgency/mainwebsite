import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { staticAlternates } from "@/lib/seo";
import { getContactPage } from "@/content/company-pages/contact";
import { CtaBand } from "@/components/v3/cta-band";
import { ContactHero } from "@/containers/contact/contact-hero";
import { LookAtCells } from "@/containers/contact/look-at-cells";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = getContactPage(locale);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: staticAlternates(locale, "/contact"),
  };
}

// Contactpagina in v3 (Figma "Contact — desktop" 105:1009, mobiel 106:1060): hero met
// formulierkaart, "What we look at" en de slot-CTA "Next step" (mailen of de diensten bekijken).
export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getContactPage(locale);

  return (
    <div className="hc-root">
      {/* 105:1023 / 106:1067 */}
      <ContactHero content={page.hero} />
      {/* 105:1053 / 106:1094 */}
      <LookAtCells content={page.lookAt} />
      {/* 105:1123 / 106:1164 */}
      <CtaBand content={page.cta} />
    </div>
  );
}
