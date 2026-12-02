// Iconen van de v3-boekingswidget (Figma 108:1153 en 110:1672), met dezelfde paden als de
// Figma-assets maar stroke="currentColor": de kleur komt van de ouder (goud in het zijpaneel,
// --hc-fg of --hc-fg-subtle op de maandknoppen). Altijd decoratief.

type IconProps = { className?: string };

const common = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

/** Klok, 16×16 (zijpaneel, rij "30 minutes"). */
export function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} className={className} {...common}>
      <path d="M14.6667 8C14.6667 11.6819 11.6819 14.6667 8 14.6667C4.3181 14.6667 1.33333 11.6819 1.33333 8C1.33333 4.3181 4.3181 1.33333 8 1.33333C11.6819 1.33333 14.6667 4.3181 14.6667 8Z" />
      <path d="M8 4V8L10.6667 9.33333" />
    </svg>
  );
}

/** Videocamera, 16×16 (zijpaneel, rij "Google Meet"). */
export function VideoIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} className={className} {...common}>
      <path d="M10.6667 8.66667L14.1333 11C14.1829 11.0371 14.2417 11.0598 14.3034 11.0653C14.3651 11.0709 14.427 11.0592 14.4824 11.0315C14.5378 11.0038 14.5843 10.9612 14.6169 10.9086C14.6494 10.8559 14.6667 10.7952 14.6667 10.7333V5.26667C14.6667 5.20476 14.6494 5.14408 14.6169 5.09142C14.5843 5.03876 14.5378 4.99621 14.4824 4.96852C14.427 4.94084 14.3651 4.92912 14.3034 4.93468C14.2417 4.94024 14.1829 4.96286 14.1333 5L10.6667 7.33333" />
      <path d="M2.66667 4H9.33333C10.0697 4 10.6667 4.59695 10.6667 5.33333V10.6667C10.6667 11.403 10.0697 12 9.33333 12H2.66667C1.93029 12 1.33333 11.403 1.33333 10.6667V5.33333C1.33333 4.59695 1.93029 4 2.66667 4Z" />
    </svg>
  );
}

/** Wereldbol, 16×16 (zijpaneel, rij met de tijdzone). */
export function GlobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} className={className} {...common}>
      <path d="M14.6667 8C14.6667 11.6819 11.6819 14.6667 8 14.6667C4.3181 14.6667 1.33333 11.6819 1.33333 8C1.33333 4.3181 4.3181 1.33333 8 1.33333C11.6819 1.33333 14.6667 4.3181 14.6667 8Z" />
      <path d="M1.33333 8H14.6667M8 1.33333C9.63985 3.16674 10.5464 5.54023 10.5464 8C10.5464 10.4598 9.63985 12.8333 8 14.6667C6.36015 12.8333 5.45356 10.4598 5.45356 8C5.45356 5.54023 6.36015 3.16674 8 1.33333Z" />
    </svg>
  );
}

/** Chevron naar links, 16×16 (vorige maand). */
export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} className={className} {...common}>
      <path d="M10 12L6 8L10 4" />
    </svg>
  );
}

/** Chevron naar rechts, 16×16 (volgende maand). */
export function ChevronRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} className={className} {...common}>
      <path d="M6 12L10 8L6 4" />
    </svg>
  );
}

/** Vinkje, 32×32 (bevestiging "Booked", 110:1776). */
export function BookedCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" width={32} height={32} strokeWidth={2.13334} className={className} {...common}>
      <path d="M26.6666 8L12 22.6666L5.33334 16" />
    </svg>
  );
}
