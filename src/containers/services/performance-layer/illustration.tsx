import type { PerformanceLayerIllustrationContent } from "@/content/service-pages/performance-layer";

// Hero-illustratie van de Performance Layer (Figma 41:1201): een gestippelde lus (43:897) met vijf
// knopen (Measure → Report, 43:901–43:917), een gouden voortgangsboog (43:898) en "EVERY MONTH" in
// het midden. Inline SVG in het 520×420-vak van PageHero; kleuren via de --hc-*-variabelen, tekst
// als echte SVG-tekst.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de voortgangsboog
// schuift stap voor stap van knoop naar knoop de lus rond (elke maand dezelfde ronde). Zonder
// beweging staat de boog stil tussen Measure en Prioritize, precies zoals in Figma.

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Middelpunt en straal van de lus (43:897: 236×236 op 132,94).
const CX = 250;
const CY = 212;
const R = 117.5;

// Geist Mono 12px: 0,6em per teken plus 0,04em letterspatiëring. Nodig om te bepalen of een
// (vertaald) label naast de knoop past; zo niet, dan komt het nummer op een eigen regel erboven.
const CHAR = 12 * 0.6 + 0.48;
const LINE = 15.6;
const EDGE = 4;

// Iconen uit Figma (43:902, 43:906, 43:910, 43:914, 43:918), 22×22.
const icons: Record<PerformanceLayerIllustrationContent["nodes"][number]["id"], string> = {
  measure: "M2.75 11H6.41667L9.16667 3.66667L12.8333 18.3333L15.5833 11H19.25",
  prioritize: "M3.66667 5.5H18.3333M3.66667 11H12.8333M3.66667 16.5H9.16667",
  build: "M7.33333 5.5L1.83333 11L7.33333 16.5M14.6667 5.5L20.1667 11L14.6667 16.5",
  test: "M4.58333 11L9.16667 15.5833L18.3333 6.41667",
  report:
    "M16.5 6.41667L12.8333 2.75H5.5V19.25H16.5V6.41667ZM12.8333 2.75V6.41667H16.5M8.25 11.9167H13.75M8.25 15.5833H13.75",
};

// Eén ronde = vijf stappen van 72°, met telkens een pauze op de knoop.
const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-performance-progress {
    transform-box: view-box;
    transform-origin: ${CX}px ${CY}px;
    animation: il-performance-loop 12s cubic-bezier(0.65, 0, 0.35, 1) 1s infinite both;
  }
  @keyframes il-performance-loop {
    0%, 14% { transform: rotate(0deg); }
    20%, 34% { transform: rotate(72deg); }
    40%, 54% { transform: rotate(144deg); }
    60%, 74% { transform: rotate(216deg); }
    80%, 94% { transform: rotate(288deg); }
    100% { transform: rotate(360deg); }
  }
}
`;

type Label = { lines: string[]; x: number; y: number; anchor: "start" | "middle" | "end" };

/** Positie van het label naast een 56×56-knoop, 14px ervandaan zoals in Figma. */
function labelFor(node: PerformanceLayerIllustrationContent["nodes"][number], index: number): Label {
  const number = String(index + 1).padStart(2, "0");
  const name = node.label.toUpperCase();
  const full = `${number} ${name}`;
  const width = full.length * CHAR;

  if (node.side === "top") return { lines: [full], x: node.x + 28, y: node.y - 16.2, anchor: "middle" };

  const right = node.side === "right";
  const x = right ? node.x + 70 : node.x - 14;
  const fits = right ? x + width <= 520 - EDGE : x - width >= EDGE;
  return {
    lines: fits ? [full] : [number, name],
    x,
    y: node.y + 28,
    anchor: right ? "start" : "end",
  };
}

export function PerformanceLayerIllustration({ content }: { content: PerformanceLayerIllustrationContent }) {
  return (
    <svg viewBox="0 0 520 420" className="size-full" fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen op de boven- en onderkant van de lus (43:895, 43:896). */}
      {[93.5, 329.5].map((y) => (
        <line key={y} x1={0} x2={520} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* De lus (43:897). */}
      <circle cx={CX} cy={CY} r={R} stroke="var(--hc-border-strong)" strokeDasharray="4 4" />

      {/* Voortgangsboog van Measure naar Prioritize (43:898): 72° van de cirkel. */}
      <path
        className="il-performance-progress"
        d={`M${CX} ${CY - 117.25}A117.25 117.25 0 0 1 361.51 175.77`}
        stroke="var(--hc-gold)"
        strokeWidth={1.5}
      />

      {/* "EVERY MONTH" in het midden (43:899, 43:900). */}
      {content.centre.map((line, index) => (
        <text
          key={line}
          x={CX}
          y={CY - 10 + index * 20}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={MONO}
          fontSize={12}
          fontWeight={500}
          letterSpacing={0.48}
          fill="var(--hc-gold)"
        >
          {line.toUpperCase()}
        </text>
      ))}

      {/* Knopen met labels. */}
      {content.nodes.map((node, index) => {
        const color = node.highlight ? "var(--hc-gold)" : "var(--hc-fg)";
        const label = labelFor(node, index);
        const top = label.y - ((label.lines.length - 1) * LINE) / 2;
        return (
          <g key={node.id}>
            <rect
              x={node.x + 0.5}
              y={node.y + 0.5}
              width={55}
              height={55}
              rx={11.5}
              // Report is in Figma 14% goud over de bandkleur; de dekkende onderlaag verbergt de lus.
              fill={node.highlight ? "var(--hc-bg)" : "var(--hc-bg-100)"}
              stroke={node.highlight ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            />
            {node.highlight && <rect x={node.x + 1} y={node.y + 1} width={54} height={54} rx={11} fill="var(--hc-gold)" fillOpacity={0.14} />}
            <path
              d={icons[node.id]}
              transform={`translate(${node.x + 16} ${node.y + 16})`}
              stroke={color}
              strokeWidth={1.375}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x={label.x}
              textAnchor={label.anchor}
              dominantBaseline="central"
              fontFamily={MONO}
              fontSize={12}
              fontWeight={500}
              letterSpacing={0.48}
              fill={node.highlight ? "var(--hc-gold)" : "var(--hc-fg-subtle)"}
            >
              {label.lines.map((line, lineIndex) => (
                <tspan key={line} x={label.x} y={top + lineIndex * LINE}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
