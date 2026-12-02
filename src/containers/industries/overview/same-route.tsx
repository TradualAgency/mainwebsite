import { Fragment } from "react";
import type { OverviewRouteContent } from "@/content/industry-pages/overview";
import { Band, SectionHeader } from "@/components/v3/primitives";
import { ArrowSmallIcon, CheckIcon, DashIcon } from "@/components/v3/icons";

// Band "02 — Same route" (Figma 45:864, mobiel 45:1156): welke diensten per sector op de route
// liggen. Vinkjes en routeregels volgen uit industryMeta.relatedServices (via de content), niet uit
// een vaste lijst per sector.
//
// - Vanaf lg een echte <table>: kolom Sector (icoon + naam) en de vier dienstkolommen met een gouden
//   vinkje of een streepje (met schermlezertekst). De sectorkolom is 340px zoals in Figma vanaf xl;
//   tussen lg en xl 280px met minder rechterpadding per cel, zodat "PERFORMANCE LAYER" op één regel past.
//   De sectorcel heeft rechts 24px (links 48px, gelijk met de kop), zodat "Retail & Homegoods" op lg
//   niet afbreekt.
// - Daaronder vervangt een lijst de tabel: per sector de naam en een gouden mono-routeregel met alleen
//   de diensten die gelden ("Audit → Rebuild → Agentic Readiness").

export function SameRoute({ content }: { content: OverviewRouteContent }) {
  return (
    <Band tone="dark">
      <SectionHeader label={content.label} title={content.title} intro={content.intro} />

      <table className="hidden w-full table-fixed border-collapse lg:table">
        <thead>
          <tr className="border-t border-[var(--hc-border)]">
            <th
              scope="col"
              className="hc-mono-label w-[280px] py-4 pr-6 pl-12 text-left text-[var(--hc-fg-subtle)] xl:w-[340px]"
            >
              {content.sectorColumn}
            </th>
            {content.columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className="hc-mono-label py-4 pr-6 pl-6 text-left text-[var(--hc-fg-subtle)] xl:pr-12"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {content.rows.map((row) => {
            const Icon = row.icon;
            return (
              <tr key={row.id} className="border-t border-[var(--hc-border)]">
                <th scope="row" className="py-6 pr-6 pl-12 text-left font-normal">
                  <span className="flex items-center gap-3">
                    <Icon aria-hidden className="size-5 shrink-0 text-[var(--hc-fg-muted)]" strokeWidth={1.5} />
                    <span className="hc-h4 text-[var(--hc-fg)]">{row.name}</span>
                  </span>
                </th>
                {row.cells.map((included, index) => (
                  <td key={content.columns[index].id} className="py-6 pr-6 pl-6 xl:pr-12">
                    {included ? (
                      <CheckIcon className="size-5 text-[var(--hc-gold)]" />
                    ) : (
                      <DashIcon className="size-5 text-[var(--hc-fg-subtle)]" />
                    )}
                    <span className="sr-only">{included ? content.included : content.excluded}</span>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      <ul className="lg:hidden">
        {content.rows.map((row) => (
          <li key={row.id} className="flex flex-col gap-2 border-t border-[var(--hc-border)] px-6 py-6 md:px-12">
            <p className="hc-h4 text-[var(--hc-fg)]">{row.name}</p>
            <p className="hc-mono text-[var(--hc-gold)]">
              {row.route.map((step, index) => (
                <Fragment key={step}>
                  {/* Spaties rond de (decoratieve) pijl, zodat een schermlezer de stappen niet aan elkaar
                      plakt. Het kleine pijl-icoon in plaats van het teken "→": dat viel in de mono-
                      letter terug op een lange systeempijl, breder dan de korte pijl in Figma. */}
                  {index > 0 && (
                    <>
                      {" "}
                      <ArrowSmallIcon className="mx-1 inline-block size-3.5 align-[-2px]" />{" "}
                    </>
                  )}
                  {step}
                </Fragment>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </Band>
  );
}
