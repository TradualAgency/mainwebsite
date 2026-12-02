import type { IndustriesMatrixContent } from "@/content/industry-pages/overview";

// Matrix-illustratie in de hero van /industries (Figma 45:764, mobiel 45:1054): bovenaan de vier
// sectoriconen in vakjes, daaronder vijf laagrijen (The Door … The Future) met per sector een stip;
// waar die laag in die sector het vaakst lekt staat een goud omrand "heet" vakje. Inline SVG in het
// 520×420-vak van PageHero; kleuren via de --hc-*-variabelen, laagnamen als echte SVG-tekst uit de
// content (vertaald), iconen uit het register (lucide, als geneste <svg>).
//
// Twee varianten, omdat het vak van PageHero altijd 520:420 is: vanaf 480px de desktopmatrix
// (520×420, maten uit 45:764), daaronder de compactere mobiele matrix naar 45:1054. Figma tekent die
// in 326×300; hier staat hij in 372×300 (zelfde verhouding als 520:420), met de kolommen iets verder
// uit elkaar. Op 390px (vak van 342 breed) schaalt hij naar ±0,92; de labels zijn daarom 13 in plaats
// van 12, zodat ze op het scherm rond de 12px uitkomen, zoals in Figma.
//
// De gestippelde hulplijnen lopen over de volle breedte, ook achter de laagnaam; de tekst krijgt een
// rand in de achtergrondkleur (paint-order: stroke), zodat de lijn pas na het label begint, ongeacht
// hoe lang de vertaling is.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference, en rustig: de
// sectorvakjes komen gestaffeld omhoog, de rijen verschijnen van boven naar beneden, de hete vakjes
// komen daarna op en hun gouden stip ademt langzaam. Zonder beweging staat de eindtoestand er compleet.

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-matrix-sector { animation: il-matrix-rise 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .il-matrix-row { animation: il-matrix-fade 0.5s ease-out both; }
  .il-matrix-hot { transform-box: fill-box; transform-origin: center; animation: il-matrix-pop 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .il-matrix-pulse { animation: il-matrix-breathe 4.8s ease-in-out infinite both; }
  @keyframes il-matrix-rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes il-matrix-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes il-matrix-pop { from { opacity: 0; transform: scale(0.7); } to { opacity: 1; transform: none; } }
  @keyframes il-matrix-breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
}
`;

type Variant = {
  width: number;
  height: number;
  /** Midden van de vier sectorkolommen. */
  columns: number[];
  /** Midden van de vijf laagrijen. */
  rows: number[];
  sectorTop: number;
  sectorSize: number;
  iconSize: number;
  hotSize: number;
  hotRadius: number;
  fontSize: number;
};

const variants: Record<"desktop" | "mobile", Variant> = {
  // 45:764: vakjes van 40 op y=24 (47:5279 e.v.), rijen elke 62,8 vanaf 121,4 (47:5295 e.v.),
  // hete vakjes van 28 (47:5299).
  desktop: {
    width: 520,
    height: 420,
    columns: [179, 276, 374, 471],
    rows: [121, 184, 247, 310, 373],
    sectorTop: 24,
    sectorSize: 40,
    iconSize: 22,
    hotSize: 28,
    hotRadius: 8,
    fontSize: 12,
  },
  // 45:1054: vakjes van 32 op y=14, rijen elke 44 vanaf 86, hete vakjes van 20; kolommen 63 uit
  // elkaar (Figma 59-60) in het bredere vak.
  mobile: {
    width: 372,
    height: 300,
    columns: [139, 202, 265, 328],
    rows: [86, 130, 174, 218, 262],
    sectorTop: 14,
    sectorSize: 32,
    iconSize: 18,
    hotSize: 20,
    hotRadius: 6,
    fontSize: 13,
  },
};

function MatrixSvg({
  content,
  variant,
  className,
}: {
  content: IndustriesMatrixContent;
  variant: "desktop" | "mobile";
  className: string;
}) {
  const v = variants[variant];
  const sectorCount = content.sectors.length;

  return (
    <svg viewBox={`0 0 ${v.width} ${v.height}`} className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Sectoriconen in vakjes boven de kolommen (47:5279–47:5292). */}
      {content.sectors.map((sector, index) => {
        const Icon = sector.icon;
        const cx = v.columns[index];
        const x = cx - v.sectorSize / 2;
        const inset = (v.sectorSize - v.iconSize) / 2;
        return (
          <g key={sector.id} className="il-matrix-sector" style={{ animationDelay: `${index * 0.12}s` }}>
            <rect
              x={x + 0.5}
              y={v.sectorTop + 0.5}
              width={v.sectorSize - 1}
              height={v.sectorSize - 1}
              rx={7.5}
              fill="var(--hc-bg-100)"
              stroke="var(--hc-border-strong)"
            />
            <Icon
              x={x + inset}
              y={v.sectorTop + inset}
              size={v.iconSize}
              strokeWidth={1.75}
              color="var(--hc-fg)"
            />
          </g>
        );
      })}

      {/* Vijf laagrijen: hulplijn, laagnaam en per sector een stip of een heet vakje. */}
      {content.layers.map((layer, rowIndex) => {
        const cy = v.rows[rowIndex];
        const rowDelay = 0.5 + rowIndex * 0.14;
        return (
          <g key={layer.name} className="il-matrix-row" style={{ animationDelay: `${rowDelay}s` }}>
            <line
              x1={0}
              x2={v.width}
              y1={cy + 0.5}
              y2={cy + 0.5}
              stroke="var(--hc-border)"
              strokeDasharray="3 4"
            />
            <text
              x={0}
              y={cy}
              dominantBaseline="central"
              fontFamily={MONO}
              fontSize={v.fontSize}
              fontWeight={500}
              letterSpacing={0.48}
              fill="var(--hc-fg-subtle)"
              stroke="var(--hc-bg)"
              strokeWidth={12}
              strokeLinejoin="round"
              paintOrder="stroke"
            >
              {layer.name.toUpperCase()}
            </text>
            {layer.hot.slice(0, sectorCount).map((hot, colIndex) => {
              const cx = v.columns[colIndex];
              if (!hot) {
                return <circle key={colIndex} cx={cx} cy={cy} r={3} fill="var(--hc-border-strong)" />;
              }
              const half = v.hotSize / 2;
              return (
                <g
                  key={colIndex}
                  className="il-matrix-hot"
                  style={{ animationDelay: `${rowDelay + 0.25 + colIndex * 0.08}s` }}
                >
                  <rect
                    x={cx - half + 0.5}
                    y={cy - half + 0.5}
                    width={v.hotSize - 1}
                    height={v.hotSize - 1}
                    rx={v.hotRadius - 0.5}
                    fill="var(--hc-bg)"
                  />
                  <rect
                    x={cx - half + 0.5}
                    y={cy - half + 0.5}
                    width={v.hotSize - 1}
                    height={v.hotSize - 1}
                    rx={v.hotRadius - 0.5}
                    fill="var(--hc-gold)"
                    fillOpacity={0.14}
                    stroke="var(--hc-gold)"
                  />
                  <circle
                    className="il-matrix-pulse"
                    style={{ animationDelay: `${2 + rowIndex * 0.6 + colIndex * 0.3}s` }}
                    cx={cx}
                    cy={cy}
                    r={3}
                    fill="var(--hc-gold)"
                  />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export function MatrixIllustration({ content }: { content: IndustriesMatrixContent }) {
  return (
    <>
      <MatrixSvg content={content} variant="mobile" className="absolute inset-0 size-full min-[480px]:hidden" />
      <MatrixSvg content={content} variant="desktop" className="absolute inset-0 hidden size-full min-[480px]:block" />
    </>
  );
}
