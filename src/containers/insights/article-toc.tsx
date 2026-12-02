"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// "On this page" naast een artikel (Figma 111:1466): de koppen van de body als ankerlinks, met de
// sectie die nu in beeld is gemarkeerd (gouden lijn, voorgrondkleur, aria-current). Actief is de
// laatste kop die de bovenrand (header + lucht) al voorbij is; onderaan de pagina de laatste kop.
// De ankers zelf zijn gewone #links: de koppen hebben scroll-margin voor de plakkende header.

export type TocItem = { id: string; text: string };

// Header is 68px hoog vanaf lg; een kop telt als "gelezen" zodra hij hier voorbij is.
const ACTIVE_OFFSET = 120;

export function ArticleToc({ label, items }: { label: string; items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - ACTIVE_OFFSET <= 0) current = item.id;
        else break;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && items.length > 0) current = items[items.length - 1].id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label={label} className="flex flex-col gap-1">
      <p className="hc-mono-label text-[var(--hc-fg-subtle)]">{label}</p>
      <div aria-hidden className="h-3" />
      <ol className="flex flex-col gap-1">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActive(item.id)}
                className={cn(
                  "hc-body-s block py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]",
                  isActive
                    ? "border-l-2 border-[var(--hc-gold)] pl-3 text-[var(--hc-fg)]"
                    : "border-l border-[var(--hc-border)] pl-[13px] text-[var(--hc-fg-muted)] hover:text-[var(--hc-fg)]"
                )}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
