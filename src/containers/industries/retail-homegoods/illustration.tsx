import type { IndustryIllustrationCopy } from "@/content/industry-pages/types";

// Hero-illustratie van Retail & Homegoods (Figma 46:1303): links een telefoon met een productbeeld
// (goud omlijnd vlak met beeldicoon), tekstregels en een knop; rechts "Page weight on mobile" met
// twee gestapelde balken (voor/na, opgesplitst in beelden, scripts en apps), een legenda en het
// bijschrift "Same image, right size". Inline SVG in het 520×420-vak van PageHero; kleuren via de
// --hc-*-variabelen, tekst als echte SVG-tekst uit `content`.
//
// Twee varianten, net als de matrix op /industries (src/containers/industries/overview/
// matrix-illustration.tsx): vanaf 480px de desktopversie (520×420, maten uit 46:1303), daaronder een
// compacte versie in 372×300 (zelfde verhouding). Die is opnieuw ingedeeld in plaats van verkleind:
// de kop staat boven de telefoon en het bijschrift eronder, elk over de volle breedte; balken en
// legenda staan in de kolom rechts van een smallere telefoon. De gestippelde hulplijnen vallen weg.
// Op 390px (vak van 342 breed, schaal ±0,92) en 360px (vak van 312, schaal ±0,84) komen de labels zo
// op minstens 12px op het scherm.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de balken groeien
// gestaffeld vanaf links (eerst "voor", dan "na") en het bijschrift komt daarna in. Pure CSS bij het
// laden (de hero staat boven de vouw), dus ook zonder JavaScript is de eindtoestand compleet.

type Content = IndustryIllustrationCopy["retail-homegoods"];
type Segment = keyof Content["legend"];
type Box = { x: number; y: number; width: number; height: number; rx: number };

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Kleur per segment, gelijk voor balk en legendabolletje (47:5466–47:5478).
const segmentFill: Record<Segment, string> = {
  images: "var(--hc-gold)",
  scripts: "var(--hc-fg-subtle)",
  apps: "var(--hc-border-strong)",
};

const segments: Segment[] = ["images", "scripts", "apps"];

// Beeldicoon uit Figma (47:5456), 28×28.
const imageIcon =
  "M5.83333 3.5H22.1667C23.4553 3.5 24.5 4.54467 24.5 5.83333V22.1667C24.5 23.4553 23.4553 24.5 22.1667 24.5H5.83333C4.54467 24.5 3.5 23.4553 3.5 22.1667V5.83333C3.5 4.54467 4.54467 3.5 5.83333 3.5ZM12.8333 10.5C12.8333 11.7887 11.7887 12.8333 10.5 12.8333C9.21134 12.8333 8.16667 11.7887 8.16667 10.5C8.16667 9.21134 9.21134 8.16667 10.5 8.16667C11.7887 8.16667 12.8333 9.21134 12.8333 10.5ZM24.5 17.5L18.6667 11.6667L5.83333 24.5";

type Variant = {
  width: number;
  height: number;
  /** y van de gestippelde hulplijnen (leeg in de compacte versie). */
  guides: number[];
  phone: Box;
  tile: Box;
  /** Linksboven en schaal van het 28×28-beeldicoon. */
  icon: { x: number; y: number; scale: number };
  lines: { y: number; width: number }[];
  lineHeight: number;
  button: Box;
  title: { x: number; y: number };
  caption: { x: number; y: number };
  /** Linkerrand van de kolom met rijlabels, balken en legenda. */
  columnX: number;
  rows: { labelY: number; barY: number; parts: Record<Segment, { x: number; width: number }> }[];
  legend: { y: number; step: number };
  labelSize: number;
  labelSpacing: number;
  legendSize: number;
};

const variants: Record<"desktop" | "compact", Variant> = {
  // 46:1303, maten uit Figma. Binnen de telefoon 1px verder naar binnen dan de ruwe Figma-waarden
  // (zoals de CSS-export), zodat het beeldvlak en het icoon symmetrisch staan.
  desktop: {
    width: 520,
    height: 420,
    guides: [39.5, 379.5],
    phone: { x: 30, y: 60, width: 160, height: 300, rx: 20 },
    tile: { x: 42, y: 80, width: 136, height: 150, rx: 8 },
    icon: { x: 96, y: 141, scale: 1 },
    lines: [
      { y: 246, width: 110 },
      { y: 262, width: 136 },
      { y: 278, width: 80 },
    ],
    lineHeight: 6,
    button: { x: 42, y: 306, width: 136, height: 32, rx: 8 },
    title: { x: 230, y: 84 },
    caption: { x: 230, y: 356 },
    columnX: 230,
    rows: [
      {
        labelY: 130,
        barY: 146,
        parts: { images: { x: 230, width: 170 }, scripts: { x: 404, width: 60 }, apps: { x: 468, width: 40 } },
      },
      {
        labelY: 200,
        barY: 216,
        parts: { images: { x: 230, width: 60 }, scripts: { x: 294, width: 34 }, apps: { x: 332, width: 14 } },
      },
    ],
    legend: { y: 276, step: 24 },
    labelSize: 12,
    labelSpacing: 0.48,
    legendSize: 13,
  },
  // Compact, 372×300: telefoon van 116×216 links, kolom vanaf x=134 (238 breed); balken in dezelfde
  // verhouding als op desktop (±0,85), het kleine apps-segment blijft een bolletje van 14.
  compact: {
    width: 372,
    height: 300,
    guides: [],
    phone: { x: 0, y: 36, width: 116, height: 216, rx: 16 },
    tile: { x: 10, y: 48, width: 96, height: 106, rx: 7 },
    icon: { x: 46, y: 89, scale: 24 / 28 },
    lines: [
      { y: 166, width: 78 },
      { y: 178, width: 96 },
      { y: 190, width: 56 },
    ],
    lineHeight: 5,
    button: { x: 10, y: 211, width: 96, height: 24, rx: 7 },
    title: { x: 0, y: 12 },
    caption: { x: 0, y: 288 },
    columnX: 134,
    rows: [
      {
        labelY: 60,
        barY: 74,
        parts: { images: { x: 134, width: 145 }, scripts: { x: 283, width: 52 }, apps: { x: 339, width: 31 } },
      },
      {
        labelY: 118,
        barY: 132,
        parts: { images: { x: 134, width: 51 }, scripts: { x: 189, width: 29 }, apps: { x: 222, width: 14 } },
      },
    ],
    legend: { y: 182, step: 26 },
    labelSize: 14.5,
    labelSpacing: 0.58,
    legendSize: 15,
  },
};

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-retail-bar { transform-box: fill-box; transform-origin: left center; animation: il-retail-grow 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .il-retail-caption { animation: il-retail-in 0.5s ease-out 1.5s both; }
  @keyframes il-retail-grow { from { transform: scaleX(0); } to { transform: none; } }
  @keyframes il-retail-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
}
`;

function RetailSvg({ content, variant, className }: { content: Content; variant: "desktop" | "compact"; className: string }) {
  const v = variants[variant];

  const monoLabel = (x: number, y: number, fill: string, text: string) => (
    <text
      x={x}
      y={y}
      dominantBaseline="central"
      fontFamily={MONO}
      fontSize={v.labelSize}
      fontWeight={500}
      letterSpacing={v.labelSpacing}
      fill={fill}
    >
      {text.toUpperCase()}
    </text>
  );

  return (
    <svg viewBox={`0 0 ${v.width} ${v.height}`} className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen boven en onder (47:5452, 47:5453); alleen op desktop. */}
      {v.guides.map((y) => (
        <line key={y} x1={0} x2={v.width} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Telefoon (47:5454). */}
      <rect
        x={v.phone.x + 0.5}
        y={v.phone.y + 0.5}
        width={v.phone.width - 1}
        height={v.phone.height - 1}
        rx={v.phone.rx - 0.5}
        fill="var(--hc-bg-100)"
        stroke="var(--hc-border-strong)"
      />

      {/* Productbeeld: goud getint vlak met beeldicoon (47:5455, 47:5456). */}
      <rect x={v.tile.x} y={v.tile.y} width={v.tile.width} height={v.tile.height} rx={v.tile.rx} fill="var(--hc-gold)" fillOpacity={0.14} />
      <rect
        x={v.tile.x + 0.5}
        y={v.tile.y + 0.5}
        width={v.tile.width - 1}
        height={v.tile.height - 1}
        rx={v.tile.rx - 0.5}
        stroke="var(--hc-gold)"
      />
      <path
        d={imageIcon}
        transform={`translate(${v.icon.x} ${v.icon.y}) scale(${v.icon.scale})`}
        stroke="var(--hc-gold)"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tekstregels en knop (47:5460–47:5463). */}
      {v.lines.map((line) => (
        <rect
          key={line.y}
          x={v.tile.x}
          y={line.y}
          width={line.width}
          height={v.lineHeight}
          rx={v.lineHeight / 2}
          fill="var(--hc-border-strong)"
        />
      ))}
      <rect x={v.button.x} y={v.button.y} width={v.button.width} height={v.button.height} rx={v.button.rx} fill="var(--hc-border)" />

      {/* Kop (47:5464). */}
      {monoLabel(v.title.x, v.title.y, "var(--hc-fg-subtle)", content.title)}

      {/* Rijlabels en gestapelde balken voor en na (47:5465–47:5472). */}
      {v.rows.map((row, rowIndex) => (
        <g key={row.barY}>
          {monoLabel(
            v.columnX,
            row.labelY,
            rowIndex === 0 ? "var(--hc-fg-subtle)" : "var(--hc-gold)",
            rowIndex === 0 ? content.before : content.after,
          )}
          {segments.map((segment, index) => {
            const part = row.parts[segment];
            return (
              <rect
                key={segment}
                className="il-retail-bar"
                style={{ animationDelay: `${0.2 + rowIndex * 0.6 + index * 0.12}s` }}
                x={part.x}
                y={row.barY}
                width={part.width}
                height={14}
                rx={7}
                fill={segmentFill[segment]}
              />
            );
          })}
        </g>
      ))}

      {/* Legenda (47:5473–47:5478). */}
      {segments.map((segment, index) => {
        const y = v.legend.y + index * v.legend.step;
        return (
          <g key={segment}>
            <circle cx={v.columnX + 4} cy={y} r={4} fill={segmentFill[segment]} />
            <text x={v.columnX + 16} y={y} dominantBaseline="central" fontFamily={MONO} fontSize={v.legendSize} fill="var(--hc-fg-muted)">
              {content.legend[segment]}
            </text>
          </g>
        );
      })}

      {/* Bijschrift (47:5479). */}
      <g className="il-retail-caption">{monoLabel(v.caption.x, v.caption.y, "var(--hc-gold)", content.caption)}</g>
    </svg>
  );
}

export const illustrationReady: boolean = true;

export function RetailHomegoodsIllustration({ content }: { content: Content }) {
  return (
    <>
      <RetailSvg content={content} variant="compact" className="absolute inset-0 size-full min-[480px]:hidden" />
      <RetailSvg content={content} variant="desktop" className="absolute inset-0 hidden size-full min-[480px]:block" />
    </>
  );
}
