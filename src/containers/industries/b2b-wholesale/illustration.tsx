import type { IndustryIllustrationCopy } from "@/content/industry-pages/types";

// Hero-illustratie van B2B & Wholesale (Figma 46:1070): een accountkop ("Tier B"), een productkaart
// met een doorgestreepte consumentenprijs en een gouden staffelprijs, en daaronder twee acties
// (nabestellen, offerte). Twee bijschriften vertellen het verhaal: de juiste prijs staat er in de eerste
// render, en offertes blijven in de shop. Inline SVG in het 520×420-vak van PageHero; kleuren via de
// --hc-*-variabelen, alle tekst als echte SVG-tekst uit `content`.
//
// Twee varianten, omdat het vak van PageHero altijd 520:420 is (zie ook
// src/containers/industries/overview/matrix-illustration.tsx): vanaf 480px de desktopversie naar Figma
// (520×420), daaronder een compacte versie in 372×300. Op 390px (vak van 342 breed) schaalt die naar
// ±0,92 en op 360px naar ±0,84; alle tekst is daarom 14,5, zodat hij op het scherm op 12px of meer
// uitkomt. De compacte versie vertelt hetzelfde verhaal met dezelfde copy, maar opnieuw opgebouwd: het
// beeldvak is kleiner, de knoppen staan zonder icoon naast elkaar en een te lang bijschrift breekt na
// de komma over twee regels.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de streep door de
// consumentenprijs tekent zich één keer. De staffelprijs zelf staat er meteen, want dat is precies het punt.
// Zonder beweging (of zonder JavaScript) is de eindtoestand compleet.

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Geist Mono heeft een vaste tekenbreedte van 0,6em; daarmee groeit de accountkop mee met langere
// vertalingen in plaats van dat de tekst over de rand loopt.
const MONO_ADVANCE = 0.6;

// Iconen uit Figma (47:5429, 47:5435, 48:1042, 48:1044).
const icons = {
  user: [
    "M12 6C12 7.65685 10.6569 9 9 9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3C10.6569 3 12 4.34315 12 6Z",
    "M3 15.75C3 12.75 6 11.25 9 11.25C12 11.25 15 12.75 15 15.75",
  ],
  warehouse: [
    "M25.6667 9.74167V23.3333C25.6667 23.9522 25.4208 24.5457 24.9832 24.9832C24.5457 25.4208 23.9522 25.6667 23.3333 25.6667H4.66667C4.04783 25.6667 3.45434 25.4208 3.01675 24.9832C2.57917 24.5457 2.33333 23.9522 2.33333 23.3333V9.74167C2.33521 9.27634 2.47618 8.8222 2.73812 8.4376C3.00007 8.053 3.37102 7.7555 3.80333 7.58333L13.1367 3.85C13.691 3.62921 14.309 3.62921 14.8633 3.85L24.1967 7.58333C24.629 7.7555 24.9999 8.053 25.2619 8.4376C25.5238 8.8222 25.6648 9.27634 25.6667 9.74167Z",
    "M7 21H21M7 16.3333H21M7 11.6667H21V25.6667H7V11.6667Z",
  ],
  reorder: [
    "M2.25 9C2.24859 10.5458 2.77778 12.0452 3.74912 13.2477C4.72046 14.4502 6.07509 15.2828 7.58661 15.6065C9.09813 15.9302 10.675 15.7253 12.0535 15.026C13.4321 14.3267 14.5289 13.1755 15.1606 11.7646C15.7923 10.3538 15.9207 8.76893 15.5242 7.27485C15.1277 5.78078 14.2304 4.46805 12.9823 3.55607C11.7342 2.64409 10.2109 2.18812 8.66703 2.26437C7.12312 2.34062 5.65216 2.94448 4.5 3.975L2.25 6M6 6H2.25V2.25",
  ],
  quote: ["M13.5 5.25L10.5 2.25H4.5V15.75H13.5V5.25ZM10.5 2.25V5.25H13.5M6.75 9.75H11.25M6.75 12.75H11.25"],
} as const;

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-b2b-wholesale-strike { stroke-dasharray: 208; animation: il-b2b-wholesale-draw 0.6s ease-out 0.4s both; }
  @keyframes il-b2b-wholesale-draw { from { stroke-dashoffset: 208; } to { stroke-dashoffset: 0; } }
}
`;

function Icon({ paths, x, y, strokeWidth, stroke }: { paths: readonly string[]; x: number; y: number; strokeWidth: number; stroke: string }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  );
}

/** Mono-label (12px, medium, hoofdletters) zoals de sectielabels in Figma. */
function Label({
  x,
  y,
  fill,
  fontSize = 12,
  children,
}: {
  x: number;
  y: number;
  fill: string;
  fontSize?: number;
  children: string;
}) {
  return (
    <text x={x} y={y} dominantBaseline="central" fontFamily={MONO} fontSize={fontSize} fontWeight={500} letterSpacing={0.48} fill={fill}>
      {children.toUpperCase()}
    </text>
  );
}

type Content = IndustryIllustrationCopy["b2b-wholesale"];

// Compacte variant: canvas en tekstmaat.
const COMPACT = { width: 372, height: 300, fontSize: 14.5 } as const;
/** Breedte van een mono-label (hoofdletters, letterSpacing 0,48) in de compacte maat. */
const compactLabelWidth = (text: string) => text.length * (COMPACT.fontSize * MONO_ADVANCE + 0.48);

/**
 * Breekt een bijschrift over twee regels als het niet op de compacte breedte past: bij voorkeur na de
 * eerste komma ("In de eerste render," / "niet nadat een app laadt"), anders bij de spatie die het
 * dichtst bij het midden ligt.
 */
function compactLines(text: string): string[] {
  if (compactLabelWidth(text) <= COMPACT.width) return [text];
  const comma = text.indexOf(", ");
  if (comma > 0) return [text.slice(0, comma + 1), text.slice(comma + 2)];
  const middle = text.length / 2;
  const spaces = [...text.matchAll(/ /g)].map((match) => match.index ?? 0);
  if (spaces.length === 0) return [text];
  const split = spaces.reduce((best, index) => (Math.abs(index - middle) < Math.abs(best - middle) ? index : best));
  return [text.slice(0, split), text.slice(split + 1)];
}

function CompactIllustration({ content, className }: { content: Content; className: string }) {
  const { width, fontSize } = COMPACT;
  const textAdvance = fontSize * MONO_ADVANCE;
  // Accountkop: icoon op 12, tekst op 40, 14 lucht rechts; groeit mee met de vertaling.
  const accountWidth = Math.min(width, Math.ceil(40 + content.account.length * textAdvance + 14));
  const captionLines = compactLines(content.priceCaption);
  const lineHeight = 19;
  const captionTop = 182;
  // Knoppen naast elkaar, zonder icoon (daar is op deze breedte geen ruimte voor), tekst gecentreerd.
  const buttonTop = captionTop + (captionLines.length - 1) * lineHeight + 20;
  const buttonWidth = (width - 8) / 2;
  const actions = [
    { x: 0, label: content.reorder },
    { x: buttonWidth + 8, label: content.quote },
  ];
  const guideBottom = buttonTop + 40 + 11.5;

  return (
    <svg viewBox={`0 0 ${width} ${COMPACT.height}`} className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen: door de accountkop en tussen de knoppen en het laatste bijschrift. */}
      {[19.5, guideBottom].map((y) => (
        <line key={y} x1={0} x2={width} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Accountkop. */}
      <rect x={0.5} y={0.5} width={accountWidth - 1} height={39} rx={9.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
      <Icon paths={icons.user} x={12} y={11} strokeWidth={1.125} stroke="var(--hc-fg)" />
      <text x={40} y={20} dominantBaseline="central" fontFamily={MONO} fontSize={fontSize} fill="var(--hc-fg)">
        {content.account}
      </text>

      {/* Productkaart: kleiner beeldvak, naam, consumentenprijs doorgestreept, staffelprijs in goud. */}
      <rect x={0.5} y={52.5} width={width - 1} height={111} rx={11.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
      <rect x={12} y={64} width={88} height={88} rx={8} fill="var(--hc-border)" fillOpacity={0.5} />
      <Icon paths={icons.warehouse} x={42} y={94} strokeWidth={1.75} stroke="var(--hc-fg-subtle)" />
      <text x={114} y={74} dominantBaseline="central" fontFamily={MONO} fontSize={fontSize} fill="var(--hc-fg)">
        {content.product}
      </text>
      <Label x={114} y={96} fontSize={fontSize} fill="var(--hc-fg-subtle)">
        {content.consumerPrice}
      </Label>
      <rect x={114} y={110} width={200} height={8} rx={4} fill="var(--hc-border-strong)" />
      <line className="il-b2b-wholesale-strike" x1={110} x2={318} y1={114} y2={114} stroke="var(--hc-fg-subtle)" />
      <Label x={114} y={131} fontSize={fontSize} fill="var(--hc-gold)">
        {content.tierPrice}
      </Label>
      <rect x={114} y={145} width={150} height={8} rx={4} fill="var(--hc-gold)" />

      {/* Bijschrift bij de prijs, zo nodig over twee regels. */}
      {captionLines.map((line, index) => (
        <Label key={line} x={0} y={captionTop + index * lineHeight} fontSize={fontSize} fill="var(--hc-gold)">
          {line}
        </Label>
      ))}

      {/* Acties naast elkaar. */}
      {actions.map((action) => (
        <g key={action.x}>
          <rect x={action.x + 0.5} y={buttonTop + 0.5} width={buttonWidth - 1} height={39} rx={9.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
          <text
            x={action.x + buttonWidth / 2}
            y={buttonTop + 20}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={MONO}
            fontSize={fontSize}
            fill="var(--hc-fg)"
          >
            {action.label}
          </text>
        </g>
      ))}

      {/* Bijschrift bij de acties. */}
      <Label x={0} y={guideBottom + 15} fontSize={fontSize} fill="var(--hc-fg-subtle)">
        {content.actionsCaption}
      </Label>
    </svg>
  );
}

export const illustrationReady: boolean = true;

export function B2bWholesaleIllustration({ content }: { content: Content }) {
  return (
    <>
      <CompactIllustration content={content} className="absolute inset-0 size-full min-[480px]:hidden" />
      <DesktopIllustration content={content} className="absolute inset-0 hidden size-full min-[480px]:block" />
    </>
  );
}

/** Desktopversie naar Figma 46:1070, 520×420. */
function DesktopIllustration({ content, className }: { content: Content; className: string }) {
  // Accountkop: 200px breed in Figma, breder als de vertaling dat vraagt (tekst start op 43px, 32px lucht rechts).
  const accountWidth = Math.max(200, Math.ceil(43 + content.account.length * 13 * MONO_ADVANCE + 32));

  const actions = [
    { x: 40, label: content.reorder, icon: icons.reorder },
    { x: 268, label: content.quote, icon: icons.quote },
  ];

  return (
    <svg viewBox="0 0 520 420" className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen (47:5426, 47:5427). */}
      {[51.5, 371.5].map((y) => (
        <line key={y} x1={0} x2={520} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Accountkop (47:5428). */}
      <rect x={40.5} y={28.5} width={accountWidth - 1} height={47} rx={11.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
      <Icon paths={icons.user} x={54} y={42} strokeWidth={1.125} stroke="var(--hc-fg)" />
      <text x={83} y={52} dominantBaseline="central" fontFamily={MONO} fontSize={13} fill="var(--hc-fg)">
        {content.account}
      </text>

      {/* Productkaart (47:5433): beeldvak met icoon, naam, consumentenprijs doorgestreept, staffelprijs in goud. */}
      <rect x={40.5} y={100.5} width={439} height={149} rx={11.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
      {/* Figma vult het beeldvak met mono/bg-200 (#18221e); dat token bestaat niet in v3.css, dus een
          halfdoorzichtige randkleur over bg-100 benadert het in beide thema's. */}
      <rect x={55} y={115} width={118} height={118} rx={8} fill="var(--hc-border)" fillOpacity={0.5} />
      <Icon paths={icons.warehouse} x={100} y={160} strokeWidth={1.75} stroke="var(--hc-fg-subtle)" />
      <text x={191} y={129} dominantBaseline="central" fontFamily={MONO} fontSize={13} fill="var(--hc-fg)">
        {content.product}
      </text>
      <Label x={191} y={161} fill="var(--hc-fg-subtle)">
        {content.consumerPrice}
      </Label>
      <rect x={191} y={173} width={200} height={8} rx={4} fill="var(--hc-border-strong)" />
      <line className="il-b2b-wholesale-strike" x1={187} x2={395} y1={177} y2={177} stroke="var(--hc-fg-subtle)" />
      <Label x={191} y={203} fill="var(--hc-gold)">
        {content.tierPrice}
      </Label>
      <rect x={191} y={215} width={150} height={8} rx={4} fill="var(--hc-gold)" />

      {/* Bijschrift bij de prijs (47:5444). */}
      <Label x={40} y={268} fill="var(--hc-gold)">
        {content.priceCaption}
      </Label>

      {/* Acties (47:5445, 47:5448). */}
      {actions.map((action) => (
        <g key={action.x}>
          <rect x={action.x + 0.5} y={296.5} width={211} height={51} rx={11.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
          <Icon paths={action.icon} x={action.x + 16} y={312} strokeWidth={1.125} stroke="var(--hc-fg)" />
          <text x={action.x + 45} y={322} dominantBaseline="central" fontFamily={MONO} fontSize={13} fill="var(--hc-fg)">
            {action.label}
          </text>
        </g>
      ))}

      {/* Bijschrift bij de acties (47:5451). */}
      <Label x={40} y={396} fill="var(--hc-fg-subtle)">
        {content.actionsCaption}
      </Label>
    </svg>
  );
}
