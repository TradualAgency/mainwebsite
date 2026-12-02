import type { IndustryIllustrationCopy } from "@/content/industry-pages/types";

// Hero-illustratie van Auto & Parts (Figma 46:837): een zoekveld met onderdeel en voertuig (47:5389),
// het label RESULTS, drie resultaatrijen waarvan alleen de eerste past (gouden rand, vinkje; 47:5395,
// 47:5405, 47:5415) en de rekensom WRONG FIT = ORDER + RETURN + SHIPPING (47:5425). Inline SVG in het
// 520×420-vak van PageHero; kleuren via de --hc-*-variabelen, tekst als echte SVG-tekst uit `content`.
//
// Twee varianten, net als de matrix op /industries (src/containers/industries/overview/matrix-illustration.tsx):
// vanaf 480px de desktopversie (520×420, maten uit 46:837), daaronder een compacte versie op 372×300
// (zelfde verhouding). Op 360px (vak van 312 breed) schaalt die naar ±0,84 en op 390px naar ±0,92; de
// tekst is daarom 14,5, zodat hij op het scherm nooit onder de 12px komt (12,2px op 360, 13,3px op 390). De compacte versie is opnieuw opgebouwd voor het
// smallere vak: alles over de volle breedte, lagere rijen, en de rekensom op twee regels als hij niet op
// één regel past (in het Nederlands).
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de resultaatrijen komen
// gestaffeld binnen en daarna de rekensom. Pure CSS bij het laden (de hero staat boven de vouw), dus ook
// zonder JavaScript is de eindtoestand compleet.

type Content = IndustryIllustrationCopy["auto-parts"];

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Rijen van 440×56 op x=40, 12px tussenruimte (47:5395 op y=148).
const ROW_X = 40;
const ROW_Y = 148;
const ROW_STEP = 68;

// Iconen uit Figma: zoeken 18×18 (47:5390), onderdeel 20×20 (47:5397), vinkje en kruis 18×18 (47:5402, 47:5412).
const SEARCH_ICON =
  "M13.5 8.25C13.5 11.1495 11.1495 13.5 8.25 13.5C5.35051 13.5 3 11.1495 3 8.25C3 5.35051 5.35051 3 8.25 3C11.1495 3 13.5 5.35051 13.5 8.25ZM15 15L12 12";
const PART_ICON =
  "M16.6667 10C16.6667 13.6819 13.6819 16.6667 10 16.6667C6.3181 16.6667 3.33333 13.6819 3.33333 10C3.33333 6.3181 6.3181 3.33333 10 3.33333C13.6819 3.33333 16.6667 6.3181 16.6667 10ZM12.5 10C12.5 11.3807 11.3807 12.5 10 12.5C8.61929 12.5 7.5 11.3807 7.5 10C7.5 8.61929 8.61929 7.5 10 7.5C11.3807 7.5 12.5 8.61929 12.5 10Z";
const CHECK_ICON = "M3.75 9L7.5 12.75L15 5.25";
const CROSS_ICON = "M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5";

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-auto-parts-row { animation: il-auto-parts-in 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .il-auto-parts-cost { animation: il-auto-parts-fade 0.6s ease-out 0.9s both; }
  @keyframes il-auto-parts-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @keyframes il-auto-parts-fade { from { opacity: 0; } to { opacity: 1; } }
}
`;

// illustrationReady staat op true: de pagina geeft deze illustratie aan PageHero, die dan de tweekoloms
// opbouw krijgt (zie src/containers/industries/illustrations.tsx).
export const illustrationReady: boolean = true;

export function AutoPartsIllustration({ content }: { content: Content }) {
  return (
    <>
      <CompactSvg content={content} className="absolute inset-0 size-full min-[480px]:hidden" />
      <DesktopSvg content={content} className="absolute inset-0 hidden size-full min-[480px]:block" />
    </>
  );
}

/** Desktopversie vanaf 480px: 520×420, 1:1 naar Figma 46:837. */
function DesktopSvg({ content, className }: { content: Content; className: string }) {
  const query = `${content.search.part}  ·  ${content.search.vehicle}`;
  const cost = `${content.cost.result}  =  ${content.cost.parts.join("  +  ")}`.toUpperCase();

  return (
    <svg viewBox="0 0 520 420" className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen (47:5387, 47:5388); de bovenste loopt achter het zoekveld langs. */}
      {[63.5, 355.5].map((y) => (
        <line key={y} x1={0} x2={520} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Zoekveld (47:5389). */}
      <rect x={40.5} y={40.5} width={439} height={47} rx={11.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
      <path
        d={SEARCH_ICON}
        transform="translate(55 55)"
        stroke="var(--hc-fg-muted)"
        strokeWidth={1.125}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={84} y={64} dominantBaseline="central" xmlSpace="preserve" fontFamily={MONO} fontSize={13} fill="var(--hc-fg)">
        {query}
      </text>

      {/* Label boven de resultaten (47:5394). */}
      <text
        x={ROW_X}
        y={124}
        dominantBaseline="central"
        fontFamily={MONO}
        fontSize={12}
        fontWeight={500}
        letterSpacing={0.48}
        fill="var(--hc-fg-subtle)"
      >
        {content.resultsLabel.toUpperCase()}
      </text>

      {/* Resultaatrijen: de passende rij in goud, de andere gedempt. */}
      {content.results.map((result, index) => {
        const y = ROW_Y + index * ROW_STEP;
        const accent = result.fits ? "var(--hc-gold)" : "var(--hc-fg-subtle)";
        return (
          <g key={`${result.name}-${result.note}`} className="il-auto-parts-row" style={{ animationDelay: `${0.15 + index * 0.15}s` }}>
            <rect
              x={ROW_X + 0.5}
              y={y + 0.5}
              width={439}
              height={55}
              rx={11.5}
              fill="var(--hc-bg-100)"
              stroke={result.fits ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            />

            {/* Onderdeelvak 36×36: goud getint bij de match, anders een iets lichtere ondergrond. */}
            <rect
              x={ROW_X + 12}
              y={y + 10}
              width={36}
              height={36}
              rx={8}
              fill={result.fits ? "var(--hc-gold)" : "var(--hc-fg)"}
              fillOpacity={result.fits ? 0.14 : 0.035}
            />
            <path
              d={PART_ICON}
              transform={`translate(${ROW_X + 20} ${y + 18})`}
              stroke={accent}
              strokeWidth={1.25}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <text x={ROW_X + 62} y={y + 20} dominantBaseline="central" fontFamily={MONO} fontSize={13} fill="var(--hc-fg)">
              {result.name}
            </text>
            <text x={ROW_X + 62} y={y + 38} dominantBaseline="central" fontFamily={MONO} fontSize={13} fill="var(--hc-fg-subtle)">
              {result.note}
            </text>

            <text
              x={ROW_X + 386}
              y={y + 28}
              dominantBaseline="central"
              textAnchor="end"
              fontFamily={MONO}
              fontSize={12}
              fontWeight={500}
              letterSpacing={0.48}
              fill={accent}
            >
              {(result.fits ? content.fits : content.noFit).toUpperCase()}
            </text>
            <path
              d={result.fits ? CHECK_ICON : CROSS_ICON}
              transform={`translate(${ROW_X + 395} ${y + 19})`}
              stroke={accent}
              strokeWidth={1.125}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* Rekensom onder de onderste hulplijn (47:5425). */}
      <text
        className="il-auto-parts-cost"
        x={ROW_X}
        y={388}
        dominantBaseline="central"
        xmlSpace="preserve"
        fontFamily={MONO}
        fontSize={12}
        fontWeight={500}
        letterSpacing={0.48}
        fill="var(--hc-fg-subtle)"
      >
        {cost}
      </text>
    </svg>
  );
}

// Compacte versie onder 480px: 372×300, alles over de volle breedte. Tekst 14,5 (labels 14,5 medium), zodat
// hij bij een vak van 312 breed (360px scherm) nog 12px is. Verticaal: zoekveld 0–40, RESULTS op 57, drie
// rijen van 52 hoog elke 58 vanaf 72, onderste hulplijn op 250 en daaronder de rekensom (één regel op 274,
// twee regels op 266 en 285).
const C_W = 372;
const C_FONT = 14.5;
const C_LABEL_SPACING = 0.58;
// Geist Mono: 0,6em per teken plus de letterspatiëring; nodig om te bepalen of de rekensom op één regel past.
const C_CHAR = C_FONT * 0.6 + C_LABEL_SPACING;
const C_ROW_Y = 72;
const C_ROW_STEP = 58;
const C_ROW_H = 52;

/** Compacte versie onder 480px (zie de constanten hierboven). */
function CompactSvg({ content, className }: { content: Content; className: string }) {
  const query = `${content.search.part} · ${content.search.vehicle}`;
  const oneLine = `${content.cost.result} = ${content.cost.parts.join(" + ")}`.toUpperCase();
  // Past de rekensom niet op één regel, dan komt "UITKOMST =" boven en de optelling eronder.
  const costLines =
    oneLine.length * C_CHAR <= C_W
      ? [oneLine]
      : [`${content.cost.result} =`.toUpperCase(), content.cost.parts.join(" + ").toUpperCase()];
  const costTop = costLines.length === 1 ? 274 : 266;

  return (
    <svg viewBox={`0 0 ${C_W} 300`} className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen; de bovenste loopt achter het zoekveld langs. */}
      {[20.5, 250.5].map((y) => (
        <line key={y} x1={0} x2={C_W} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Zoekveld. */}
      <rect x={0.5} y={0.5} width={C_W - 1} height={39} rx={10.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
      <path
        d={SEARCH_ICON}
        transform="translate(11 11)"
        stroke="var(--hc-fg-muted)"
        strokeWidth={1.125}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={38} y={20} dominantBaseline="central" fontFamily={MONO} fontSize={C_FONT} fill="var(--hc-fg)">
        {query}
      </text>

      {/* Label boven de resultaten. */}
      <text
        x={0}
        y={57}
        dominantBaseline="central"
        fontFamily={MONO}
        fontSize={C_FONT}
        fontWeight={500}
        letterSpacing={C_LABEL_SPACING}
        fill="var(--hc-fg-subtle)"
      >
        {content.resultsLabel.toUpperCase()}
      </text>

      {/* Resultaatrijen. */}
      {content.results.map((result, index) => {
        const y = C_ROW_Y + index * C_ROW_STEP;
        const accent = result.fits ? "var(--hc-gold)" : "var(--hc-fg-subtle)";
        return (
          <g key={`${result.name}-${result.note}`} className="il-auto-parts-row" style={{ animationDelay: `${0.15 + index * 0.15}s` }}>
            <rect
              x={0.5}
              y={y + 0.5}
              width={C_W - 1}
              height={C_ROW_H - 1}
              rx={10.5}
              fill="var(--hc-bg-100)"
              stroke={result.fits ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            />
            <rect
              x={9}
              y={y + 10}
              width={32}
              height={32}
              rx={7}
              fill={result.fits ? "var(--hc-gold)" : "var(--hc-fg)"}
              fillOpacity={result.fits ? 0.14 : 0.035}
            />
            <path
              d={PART_ICON}
              transform={`translate(15 ${y + 16})`}
              stroke={accent}
              strokeWidth={1.25}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <text x={52} y={y + 16.5} dominantBaseline="central" fontFamily={MONO} fontSize={C_FONT} fill="var(--hc-fg)">
              {result.name}
            </text>
            <text x={52} y={y + 35.5} dominantBaseline="central" fontFamily={MONO} fontSize={C_FONT} fill="var(--hc-fg-subtle)">
              {result.note}
            </text>

            <text
              x={C_W - 38}
              y={y + 26}
              dominantBaseline="central"
              textAnchor="end"
              fontFamily={MONO}
              fontSize={C_FONT}
              fontWeight={500}
              letterSpacing={C_LABEL_SPACING}
              fill={accent}
            >
              {(result.fits ? content.fits : content.noFit).toUpperCase()}
            </text>
            <path
              d={result.fits ? CHECK_ICON : CROSS_ICON}
              transform={`translate(${C_W - 30} ${y + 17})`}
              stroke={accent}
              strokeWidth={1.125}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* Rekensom onder de onderste hulplijn, op één of twee regels. */}
      <g className="il-auto-parts-cost">
        {costLines.map((line, index) => (
          <text
            key={line}
            x={0}
            y={costTop + index * 19}
            dominantBaseline="central"
            fontFamily={MONO}
            fontSize={C_FONT}
            fontWeight={500}
            letterSpacing={C_LABEL_SPACING}
            fill="var(--hc-fg-subtle)"
          >
            {line}
          </text>
        ))}
      </g>
    </svg>
  );
}
