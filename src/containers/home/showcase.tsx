import type { HomeShowcase } from "@/content";
import { LeakBar } from "./leak-bar";
import { Band, SectionLabel } from "@/components/v3/primitives";
import { ShowcaseVideo } from "./showcase-video";

// Band 02 · Showcase (Figma 15:598): F1-video links, leak-dashboard rechts.
export function Showcase({ showcase }: { showcase: HomeShowcase }) {
  const { video, dashboard, layers } = showcase;

  return (
    <Band tone="dark" innerClassName="grid lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden border-b border-[var(--hc-border)] lg:border-r lg:border-b-0">
        <ShowcaseVideo
          src={video.src}
          poster={video.poster}
          playLabel={video.playLabel}
          pauseLabel={video.pauseLabel}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-b from-transparent to-black/85"
        />
        <div className="pointer-events-none absolute bottom-8 left-8 flex max-w-[400px] flex-col gap-2 pr-20">
          <p className="hc-h3 text-[var(--hc-fg)]">{video.title}</p>
          <p className="hc-body-s text-[var(--hc-fg-muted)]">{video.caption}</p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 p-6 md:p-12">
        <div className="flex flex-col gap-8">
          <SectionLabel>{dashboard.label}</SectionLabel>
          <div className="flex flex-col gap-2">
            <h2 className="hc-stat text-[var(--hc-fg)]">{dashboard.title}</h2>
            <p className="hc-mono text-[var(--hc-fg-subtle)]">{dashboard.caption}</p>
          </div>
          <ul className="flex flex-col gap-4">
            {layers.map((layer) => (
              <li key={layer.index} className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-4">
                  <span className="hc-body-s text-[var(--hc-fg)]">{layer.name}</span>
                  <span className="hc-mono text-[var(--hc-fg-muted)]">{layer.impactLabel}</span>
                </div>
                <LeakBar level={layer.level} label={`${layer.name}: ${layer.impactLabel}`} />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-1 border-t border-[var(--hc-border)] pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="hc-h4 text-[var(--hc-gold)]">{dashboard.footerLead}</p>
          <p className="hc-mono text-[var(--hc-fg-subtle)]">{dashboard.footerNote}</p>
        </div>
      </div>
    </Band>
  );
}
