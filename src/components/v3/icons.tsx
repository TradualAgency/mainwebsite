// Inline-iconen voor het v3-ontwerp. Zelfde vormen als de SVG's in public/images/v3, maar met
// stroke="currentColor": de kleur komt uit de tekstkleur van de ouder, dus elk icoon werkt op
// donker en licht zonder losse bestanden per kleur. Altijd decoratief (aria-hidden); geef de
// grootte mee via className (bijv. "size-4").

type IconProps = { className?: string };

const common = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

/** Pijl naar rechts, 16×16 (Figma "icon/arrow", public/images/v3/arrow.svg). */
export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} strokeWidth={1.06667} className={className} {...common}>
      <path d="M3.33333 8H12.6667M8.66667 12L12.6667 8L8.66667 4" />
    </svg>
  );
}

/** Kleine pijl naar rechts, 14×14 (public/images/v3/arrow-small.svg). */
export function ArrowSmallIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" width={14} height={14} strokeWidth={0.933333} className={className} {...common}>
      <path d="M2.91667 7H11.0833M7.58333 10.5L11.0833 7L7.58333 3.5" />
    </svg>
  );
}

/** Vinkje, 16×16 (public/images/v3/check.svg). */
export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} strokeWidth={1.06667} className={className} {...common}>
      <path d="M13.3333 4L6 11.3333L2.66667 8" />
    </svg>
  );
}

/** Vinkje voor lijsten, 18×18 (Figma 41:1007 en 41:1037): smaller dan CheckIcon, dikkere lijn. */
export function ListCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" width={18} height={18} strokeWidth={1.3125} className={className} {...common}>
      <path d="M3.75 9L7.5 12.75L15 5.25" />
    </svg>
  );
}

/** Streepje, 16×16 (public/images/v3/dash.svg). */
export function DashIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} strokeWidth={1.06667} className={className} {...common}>
      <path d="M3.33333 8H12.6667" />
    </svg>
  );
}

/** Kruisje, 18×18 ("Not for you if" in Figma 41:1056). */
export function CrossIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" width={18} height={18} strokeWidth={1.3125} className={className} {...common}>
      <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" />
    </svg>
  );
}

/**
 * Plus die een min wordt, 20×20 (de "+"/"–"-toggle van de FAQ, Figma 41:1111). De verticale
 * streep krijgt `verticalClassName`, zodat de ouder hem kan wegschalen, bijv. in een <details
 * className="group">: verticalClassName="group-open:scale-y-0".
 */
export function PlusMinusIcon({ className, verticalClassName }: IconProps & { verticalClassName?: string }) {
  return (
    <svg viewBox="0 0 20 20" width={20} height={20} strokeWidth={2} className={className} {...common}>
      {/* 12px breed en 2px dik (inclusief ronde kapjes), zoals het "+"/"–"-teken in de FAQ van Figma. */}
      <path d="M5 10H15" />
      <path d="M10 5V15" className={verticalClassName} style={{ transformOrigin: "10px 10px" }} />
    </svg>
  );
}
