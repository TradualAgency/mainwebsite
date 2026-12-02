import type { AgenticReadinessIllustrationContent } from "@/content/service-pages/agentic-readiness";

// Hero-illustratie van Agentic Readiness (Figma 41:1379): links vier AI-assistenten als tekstchips
// (agents die kopen), rechts vier agents (agents die werken), allebei met lijnen verbonden met
// "Your store" in het midden: een goud omrand vak met halo en het Tradual-merkteken. Inline SVG in
// het 520×420-vak van PageHero; kleuren via de --hc-*-variabelen, tekst als echte SVG-tekst.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de halo pulseert
// zacht en de gouden verbindingslijnen lichten om de beurt op. Zonder beweging is alles compleet.

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-agentic-halo { transform-box: fill-box; transform-origin: center; animation: il-agentic-pulse 3.2s ease-in-out infinite; }
  .il-agentic-link { animation: il-agentic-glow 3.2s ease-in-out infinite; }
  @keyframes il-agentic-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(1.06); } }
  @keyframes il-agentic-glow { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
}
`;

// Chips: 36 hoog; links op x=0 (112 breed), rechts op x=388 (132 breed).
const CHIP_HEIGHT = 36;
const BUYER = { x: 0, width: 112 };
const AGENT = { x: 388, width: 132 };
// Verticale verzamellijnen en het middenvak (42:1010 … 42:1015).
const LEFT_BUS = 160;
const RIGHT_BUS = 360;
const STORE = { x: 210, y: 160, size: 100 };

function Chip({ x, y, width, label }: { x: number; y: number; width: number; label: string }) {
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y - CHIP_HEIGHT / 2 + 0.5}
        width={width - 1}
        height={CHIP_HEIGHT - 1}
        rx={7.5}
        fill="var(--hc-bg-100)"
        stroke="var(--hc-border-strong)"
      />
      <text
        x={x + width / 2}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={MONO}
        fontSize={13}
        fill="var(--hc-fg)"
      >
        {label}
      </text>
    </g>
  );
}

export function AgenticReadinessIllustration({ content }: { content: AgenticReadinessIllustrationContent }) {
  const first = content.rows[0]?.y ?? 120;
  const last = content.rows[content.rows.length - 1]?.y ?? 300;
  const middle = STORE.y + STORE.size / 2;

  return (
    <svg viewBox="0 0 520 420" className="size-full" fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen op de chiprijen (42:980 … 42:983). */}
      {content.rows.map((row) => (
        <line
          key={`guide-${row.y}`}
          x1={0}
          x2={520}
          y1={row.y - 0.5}
          y2={row.y - 0.5}
          stroke="var(--hc-border)"
          strokeDasharray="4 4"
          strokeDashoffset={2}
        />
      ))}

      {/* Kolomlabels (42:984, 42:985). */}
      <text x={0} y={60} dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-fg-subtle)">
        {content.buyersLabel.toUpperCase()}
      </text>
      <text x={520} y={60} textAnchor="end" dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-fg-subtle)">
        {content.agentsLabel.toUpperCase()}
      </text>

      {/* Lijnen van de chips naar de verzamellijnen (42:988, 42:991 …). */}
      <g stroke="var(--hc-border-strong)" strokeWidth={1.5} strokeLinejoin="round">
        {content.rows.map((row) => (
          <g key={`lines-${row.y}`}>
            <line x1={BUYER.x + BUYER.width} x2={LEFT_BUS} y1={row.y} y2={row.y} />
            <line x1={RIGHT_BUS} x2={AGENT.x} y1={row.y} y2={row.y} />
          </g>
        ))}
        <line x1={LEFT_BUS} x2={LEFT_BUS} y1={first} y2={last} />
        <line x1={RIGHT_BUS} x2={RIGHT_BUS} y1={first} y2={last} />
      </g>

      {/* Gouden verbindingen naar het middenvak (42:1011, 42:1013). */}
      <g stroke="var(--hc-gold)" strokeWidth={1.5} strokeLinejoin="round">
        <line className="il-agentic-link" x1={LEFT_BUS} x2={STORE.x} y1={middle} y2={middle} />
        <line
          className="il-agentic-link"
          style={{ animationDelay: "1.6s" }}
          x1={STORE.x + STORE.size}
          x2={RIGHT_BUS}
          y1={middle}
          y2={middle}
        />
      </g>

      {/* Chips: AI-assistenten links, agents rechts. */}
      {content.rows.map((row) => (
        <g key={`chips-${row.y}`}>
          <Chip x={BUYER.x} y={row.y} width={BUYER.width} label={row.buyer} />
          <Chip x={AGENT.x} y={row.y} width={AGENT.width} label={row.agent} />
        </g>
      ))}

      {/* Halo en middenvak "Your store" (42:1014, 42:1015). */}
      <rect className="il-agentic-halo" x={198} y={148} width={124} height={124} rx={20} fill="var(--hc-gold)" fillOpacity={0.14} />
      <rect
        x={STORE.x + 0.5}
        y={STORE.y + 0.5}
        width={STORE.size - 1}
        height={STORE.size - 1}
        rx={11.5}
        fill="var(--hc-bg-100)"
        stroke="var(--hc-gold)"
      />
      {/* Merkteken (42:1016), 44×44 op (27, 19) in het vak. */}
      <g transform={`translate(${STORE.x + 27} ${STORE.y + 19})`} fill="var(--hc-gold)">
        <path d="M22 4.4L13.4534 19.2034H30.5466L22 4.4Z" />
        <path d="M11.6934 21.2397L3.146 36.043H20.24L11.6934 21.2397Z" />
        <path d="M32.3066 21.2397L23.76 36.043H40.854L32.3066 21.2397Z" />
      </g>
      <text
        x={STORE.x + STORE.size / 2}
        y={STORE.y + 79}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={MONO}
        fontSize={12}
        fontWeight={500}
        letterSpacing={0.48}
        fill="var(--hc-gold)"
      >
        {content.store.toUpperCase()}
      </text>
    </svg>
  );
}
