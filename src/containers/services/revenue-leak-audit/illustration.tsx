import type { RevenueLeakAuditIllustrationContent } from "@/content/service-pages/revenue-leak-audit";

// Hero-illustratie van de Revenue Leak Audit (Figma 41:773): de vijf lagen van het Revenue Leak-model
// als trapsgewijze balken met een spoortje (Het Lek in goud), en rechts een gestippelde scanlijn met
// scankop. Het spoortje is een diagram, geen meetwaarde: er staan bewust geen bedragen bij.
// Inline SVG in het 520×420-vak van PageHero; kleuren via de --hc-*-variabelen, tekst als echte SVG-tekst.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de spoortjes lopen bij
// het laden vol en de scankop glijdt langzaam langs de lijn op en neer. Zonder beweging staat alles
// in de eindtoestand van Figma (kop bovenaan, spoortjes gevuld).

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Geist Mono 12px met 0.48px spatiëring: "01" plus twee spaties (zoals in Figma) ≈ 31px.
const NAME_OFFSET = 31;

// De kop reist van de bovenkant van de lijn (y 24) naar de onderkant (y 404) minus zijn eigen hoogte.
const SCAN_TRAVEL = 356;

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-audit-level { transform-box: fill-box; transform-origin: left center; animation: il-audit-fill 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .il-audit-head { animation: il-audit-scan 7s ease-in-out 1.2s infinite both; }
  @keyframes il-audit-fill { from { transform: scaleX(0); } to { transform: none; } }
  @keyframes il-audit-scan { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(${SCAN_TRAVEL}px); } }
}
`;

export function RevenueLeakAuditIllustration({ content }: { content: RevenueLeakAuditIllustrationContent }) {
  return (
    <svg viewBox="0 0 520 420" className="size-full" fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen tussen de lagen (42:895–42:899). */}
      {[69.5, 139.5, 209.5, 279.5, 349.5].map((y) => (
        <line key={y} x1={0} x2={520} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Vijf laagbalken (42:900–42:919). */}
      {content.layers.map((layer, index) => {
        const accent = layer.highlight ? "var(--hc-gold)" : "var(--hc-fg)";
        const textY = layer.y + 24;
        return (
          <g key={layer.id}>
            <rect
              x={layer.x + 0.5}
              y={layer.y + 0.5}
              width={339}
              height={47}
              rx={11.5}
              fill="var(--hc-bg-100)"
              stroke={layer.highlight ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            />
            <text x={layer.x + 16} y={textY} dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill={accent}>
              {layer.number}
            </text>
            <text
              x={layer.x + 16 + NAME_OFFSET}
              y={textY}
              dominantBaseline="central"
              fontFamily={MONO}
              fontSize={12}
              fontWeight={500}
              letterSpacing={0.48}
              fill={accent}
            >
              {layer.label.toUpperCase()}
            </text>
            {/* Spoortje van 130px met vulling. */}
            <rect x={layer.x + 190} y={layer.y + 21} width={130} height={6} rx={3} fill="var(--hc-border)" />
            <rect
              className="il-audit-level"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              x={layer.x + 190}
              y={layer.y + 21}
              width={layer.level}
              height={6}
              rx={3}
              fill={layer.highlight ? "var(--hc-gold)" : "var(--hc-fg-subtle)"}
            />
          </g>
        );
      })}

      {/* Scanlijn (42:920), gestippeld goud. */}
      <line x1={440} x2={440} y1={24} y2={404} stroke="var(--hc-gold)" strokeWidth={1.5} strokeDasharray="5 4" />

      {/* Scankop (42:921) en label (42:922). */}
      <rect
        className="il-audit-head"
        x={428.5}
        y={12.5}
        width={23}
        height={23}
        rx={7.5}
        fill="var(--hc-gold)"
        fillOpacity={0.14}
        stroke="var(--hc-gold)"
      />
      <text x={460} y={24} dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-gold)">
        {content.scan.toUpperCase()}
      </text>
    </svg>
  );
}
