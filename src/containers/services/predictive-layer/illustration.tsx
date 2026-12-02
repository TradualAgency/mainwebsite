import type { PredictiveLayerIllustrationContent } from "@/content/service-pages/predictive-layer";

// Hero-illustratie van de Predictive Layer (Figma 70:1261): bovenaan drie knooppunten (Repurchase,
// Churn risk, Demand), daaronder een lijngrafiek met historie (grijs), een "vandaag"-punt en een
// gestippelde gouden voorspelling met onzekerheidsband. Inline SVG in het 520×420-vak van PageHero;
// kleuren via de --hc-*-variabelen, tekst als echte SVG-tekst.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de historie tekent
// zich, het vandaag-punt verschijnt, de voorspelling tekent zich (via een masker, zodat de
// stippellijn zelf intact blijft), de band vloeit in en het punt pulseert zacht. Zonder beweging
// (of zonder JavaScript) is de eindtoestand compleet: de pulsring staat dan op opacity 0.

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Grafiek-geometrie uit Figma, omgerekend naar het 520×420-vak.
// Historie 71:1113 (op 20,190), voorspelling 71:1115 en band 71:1111 (op 300,118, band afgekapt
// op de bovenrand van het frame), vandaag-lijn 71:1117 (x=300) en -punt 71:1119 (300,190).
const HISTORY = "M20 280L60 262L100 270L140 240L180 250L220 215L260 222L300 190";
const FORECAST = "M300 190L340 175L380 180L420 150L460 140L500 118";
const BAND = "M300 190L340 168L380 166L420 130L460 118H500V170H420L380 190L340 184Z";
const TODAY = { x: 300, y: 190 };

// Iconen uit Figma (71:1126, 71:1135, 71:1142), 22×22.
const icons: Record<PredictiveLayerIllustrationContent["nodes"][number]["id"], string[]> = {
  repurchase: [
    "M15.5833 1.83333L19.25 5.5L15.5833 9.16667",
    "M2.75 10.0833V9.16667C2.75 8.19421 3.13631 7.26158 3.82394 6.57394C4.51157 5.88631 5.44421 5.5 6.41667 5.5H19.25",
    "M6.41667 20.1667L2.75 16.5L6.41667 12.8333",
    "M19.25 11.9167V12.8333C19.25 13.8058 18.8637 14.7384 18.1761 15.4261C17.4884 16.1137 16.5558 16.5 15.5833 16.5H2.75",
  ],
  churn: ["M20.1667 15.5833L12.375 7.79167L7.79167 12.375L1.83333 6.41667", "M14.6667 15.5833H20.1667V10.0833"],
  demand: [
    "M19.25 14.6667V7.33333C19.2497 7.01183 19.1648 6.69608 19.0039 6.41773C18.843 6.13939 18.6118 5.90825 18.3333 5.7475L11.9167 2.08083C11.638 1.91992 11.3218 1.83521 11 1.83521C10.6782 1.83521 10.362 1.91992 10.0833 2.08083L3.66667 5.7475C3.38824 5.90825 3.15698 6.13939 2.99609 6.41773C2.8352 6.69608 2.75033 7.01183 2.75 7.33333V14.6667C2.75033 14.9882 2.8352 15.3039 2.99609 15.5823C3.15698 15.8606 3.38824 16.0918 3.66667 16.2525L10.0833 19.9192C10.362 20.0801 10.6782 20.1648 11 20.1648C11.3218 20.1648 11.638 20.0801 11.9167 19.9192L18.3333 16.2525C18.6118 16.0918 18.843 15.8606 19.0039 15.5823C19.1648 15.3039 19.2497 14.9882 19.25 14.6667Z",
    "M3.025 6.41667L11 11L18.975 6.41667",
    "M11 20.1667V11",
  ],
};

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-predictive-node { animation: il-predictive-fade 0.5s ease-out both; }
  .il-predictive-history { stroke-dasharray: 340; animation: il-predictive-draw-history 1s ease-out 0.2s both; }
  .il-predictive-point { transform-box: fill-box; transform-origin: center; animation: il-predictive-pop 0.35s ease-out 1.15s both; }
  .il-predictive-reveal { stroke-dasharray: 240; animation: il-predictive-draw-forecast 0.9s ease-out 1.35s both; }
  .il-predictive-band { animation: il-predictive-fade 0.8s ease-out 1.6s both; }
  .il-predictive-pulse { transform-box: fill-box; transform-origin: center; animation: il-predictive-pulse 2.4s ease-out 2.4s infinite; }
  @keyframes il-predictive-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes il-predictive-draw-history { from { stroke-dashoffset: 340; } to { stroke-dashoffset: 0; } }
  @keyframes il-predictive-draw-forecast { from { stroke-dashoffset: 240; } to { stroke-dashoffset: 0; } }
  @keyframes il-predictive-pop { from { opacity: 0; transform: scale(0); } to { opacity: 1; transform: none; } }
  @keyframes il-predictive-pulse { 0% { opacity: 0.6; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(2.6); } }
}
`;

export function PredictiveLayerIllustration({ content }: { content: PredictiveLayerIllustrationContent }) {
  return (
    <svg viewBox="0 0 520 420" className="size-full" fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>
      <defs>
        {/* Masker dat de stippellijn van de voorspelling van links naar rechts onthult. */}
        <mask id="il-predictive-forecast-mask" maskUnits="userSpaceOnUse" x={0} y={0} width={520} height={420}>
          <path className="il-predictive-reveal" d={FORECAST} stroke="white" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>

      {/* Knooppunten met label (71:1123–71:1146). */}
      {content.nodes.map((node, index) => {
        const color = node.highlight ? "var(--hc-gold)" : "var(--hc-fg)";
        return (
          <g key={node.id} className="il-predictive-node" style={{ animationDelay: `${index * 0.1}s` }}>
            <rect
              x={node.x + 0.5}
              y={8.5}
              width={55}
              height={55}
              rx={11.5}
              fill={node.highlight ? "var(--hc-gold)" : "var(--hc-bg-100)"}
              fillOpacity={node.highlight ? 0.14 : 1}
              stroke={node.highlight ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            />
            <g transform={`translate(${node.x + 17} 25)`} stroke={color} strokeWidth={1.46667} strokeLinecap="round" strokeLinejoin="round">
              {icons[node.id].map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <text
              x={node.x + 70}
              y={36}
              dominantBaseline="central"
              fontFamily={MONO}
              fontSize={12}
              fontWeight={500}
              letterSpacing={0.48}
              fill={node.highlight ? "var(--hc-gold)" : "var(--hc-fg-subtle)"}
            >
              {node.label.toUpperCase()}
            </text>
          </g>
        );
      })}

      {/* Gestippelde hulplijnen boven en onder de grafiek (70:1262, 70:1263). */}
      {[93.5, 329.5].map((y) => (
        <line key={y} x1={0} x2={520} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Onzekerheidsband rond de voorspelling (71:1111). */}
      <path className="il-predictive-band" d={BAND} fill="var(--hc-gold)" fillOpacity={0.14} />

      {/* Historie (71:1113). */}
      <path
        className="il-predictive-history"
        d={HISTORY}
        stroke="var(--hc-fg-subtle)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Voorspelling (71:1115): gestippeld, onthuld via het masker. */}
      <path
        d={FORECAST}
        mask="url(#il-predictive-forecast-mask)"
        stroke="var(--hc-gold)"
        strokeWidth={2}
        strokeDasharray="5.5 4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Vandaag-lijn (71:1117) en -punt (71:1119), met een pulsring die alleen met beweging zichtbaar wordt. */}
      <line x1={TODAY.x} x2={TODAY.x} y1={94} y2={330} stroke="var(--hc-border)" strokeDasharray="4 4" />
      <circle className="il-predictive-pulse" cx={TODAY.x} cy={TODAY.y} r={5} fill="var(--hc-gold)" opacity={0} />
      <circle className="il-predictive-point" cx={TODAY.x} cy={TODAY.y} r={5} fill="var(--hc-gold)" />

      {/* Aslabels (71:1120–71:1122): Today gecentreerd op de vandaag-lijn, Forecast rechts uitgelijnd. */}
      <text x={20} y={352} dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-fg-subtle)">
        {content.history.toUpperCase()}
      </text>
      <text x={TODAY.x} y={352} textAnchor="middle" dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-fg-subtle)">
        {content.today.toUpperCase()}
      </text>
      <text x={500} y={352} textAnchor="end" dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-gold)">
        {content.forecast.toUpperCase()}
      </text>
    </svg>
  );
}
