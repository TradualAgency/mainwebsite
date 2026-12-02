import type { IndustryIllustrationCopy } from "@/content/industry-pages/types";

// Hero-illustratie van Food & Beverage (Figma 46:1536): een tijdlijn van herhaalbestellingen met drie
// bestelknopen op een gouden lijn. Tussen bestelling 1 en 2 zit een goud beslispunt (pauzeren, overslaan,
// wijzigen) met een gestippelde rode lijn omlaag naar "opzeggen". Inline SVG in het 520×420-vak van
// PageHero; kleuren via de --hc-*-variabelen, alle tekst als echte SVG-tekst uit `content`.
//
// Twee varianten, omdat het vak van PageHero altijd 520:420 is (zelfde aanpak als de matrix op
// /industries): vanaf 480px de desktopversie naar Figma (520×420, labels 12), daaronder een compacte
// versie in 372×300 (zelfde verhouding). Die schaalt op 390px naar ±0,92 en op 360px naar ±0,84; de
// labels zijn daarom 15, zodat ze ook op 360px nog boven de 12px uitkomen (±12,6; op 390 ±13,8).
// Een onderschrift dat te breed is (zoals het Nederlandse) breekt op de spatie het dichtst bij het midden. Drie bestellingen naast elkaar
// met hun labels passen niet in die breedte (zeker niet "BESTELLING 3"), dus de compacte versie zet de
// tijdlijn verticaal: knopen links onder elkaar, labels rechts ernaast, en de opzegtak als gestippelde
// knik naar rechts. De gestippelde hulplijnen van de desktop vallen weg; ze zouden door de labels lopen.
//
// Beweging alleen met CSS en alleen bij prefers-reduced-motion: no-preference: de tijdlijn tekent zich
// van links naar rechts (compact: van boven naar beneden), de bestelknopen verschijnen gestaffeld en het beslispunt ademt zacht. Zonder
// beweging (of zonder JavaScript) is de eindtoestand meteen compleet.
export const illustrationReady: boolean = true;

const MONO = "var(--font-geist-mono), ui-monospace, monospace";

// Iconen uit Figma: boodschappentas (47:5485), pauze (47:5497, 20×20) en kruis (47:5503, 18×18).
const BAG_ICON =
  "M17.5 5V16.6667C17.5 17.1087 17.3244 17.5326 17.0118 17.8452C16.6993 18.1577 16.2754 18.3333 15.8333 18.3333H4.16667C3.72464 18.3333 3.30072 18.1577 2.98816 17.8452C2.67559 17.5326 2.5 17.1087 2.5 16.6667V5L5 1.66667H15L17.5 5ZM2.5 5H17.5M13.3333 8.33333C13.3333 9.21739 12.9821 10.0652 12.357 10.6904C11.7319 11.3155 10.8841 11.6667 10 11.6667C9.11595 11.6667 8.2681 11.3155 7.64298 10.6904C7.01786 10.0652 6.66667 9.21739 6.66667 8.33333";
const PAUSE_ICON =
  "M5.83333 4.16667H7.5C7.96024 4.16667 8.33333 4.53976 8.33333 5V15C8.33333 15.4602 7.96024 15.8333 7.5 15.8333H5.83333C5.3731 15.8333 5 15.4602 5 15V5C5 4.53976 5.3731 4.16667 5.83333 4.16667ZM12.5 4.16667H14.1667C14.6269 4.16667 15 4.53976 15 5V15C15 15.4602 14.6269 15.8333 14.1667 15.8333H12.5C12.0398 15.8333 11.6667 15.4602 11.6667 15V5C11.6667 4.53976 12.0398 4.16667 12.5 4.16667Z";
const CROSS_ICON = "M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5";

// Linkerrand van de drie bestelknopen (48×48) op de tijdlijn (47:5484, 47:5488, 47:5492).
const ORDER_X = [40, 276, 432] as const;
const TIMELINE_Y = 170;

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .il-food-beverage-line { stroke-dasharray: 406; animation: il-food-beverage-draw 1.1s ease-out 0.2s both; }
  .il-food-beverage-vline { stroke-dasharray: 168; animation: il-food-beverage-vdraw 1s ease-out 0.2s both; }
  .il-food-beverage-node { animation: il-food-beverage-in 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .il-food-beverage-branch { animation: il-food-beverage-fade 0.6s ease-out 1.1s both; }
  .il-food-beverage-pulse { transform-box: fill-box; transform-origin: center; animation: il-food-beverage-pulse 3.6s ease-in-out 1.6s infinite both; }
  @keyframes il-food-beverage-draw { from { stroke-dashoffset: 406; } to { stroke-dashoffset: 0; } }
  @keyframes il-food-beverage-vdraw { from { stroke-dashoffset: 168; } to { stroke-dashoffset: 0; } }
  @keyframes il-food-beverage-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes il-food-beverage-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes il-food-beverage-pulse { 0%, 100% { opacity: 0; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.12); } }
}
`;

type Content = IndustryIllustrationCopy["food-beverage"];

function monoLabel(fontSize: number) {
  return { fontFamily: MONO, fontSize, fontWeight: 500, letterSpacing: 0.48, dominantBaseline: "central" } as const;
}

// Desktop (vanaf 480px): maten uit Figma 46:1536.
function DesktopSvg({ content, className }: { content: Content; className: string }) {
  const label = monoLabel(12);

  return (
    <svg viewBox="0 0 520 420" className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Gestippelde hulplijnen op de tijdlijn en de opzeglijn (47:5480, 47:5481). */}
      {[TIMELINE_Y - 0.5, 319.5].map((y) => (
        <line key={y} x1={0} x2={520} y1={y} y2={y} stroke="var(--hc-border)" strokeDasharray="4 4" strokeDashoffset={2} />
      ))}

      {/* Label linksboven (47:5482). */}
      <text x={40} y={60} {...label} fill="var(--hc-fg-subtle)">
        {content.label.toUpperCase()}
      </text>

      {/* Gouden tijdlijn tussen de bestelknopen (47:5483). */}
      <path className="il-food-beverage-line" d={`M64 ${TIMELINE_Y}H470`} stroke="var(--hc-gold)" strokeWidth={1.5} />

      {/* Drie bestelknopen met label eronder. */}
      {ORDER_X.map((x, index) => (
        <g key={x} className="il-food-beverage-node" style={{ animationDelay: `${0.2 + index * 0.35}s` }}>
          <rect x={x + 0.5} y={146.5} width={47} height={47} rx={11.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
          <path
            d={BAG_ICON}
            transform={`translate(${x + 14} 160)`}
            stroke="var(--hc-fg)"
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x={x + 24} y={212} textAnchor="middle" {...label} fill="var(--hc-fg-subtle)">
            {content.orders[index].toUpperCase()}
          </text>
        </g>
      ))}

      {/* Afslag naar opzeggen: gestippelde rode lijn (47:5501), vak (47:5502) en label (47:5505). */}
      <g className="il-food-beverage-branch">
        <path d="M180 192V320" stroke="var(--hc-ember)" strokeWidth={1.5} strokeDasharray="5 4" strokeDashoffset={2.5} />
        <rect x={158.5} y={320.5} width={43} height={43} rx={7.5} fill="var(--hc-bg)" stroke="var(--hc-ember)" strokeDasharray="4 3" />
        <path
          d={CROSS_ICON}
          transform="translate(171 333)"
          stroke="var(--hc-ember)"
          strokeWidth={1.125}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={214} y={342} {...label} fill="var(--hc-ember)">
          {content.cancel.toUpperCase()}
        </text>
      </g>

      {/* Beslispunt (47:5496) met gouden label erboven (47:5500). De dekkende ondergrond houdt de
          tijdlijn uit het halfdoorzichtige goud. */}
      <g className="il-food-beverage-node" style={{ animationDelay: "0.55s" }}>
        <rect
          className="il-food-beverage-pulse"
          x={154.5}
          y={144.5}
          width={51}
          height={51}
          rx={10.5}
          stroke="var(--hc-gold)"
          strokeOpacity={0.6}
          opacity={0}
        />
        <rect x={158.5} y={148.5} width={43} height={43} rx={7.5} fill="var(--hc-bg)" />
        <rect
          x={158.5}
          y={148.5}
          width={43}
          height={43}
          rx={7.5}
          fill="var(--hc-gold)"
          fillOpacity={0.14}
          stroke="var(--hc-gold)"
        />
        <path
          d={PAUSE_ICON}
          transform="translate(170 160)"
          stroke="var(--hc-gold)"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={180} y={126} textAnchor="middle" {...label} fill="var(--hc-gold)">
          {content.options.toUpperCase()}
        </text>
      </g>

      {/* Onderschrift (47:5506). */}
      <text x={40} y={400} {...label} fill="var(--hc-fg-subtle)">
        {content.caption.toUpperCase()}
      </text>
    </svg>
  );
}

// Compact (onder 480px), 372×300: verticale tijdlijn op x=40. Knopen van 40 (bestellingen) en 36
// (beslispunt, opzeggen), iconen op 18. Het gouden optielabel staat naast het beslispunt; de rode tak
// loopt daaronder naar rechts en knikt omlaag naar het opzegvak in de rij van bestelling 2, rechts van
// diens label.
const COMPACT = {
  fontSize: 15,
  /** Gemiddelde tekenbreedte van Geist Mono (0,6em) plus letterspatiëring, om het onderschrift te breken. */
  charWidth: 15 * 0.6 + 0.48,
  orderY: [54, 168, 222],
  decisionY: 112,
  cancel: { cx: 254, cy: 168 },
  labelX: 68,
  margin: 20,
} as const;

/** Breekt een te breed onderschrift in twee regels, op de spatie het dichtst bij het midden. */
function captionLines(caption: string): string[] {
  if (caption.length * COMPACT.charWidth <= 372 - 2 * COMPACT.margin) return [caption];
  const middle = caption.length / 2;
  let best = -1;
  for (let i = 0; i < caption.length; i++) {
    if (caption[i] === " " && (best < 0 || Math.abs(i - middle) < Math.abs(best - middle))) best = i;
  }
  return best < 0 ? [caption] : [caption.slice(0, best), caption.slice(best + 1)];
}

function CompactSvg({ content, className }: { content: Content; className: string }) {
  const label = monoLabel(COMPACT.fontSize);
  const iconScale = 0.9;
  const { orderY, decisionY, cancel, labelX, margin } = COMPACT;
  const caption = captionLines(content.caption.toUpperCase());
  const captionY = caption.length > 1 ? [266, 286] : [284];

  return (
    <svg viewBox="0 0 372 300" className={className} fill="none" aria-hidden focusable={false}>
      <style>{motion}</style>

      {/* Label linksboven. */}
      <text x={margin} y={12} {...label} fill="var(--hc-fg-subtle)">
        {content.label.toUpperCase()}
      </text>

      {/* Gouden tijdlijn, verticaal door de knopen. */}
      <path className="il-food-beverage-vline" d={`M40 ${orderY[0]}V${orderY[2]}`} stroke="var(--hc-gold)" strokeWidth={1.5} />

      {/* Opzegtak: gestippelde knik vanaf het beslispunt, vak en label. */}
      <g className="il-food-beverage-branch">
        <path
          d={`M58 ${decisionY + 12}H${cancel.cx}V${cancel.cy - 18}`}
          stroke="var(--hc-ember)"
          strokeWidth={1.5}
          strokeDasharray="5 4"
          strokeLinejoin="round"
        />
        <rect
          x={cancel.cx - 17.5}
          y={cancel.cy - 17.5}
          width={35}
          height={35}
          rx={7.5}
          fill="var(--hc-bg)"
          stroke="var(--hc-ember)"
          strokeDasharray="4 3"
        />
        <path
          d={CROSS_ICON}
          transform={`translate(${cancel.cx - 9} ${cancel.cy - 9})`}
          stroke="var(--hc-ember)"
          strokeWidth={1.125}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={cancel.cx + 26} y={cancel.cy} {...label} fill="var(--hc-ember)">
          {content.cancel.toUpperCase()}
        </text>
      </g>

      {/* Drie bestelknopen met label rechts ernaast. */}
      {orderY.map((cy, index) => (
        <g key={cy} className="il-food-beverage-node" style={{ animationDelay: `${0.2 + index * 0.3}s` }}>
          <rect x={20.5} y={cy - 19.5} width={39} height={39} rx={9.5} fill="var(--hc-bg-100)" stroke="var(--hc-border-strong)" />
          <path
            d={BAG_ICON}
            transform={`translate(31 ${cy - 9}) scale(${iconScale})`}
            stroke="var(--hc-fg)"
            strokeWidth={1.25 / iconScale}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x={labelX} y={cy} {...label} fill="var(--hc-fg-subtle)">
            {content.orders[index].toUpperCase()}
          </text>
        </g>
      ))}

      {/* Beslispunt met gouden optielabel ernaast; dekkende ondergrond onder het halfdoorzichtige goud. */}
      <g className="il-food-beverage-node" style={{ animationDelay: "0.5s" }}>
        <rect
          className="il-food-beverage-pulse"
          x={18.5}
          y={decisionY - 21.5}
          width={43}
          height={43}
          rx={9.5}
          stroke="var(--hc-gold)"
          strokeOpacity={0.6}
          opacity={0}
        />
        <rect x={22.5} y={decisionY - 17.5} width={35} height={35} rx={7.5} fill="var(--hc-bg)" />
        <rect
          x={22.5}
          y={decisionY - 17.5}
          width={35}
          height={35}
          rx={7.5}
          fill="var(--hc-gold)"
          fillOpacity={0.14}
          stroke="var(--hc-gold)"
        />
        <path
          d={PAUSE_ICON}
          transform={`translate(31 ${decisionY - 9}) scale(${iconScale})`}
          stroke="var(--hc-gold)"
          strokeWidth={1.25 / iconScale}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={labelX} y={decisionY - 8} {...label} fill="var(--hc-gold)">
          {content.options.toUpperCase()}
        </text>
      </g>

      {/* Onderschrift, zo nodig over twee regels. */}
      {caption.map((line, index) => (
        <text key={line} x={margin} y={captionY[index]} {...label} fill="var(--hc-fg-subtle)">
          {line}
        </text>
      ))}
    </svg>
  );
}

// Beide varianten staan in de DOM; literal Tailwind-klassen wisselen ze op 480px.
export function FoodBeverageIllustration({ content }: { content: Content }) {
  return (
    <>
      <CompactSvg content={content} className="absolute inset-0 size-full min-[480px]:hidden" />
      <DesktopSvg content={content} className="absolute inset-0 hidden size-full min-[480px]:block" />
    </>
  );
}
