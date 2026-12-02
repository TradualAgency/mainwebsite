import { Link } from "@/i18n/navigation";

/** "v2 / Logo" uit de Figma: drie driehoeken plus woordmerk. `tone` = achtergrond waarop hij staat. */
export function Logo({ tone }: { tone: "dark" | "light" }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Tradual">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={tone === "dark" ? "/images/v3/logo-mark.svg" : "/images/v3/logo-mark-dark.svg"}
        alt=""
        width={22}
        height={22}
        className="size-[22px]"
      />
      <span className="text-[20px] font-semibold tracking-[-0.04em] text-[var(--hc-fg)]">Tradual</span>
    </Link>
  );
}
