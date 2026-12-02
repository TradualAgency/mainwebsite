import type { OverviewIllustrationContent } from "@/content/service-pages/overview";
import type { OverviewIllustrationNode } from "@/content/shared/service-pages/overview";

// Route-illustratie in de hero van /services (Figma 39:1088, mobiel 40:742): vijf vakken als
// trap omhoog (Audit → Rebuild → Performance → Predictive → Agentic), verbonden met haakse lijnen;
// de laatste stap is goud. Figma heeft vier treden; de Predictive Layer is als vierde trede
// toegevoegd, zodat de nummers 01–05 gelijklopen met de dienstkaarten en het megamenu. Inline SVG
// in het 520×420-vak van PageHero; kleuren via de --hc-*-variabelen, labels als echte SVG-tekst.
//
// Twee varianten, omdat het vak van PageHero altijd 520:420 is: vanaf 480px de desktoptrap
// (520×420), daaronder de compactere mobiele trap naar 40:742. Die staat in een vak van 440×355
// (zelfde verhouding als 520:420), zodat vijf treden met hun labels passen. Op 390px (vak van 342
// breed) schaalt hij naar ±0,78; de labels zijn daarom 13,5 in plaats van 12, zodat ze op het
// scherm rond de 10,5px uitkomen. De labels staan links en zijn per vak ingesprongen, zodat ze vrij blijven van het
// volgende vak. De gestippelde hulplijnen lopen door het midden van elk vak.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de vakken komen
// gestaffeld omhoog, de verbindingslijnen tekenen zich en de gouden halo ademt. Zonder beweging
// (of zonder JavaScript) staat de eindtoestand er compleet.

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Iconen uit Figma (39:1101, 39:1106, 39:1111, 39:1116), getekend op 28×28. De Predictive Layer
// staat niet in Figma: dat is het lucide-icoon "chart-line" (het icoon van de dienst in het
// register), net als de andere omgerekend van 24 naar 28.
const icons: Record<OverviewIllustrationNode["id"], string[]> = {
  audit: [
    "M21 12.8333C21 17.3437 17.3437 21 12.8333 21C8.32301 21 4.66667 17.3437 4.66667 12.8333C4.66667 8.32301 8.32301 4.66667 12.8333 4.66667C17.3437 4.66667 21 8.32301 21 12.8333Z",
    "M23.3333 23.3333L18.6667 18.6667",
  ],
  rebuild: ["M14 3.5L24.5 9.33333L14 15.1667L3.5 9.33333L14 3.5Z", "M3.5 15.1667L14 21L24.5 15.1667"],
  performance: ["M3.5 14H8.16667L11.6667 4.66667L16.3333 23.3333L19.8333 14H24.5"],
  predictive: [
    "M3.5 3.5V22.1667C3.5 22.7855 3.74583 23.379 4.18342 23.8166C4.621 24.2542 5.21449 24.5 5.83333 24.5H24.5",
    "M22.1667 10.5L16.3333 16.3333L11.6667 11.6667L8.16667 15.1667",
  ],
  agentic: [
    "M14 3.5L16.1 9.56667L22.1667 11.6667L16.1 13.7667L14 19.8333L11.9 13.7667L5.83333 11.6667L11.9 9.56667L14 3.5Z",
    "M22.1667 18.6667V24.5M19.25 21.5833H25.0833",
  ],
};

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-overview-node { animation: il-overview-rise 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .il-overview-link { stroke-dasharray: 140; animation: il-overview-draw 0.5s ease-out both; }
  .il-overview-halo { transform-box: fill-box; transform-origin: center; animation: il-overview-breathe 3.6s ease-in-out 1.4s infinite both; }
  @keyframes il-overview-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @keyframes il-overview-draw { from { stroke-dashoffset: 140; } to { stroke-dashoffset: 0; } }
  @keyframes il-overview-breathe { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.55; transform: scale(0.94); } }
}
`;

type Variant = {
  width: number;
  height: number;
  size: number;
  radius: number;
  fontSize: number;
  icon: number;
  label: (node: OverviewIllustrationNode) => { x: number; y: number; anchor: "middle" | "start" };
};

const variants: Record<"desktop" | "mobile", Variant> = {
  // 39:1089–39:1095: labels (16px hoog) gecentreerd, bovenkant 26px boven elk vak.
  desktop: {
    width: 520,
    height: 420,
    size: 72,
    radius: 12,
    fontSize: 12,
    icon: 28,
    label: (node) => ({ x: node.x + 36.5, y: node.y - 26, anchor: "middle" }),
  },
  // 40:743–40:768: labels links, 24px boven elk vak en per vak naar links ingesprongen.
  mobile: {
    width: 440,
    height: 355,
    size: 52,
    radius: 12,
    fontSize: 13.5,
    icon: 22,
    label: (node) => ({ x: node.x - mobileLabelIndent[node.id], y: node.y - 24, anchor: "start" }),
  },
};

// Inspringing per label: lang genoeg dat het label vóór het volgende vak eindigt, en het laatste
// label binnen de rechterrand van het vak blijft.
const mobileLabelIndent: Record<OverviewIllustrationNode["id"], number> = {
  audit: 4,
  rebuild: 12,
  performance: 35,
  predictive: 27,
  agentic: 34,
};

function RouteSvg({
  nodes,
  variant,
  className,
}: {
  nodes: OverviewIllustrationContent["desktop"];
  variant: "desktop" | "mobile";
  className: string;
}) {
  const v = variants[variant];
  const half = v.size / 2;
  const iconOffset = (v.size - v.icon) / 2;
  const iconScale = v.icon / 28;

  return (
    <svg
      viewBox={`0 0 ${v.width} ${v.height}`}
      className={className}
      fill="none"
      aria-hidden
      focusable={false}
    >
      <style>{motion}</style>

      {/* Gestippelde hulplijnen (één per trede, door het midden van het vak). */}
      {nodes.map((node) => node.y + half).map((y) => (
        <line
          key={y}
          x1={0}
          x2={v.width}
          y1={y - 0.5}
          y2={y - 0.5}
          stroke="var(--hc-border)"
          strokeDasharray="4 4"
          strokeDashoffset={2}
        />
      ))}

      {/* Haakse verbindingen: vanuit het midden rechts van een vak naar de onderkant van het volgende. */}
      {nodes.slice(1).map((node, index) => {
        const from = nodes[index];
        const toGold = node.highlight;
        return (
          <path
            key={`link-${node.id}`}
            className="il-overview-link"
            style={{ animationDelay: `${0.25 + index * 0.25}s` }}
            d={`M${from.x + v.size} ${from.y + half}H${node.x + half}V${node.y + v.size}`}
            stroke={toGold ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
        );
      })}

      {/* Halo achter de gouden eindstap (alleen desktop, 39:1114: 96×96, 12px rondom). */}
      {variant === "desktop" &&
        nodes
          .filter((node) => node.highlight)
          .map((node) => (
            <rect
              key={`halo-${node.id}`}
              className="il-overview-halo"
              x={node.x - 12}
              y={node.y - 12}
              width={v.size + 24}
              height={v.size + 24}
              rx={20}
              fill="var(--hc-gold)"
              fillOpacity={0.14}
            />
          ))}

      {nodes.map((node, index) => {
        const color = node.highlight ? "var(--hc-gold)" : "var(--hc-fg)";
        const label = v.label(node);
        // Mobiel heeft de gouden stap een gouden vulling in plaats van een halo (40:764).
        const goldFill = node.highlight && variant === "mobile";
        return (
          <g key={node.id} className="il-overview-node" style={{ animationDelay: `${index * 0.25}s` }}>
            <text
              x={label.x}
              y={label.y + 8 /* midden van de 16px hoge labelregel */}
              textAnchor={label.anchor}
              dominantBaseline="central"
              fontFamily={MONO}
              fontSize={v.fontSize}
              fontWeight={500}
              letterSpacing={0.48}
              fill={node.highlight ? "var(--hc-gold)" : "var(--hc-fg-subtle)"}
            >
              {`${String(index + 1).padStart(2, "0")} ${node.label.toUpperCase()}`}
            </text>
            {goldFill && (
              <rect x={node.x} y={node.y} width={v.size} height={v.size} rx={v.radius} fill="var(--hc-bg)" />
            )}
            <rect
              x={node.x + 0.5}
              y={node.y + 0.5}
              width={v.size - 1}
              height={v.size - 1}
              rx={v.radius - 0.5}
              fill={goldFill ? "var(--hc-gold)" : "var(--hc-bg-100)"}
              fillOpacity={goldFill ? 0.14 : 1}
              stroke={node.highlight ? "var(--hc-gold)" : "var(--hc-border-strong)"}
            />
            <g
              transform={`translate(${node.x + iconOffset} ${node.y + iconOffset}) scale(${iconScale})`}
              stroke={color}
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {icons[node.id].map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function RouteIllustration({ content }: { content: OverviewIllustrationContent }) {
  return (
    <>
      <RouteSvg nodes={content.mobile} variant="mobile" className="absolute inset-0 size-full min-[480px]:hidden" />
      <RouteSvg nodes={content.desktop} variant="desktop" className="absolute inset-0 hidden size-full min-[480px]:block" />
    </>
  );
}
