import type { StackRebuildIllustrationContent } from "@/content/service-pages/stack-rebuild";

// Hero-illustratie van Stack Rebuild (Figma 41:997): links de rommelige stack (codeblokken, deels
// gestippeld = losse apps en pixels), een gouden pijl, rechts drie schone blokken. Inline SVG in
// het 520×420-vak van PageHero; kleuren via de --hc-*-variabelen, tekst als echte SVG-tekst.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de pijl tekent zich,
// de schone blokken schuiven gestaffeld in en de losse blokken flikkeren zacht. Pure CSS bij het
// laden (de hero staat boven de vouw), dus ook zonder JavaScript is de eindtoestand compleet.

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Iconen uit Figma (42:945, 42:949, 42:953), 22×22.
const icons: Record<StackRebuildIllustrationContent["clean"][number]["id"], string> = {
  theme: "M3.66667 8.25H18.3333M3.66667 4.58333H18.3333V17.4167H3.66667V4.58333Z",
  checkout:
    "M2.75 5.5H4.58333L6.41667 14.6667H16.5L18.3333 8.25H6.41667M8.25 18.3333H8.25917M15.5833 18.3333H15.5925",
  tracking: "M2.75 11H6.41667L9.16667 3.66667L12.8333 18.3333L15.5833 11H19.25",
};

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-stack-rebuild-loose { animation: il-stack-rebuild-flicker 4.8s ease-in-out infinite both; }
  .il-stack-rebuild-arrow { stroke-dasharray: 90; animation: il-stack-rebuild-draw 0.7s ease-out 0.35s both; }
  .il-stack-rebuild-clean { animation: il-stack-rebuild-in 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  @keyframes il-stack-rebuild-flicker { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
  @keyframes il-stack-rebuild-draw { from { stroke-dashoffset: 90; } to { stroke-dashoffset: 0; } }
  @keyframes il-stack-rebuild-in { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
}
`;

export function StackRebuildIllustration({ content }: { content: StackRebuildIllustrationContent }) {
  return (
    <svg viewBox="0 0 520 420" className="size-full" fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen boven en onder (42:923, 42:924). */}
      {[60.5, 360.5].map((y) => (
        <line key={y} x1={0} x2={520} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Kolomlabels (42:925, 42:926). */}
      <text x={30} y={36} dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-fg-subtle)">
        {content.before.toUpperCase()}
      </text>
      <text x={330} y={36} dominantBaseline="central" fontFamily={MONO} fontSize={12} fontWeight={500} letterSpacing={0.48} fill="var(--hc-gold)">
        {content.after.toUpperCase()}
      </text>

      {/* Voor: rommelige codeblokken. */}
      {content.messy.map((block, index) => (
        <g
          key={`${block.token}-${block.y}`}
          className={block.loose ? "il-stack-rebuild-loose" : undefined}
          style={block.loose ? { animationDelay: `${index * 0.6}s` } : undefined}
        >
          <rect
            x={block.x + 0.5}
            y={block.y + 0.5}
            width={block.width - 1}
            height={27}
            rx={7.5}
            fill={block.loose ? "none" : "var(--hc-bg-100)"}
            stroke={block.loose ? "var(--hc-fg-subtle)" : "var(--hc-border-strong)"}
            strokeDasharray={block.loose ? "3 3" : undefined}
          />
          <text
            x={block.x + 10}
            y={block.y + 14}
            dominantBaseline="central"
            fontFamily={MONO}
            fontSize={13}
            fill={block.loose ? "var(--hc-fg-subtle)" : "var(--hc-fg-muted)"}
          >
            {block.token}
          </text>
        </g>
      ))}

      {/* Pijl (42:943). */}
      <path
        className="il-stack-rebuild-arrow"
        d="M230 210.5H299.75M295 205.75L299.75 210.5L295 215.25"
        stroke="var(--hc-gold)"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Na: drie schone blokken (42:944, 42:948, 42:952). */}
      {content.clean.map((block, index) => {
        const color = block.highlight ? "var(--hc-gold)" : "var(--hc-fg)";
        return (
          <g key={block.id} className="il-stack-rebuild-clean" style={{ animationDelay: `${0.75 + index * 0.12}s` }}>
            <rect
              x={330.5}
              y={block.y + 0.5}
              width={169}
              height={71}
              rx={11.5}
              fill="var(--hc-bg-100)"
              stroke={block.highlight ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            />
            <path
              d={icons[block.id]}
              transform={`translate(351 ${block.y + 25})`}
              stroke={color}
              strokeWidth={1.375}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x={386} y={block.y + 36} dominantBaseline="central" fontFamily={MONO} fontSize={13} fill={color}>
              {block.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
