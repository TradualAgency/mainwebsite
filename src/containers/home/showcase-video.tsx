"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// F1-loop met de pauzeknop uit de Figma. Bij prefers-reduced-motion start hij niet vanzelf.
export function ShowcaseVideo({
  src,
  poster,
  playLabel,
  pauseLabel,
}: {
  src: string;
  poster: string;
  playLabel: string;
  pauseLabel: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    );
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true), () => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute right-8 bottom-8 flex size-10 items-center justify-center rounded-full border border-[var(--hc-border-strong)] bg-[var(--hc-bg)] text-[var(--hc-fg)] transition-colors hover:border-[var(--hc-fg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hc-gold)]"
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
