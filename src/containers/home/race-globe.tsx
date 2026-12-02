"use client";

import { useEffect, useRef } from "react";
import type { HomeGlobeCircuit } from "@/content";

// Hero-idee J uit de Figma ("Hero idea J — Race globe", node 47:720): een halve wereldbol van
// stippen die onderin de hero opkomt, met de F1-circuits als gouden stippen en Zandvoort
// gemarkeerd.
//
// - Zonder muis wiegt de bol heel langzaam heen en weer, zodat Europa in beeld blijft.
// - Alleen de stippen bij de cursor reageren: ze lichten goud op. De bol zelf volgt de muis
//   niet (zo wilde Jordy het ook bij de stippenvloer).
// - Boven een circuit verschijnen de naam en de lengte van de baan.
// - De gloed onderin beweegt een stukje naar de muis toe.
//
// Canvas 2D met een orthografische projectie. Pauzeert buiten beeld en in een verborgen tab.
// Bij prefers-reduced-motion één stilstaand frame, zonder hover.

const GOLD = "197, 169, 111";
const FG = "238, 240, 236";
const DEG = Math.PI / 180;

// Verhoudingen uit de Figma (hero 1184×594): straal 600, middelpunt 680 onder de bovenrand.
const RADIUS = 600 / 594;
const CENTER_Y = 680 / 594;
const TILT = 28 * DEG; // breedtegraad in het midden van de bol
const BASE_LON = -50 * DEG; // lengtegraad in het midden van de bol
const SWAY = 18 * DEG; // hoe ver de bol heen en weer wiegt
const SWAY_PERIOD = 90; // seconden voor één keer heen en terug
const STEP = 2.4; // graden tussen de stippen
const HOVER_RADIUS = 90;
const CIRCUIT_HIT = 16;
const GLOW_FOLLOW_X = 0.12;
const GLOW_FOLLOW_Y = 0.08;
const EASE = 6;

// Stippen gelijkmatig over de bol, als eenheidsvectoren (één keer berekend).
const SPHERE: { x: number; y: number; z: number }[] = [];
for (let lat = -88; lat <= 88; lat += STEP) {
  const n = Math.max(1, Math.round((360 * Math.cos(lat * DEG)) / STEP));
  for (let i = 0; i < n; i++) {
    const lon = (-180 + (i * 360) / n) * DEG;
    SPHERE.push({ x: Math.cos(lat * DEG) * Math.sin(lon), y: Math.sin(lat * DEG), z: Math.cos(lat * DEG) * Math.cos(lon) });
  }
}
export function RaceGlobe({
  circuits,
  glowTop,
  glowHeight,
}: {
  /** Circuits met coördinaten en een al opgemaakt lengte-label (uit getHomeCopy). */
  circuits: HomeGlobeCircuit[];
  glowTop: number;
  glowHeight: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const tipNameRef = useRef<HTMLSpanElement>(null);
  const tipKmRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    const tip = tipRef.current;
    const area = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !glow || !tip || !area || !ctx) return;

    const CIRCUITS = circuits.map((c) => ({
      ...c,
      v: { x: Math.cos(c.lat * DEG) * Math.sin(c.lon * DEG), y: Math.sin(c.lat * DEG), z: Math.cos(c.lat * DEG) * Math.cos(c.lon * DEG) },
    }));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let text = { l: 0, t: 0, r: 0, b: 0 };
    let mouseX = 0;
    let mouseY = 0;
    let lon = BASE_LON;
    let shownCircuit = "";
    const cur = { hover: 0, gx: 0, gy: 0 };
    const target = { hover: 0, gx: 0, gy: 0 };

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = area.clientWidth;
      height = area.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Kop, intro en knoppen: stippen daarachter gedimd.
      const box = area.getBoundingClientRect();
      let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
      for (const el of Array.from(area.children)) {
        if (el.getAttribute("aria-hidden") === "true") continue;
        const rc = el.getBoundingClientRect();
        l = Math.min(l, rc.left - box.left);
        t = Math.min(t, rc.top - box.top);
        r = Math.max(r, rc.right - box.left);
        b = Math.max(b, rc.bottom - box.top);
      }
      text = { l: l - 24, t: t - 16, r: r + 24, b: b + 16 };
    };

    const draw = () => {
      // Op smalle schermen kleiner, zodat de ronding zichtbaar blijft; de bovenkant blijft op
      // dezelfde hoogte als in de Figma.
      const R = Math.min(height * RADIUS, width * 0.9);
      const cx = width / 2;
      const cy = height * (CENTER_Y - RADIUS) + R;
      const cosL = Math.cos(lon), sinL = Math.sin(lon);
      const cosT = Math.cos(TILT), sinT = Math.sin(TILT);
      const project = (v: { x: number; y: number; z: number }) => {
        const x = v.x * cosL - v.z * sinL;
        const z1 = v.z * cosL + v.x * sinL;
        const y = v.y * cosT - z1 * sinT;
        const z = v.y * sinT + z1 * cosT;
        return { sx: cx + R * x, sy: cy - R * y, z };
      };
      const dot = (x: number, y: number, r: number, color: string, alpha: number) => {
        ctx.fillStyle = `rgba(${color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      };
      const inText = (x: number, y: number) => x > text.l && x < text.r && y > text.t && y < text.b;

      ctx.clearRect(0, 0, width, height);

      for (const v of SPHERE) {
        const p = project(v);
        if (p.z < 0.03 || p.sy > height - 1 || p.sy < 1 || p.sx < 1 || p.sx > width - 1) continue;
        let alpha = 0.07 + 0.45 * Math.pow(p.z, 1.3);
        if (inText(p.sx, p.sy)) alpha *= 0.4;
        const d = cur.hover > 0.01 ? Math.hypot(p.sx - mouseX, p.sy - mouseY) : Infinity;
        if (d < HOVER_RADIUS) {
          const f = (1 - d / HOVER_RADIUS) * cur.hover;
          dot(p.sx, p.sy, 1.2 + 0.4 * f, f > 0.15 ? GOLD : FG, Math.min(0.95, alpha + 0.55 * f));
        } else {
          dot(p.sx, p.sy, 1.2, FG, alpha);
        }
      }

      // Circuits, plus het circuit onder de muis.
      let hit: { name: string; country: string; kmLabel: string; sx: number; sy: number } | null = null;
      let hitDist = CIRCUIT_HIT;
      for (const c of CIRCUITS) {
        const p = project(c.v);
        if (p.z < 0.05 || p.sy > height - 3 || p.sx < 3 || p.sx > width - 3) continue;
        const alpha = 0.55 + 0.4 * Math.min(1, p.z * 2);
        dot(p.sx, p.sy, c.home ? 3.5 : 2.6, GOLD, alpha);
        if (c.home) {
          ctx.strokeStyle = `rgba(${GOLD}, 0.75)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 9, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (cur.hover > 0.5) {
          const d = Math.hypot(p.sx - mouseX, p.sy - mouseY);
          if (d < hitDist) {
            hitDist = d;
            hit = { ...c, sx: p.sx, sy: p.sy };
          }
        }
      }

      if (hit) {
        ctx.strokeStyle = `rgba(${GOLD}, 0.9)`;
        ctx.beginPath();
        ctx.arc(hit.sx, hit.sy, 7, 0, Math.PI * 2);
        ctx.stroke();
        const key = hit.name;
        if (shownCircuit !== key) {
          tipNameRef.current!.textContent = `${hit.name} · ${hit.country}`;
          tipKmRef.current!.textContent = hit.kmLabel;
          shownCircuit = key;
        }
        const flip = hit.sx + 22 + tip.offsetWidth > width - 8;
        const tx = flip ? hit.sx - 22 - tip.offsetWidth : hit.sx + 22;
        tip.style.transform = `translate3d(${tx.toFixed(1)}px, ${(hit.sy + 10).toFixed(1)}px, 0)`;
        tip.style.opacity = "1";
      } else if (shownCircuit) {
        tip.style.opacity = "0";
        shownCircuit = "";
      }

      glow.style.transform = `translate3d(${cur.gx.toFixed(1)}px, ${cur.gy.toFixed(1)}px, 0)`;
    };

    const resizeObserver = new ResizeObserver(() => {
      measure();
      draw();
    });
    resizeObserver.observe(area);
    measure();
    draw();

    if (reducedMotion) return () => resizeObserver.disconnect();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = area.getBoundingClientRect();
      mouseX = e.clientX - box.left;
      mouseY = e.clientY - box.top;
      target.hover = 1;
      target.gx = (mouseX - width / 2) * GLOW_FOLLOW_X;
      target.gy = (mouseY - (glowTop + glowHeight / 2)) * GLOW_FOLLOW_Y;
    };
    const onLeave = () => {
      target.hover = 0;
      target.gx = 0;
      target.gy = 0;
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);

    let visible = true;
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    const keys = Object.keys(cur) as (keyof typeof cur)[];

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      elapsed += dt;
      lon = BASE_LON + SWAY * Math.sin((elapsed / SWAY_PERIOD) * Math.PI * 2);
      const k = 1 - Math.exp(-dt * EASE);
      for (const key of keys) cur[key] += (target[key] - cur[key]) * k;
      draw();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(area);
    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [circuits, glowTop, glowHeight]);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="hc-glow pointer-events-none absolute left-1/2 w-[1100px] max-w-none -translate-x-1/2 opacity-70 will-change-transform"
        style={{ top: glowTop, height: glowHeight }}
      />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
      <div
        ref={tipRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 flex flex-col gap-0.5 whitespace-nowrap rounded-md border border-[var(--hc-border-strong)] bg-[var(--hc-bg-100)] px-2 py-1.5 text-left opacity-0 transition-opacity duration-150"
      >
        <span ref={tipNameRef} className="hc-mono text-[11px] font-medium text-[var(--hc-fg)]" />
        <span ref={tipKmRef} className="hc-mono text-[11px] text-[var(--hc-fg-subtle)]" />
      </div>
    </>
  );
}
