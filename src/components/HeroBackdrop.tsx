"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Deterministic pseudo-random values so server and client render the same embers.
const embers = Array.from({ length: 18 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { left: 4 + r(1) * 92, size: 2 + r(2) * 3.5, duration: 7 + r(3) * 7, delay: -r(4) * 12, drift: -50 + r(5) * 120 };
});

const grainSvg = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/**
 * Cinematic backdrop for the hero: a slow Ken Burns sunset (poster first, video lazy-loaded after the page is idle),
 * darkening gradients and vignette, film grain, drifting light and rising embers.
 * Everything animates through transform/opacity only. With prefers-reduced-motion (or Save-Data) only the static poster is shown.
 */
export function HeroBackdrop() {
  const [reduced, setReduced] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = !!connection?.saveData;
    let timer = 0;
    if (!query.matches && !saveData) {
      const start = () => { timer = window.setTimeout(() => setLoadVideo(true), 600); };
      if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    }
    return () => { query.removeEventListener("change", onChange); window.clearTimeout(timer); };
  }, []);

  const showVideo = loadVideo && !reduced;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-obsidian">
      {/* Layer 1: parallax wrapper -> Ken Burns -> poster + video */}
      <div className="absolute -inset-[6%] will-change-transform" style={{ transform: "translate3d(calc(var(--mx, 0) * -14px), calc(var(--my, 0) * -9px), 0)" }}>
        <div className={`absolute inset-0 will-change-transform ${reduced ? "" : "animate-kenburns"}`}>
          <Image src="/media/hero-sunset-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover brightness-[.7] saturate-[1.1]" unoptimized />
          {showVideo && (
            <video
              className={`absolute inset-0 h-full w-full object-cover brightness-[.7] saturate-[1.1] transition-opacity duration-1000 ${videoReady ? "opacity-100" : "opacity-0"}`}
              autoPlay muted loop playsInline preload="auto" poster="/media/hero-sunset-poster.jpg"
              onCanPlay={() => setVideoReady(true)}
            >
              <source src="/media/hero-sunset.mp4" type="video/mp4" />
              <source src="/media/hero-sunset.webm" type="video/webm" />
            </video>
          )}
        </div>
      </div>

      {/* Layer 2: readability. Dark on the text side, warm glow on the card side, fade into the next section */}
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-transparent to-obsidian" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_55%,rgba(217,119,6,.28),transparent_55%)] mix-blend-screen" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,.65) 100%)" }} />

      {/* Layer 3: drifting light */}
      {!reduced && <div className="absolute -left-1/4 top-[8%] h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,.22),transparent_65%)] will-change-transform animate-drift" />}

      {/* Layer 4: embers */}
      {!reduced && (
        <div className="absolute inset-x-0 bottom-0 h-full">
          {embers.map((ember, i) => (
            <span
              key={i}
              className="absolute bottom-[-2%] block rounded-full bg-gradient-to-t from-ember to-amber-200 opacity-0 shadow-[0_0_8px_2px_rgba(245,158,11,.55)] will-change-transform animate-ember"
              style={{ left: `${ember.left}%`, width: ember.size, height: ember.size, ["--ed" as string]: `${ember.duration}s`, ["--edelay" as string]: `${ember.delay}s`, ["--ex" as string]: `${ember.drift}px` }}
            />
          ))}
        </div>
      )}

      {/* Layer 5: film grain */}
      <div className="absolute -inset-[10%] opacity-[.07] mix-blend-overlay will-change-transform motion-safe:animate-grain" style={{ backgroundImage: grainSvg }} />
    </div>
  );
}
