"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Stille loop voor de showcase op de casepagina (Figma 75:1370). Geen pin of scroll-effect: hij
// speelt alleen zolang hij in beeld is. Iedereen krijgt een pauze/afspeelknop rechtsonder (WCAG
// 2.2.2), met dezelfde knop en iconen als src/containers/home/showcase-video.tsx. Wie pauzeert,
// houdt de video stil, ook als hij uit beeld en weer terug scrolt. Bij prefers-reduced-motion
// start hij nooit vanzelf; dan staat de poster er en start de knop hem.
// De omringende container moet `relative` zijn (case-showcase.tsx).
export function CaseShowcaseVideo({
  src,
  poster,
  label,
  playLabel,
  pauseLabel,
}: {
  src: string;
  poster?: string;
  label: string;
  playLabel: string;
  pauseLabel: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() faalt stil als de browser autoplay blokkeert; dan blijft de poster staan.
        if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reducedMotion]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        // De knop volgt wat de video echt doet, ook als de observer hem pauzeert.
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full border border-[var(--hc-border-strong)] bg-[var(--hc-bg)] text-[var(--hc-fg)] transition-colors hover:border-[var(--hc-fg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)] md:right-8 md:bottom-8"
      >
        {playing ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/images/v3/pause.svg" alt="" width={18} height={18} className="size-[18px]" />
        ) : (
          <Play aria-hidden className="size-4 translate-x-px" strokeWidth={1.5} />
        )}
      </button>
    </>
  );
}
