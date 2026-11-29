"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Music2, Pause, Play } from "lucide-react";
import { useSite } from "@/components/LanguageProvider";

/**
 * Framed live-band clip. Lazy: the video only mounts when the frame scrolls near the viewport, then autoplays muted on loop.
 * With prefers-reduced-motion the poster is shown and the clip only plays when the visitor presses play.
 * The source clip has no audio track, so there is play/pause (no unmute).
 */
export function LiveVideo() {
  const { t } = useSite();
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [near, setNear] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userStarted, setUserStarted] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true);
      const video = videoRef.current;
      if (video && (!reduced || userStarted)) { if (entry.isIntersecting) video.play().catch(() => undefined); else video.pause(); }
    }, { rootMargin: "300px 0px", threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, userStarted]);

  const mountVideo = near && (!reduced || userStarted);

  function toggle() {
    const video = videoRef.current;
    if (!video) { setUserStarted(true); return; }
    if (video.paused) video.play().catch(() => undefined); else video.pause();
  }

  return (
    <div ref={frameRef} className="relative">
      <div aria-hidden className="absolute -inset-3 rounded-[2rem] border border-gold/20" />
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-ember/10 blur-3xl" />
      <div className="relative aspect-[16/11] overflow-hidden rounded-[1.6rem] border border-white/15 bg-charcoal shadow-[0_30px_80px_rgba(0,0,0,.55)] sm:aspect-[16/10]">
        <Image src="/media/live-band-poster.jpg" alt={t("live_videoAria")} fill sizes="(max-width: 1024px) 92vw, 600px" className="object-cover" unoptimized />
        {mountVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay muted loop playsInline preload="metadata" poster="/media/live-band-poster.jpg" aria-label={t("live_videoAria")}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          >
            <source src="/media/live-band.mp4" type="video/mp4" />
            <source src="/media/live-band.webm" type="video/webm" />
          </video>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/35" />
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.55) 100%)" }} />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/55 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[.18em] text-gold backdrop-blur sm:left-5 sm:top-5">
          <span className="flex h-3 items-end gap-[2px]" aria-hidden>
            {[0, 0.25, 0.5, 0.15].map((delay, i) => <span key={i} className={`block h-3 w-[2px] origin-bottom rounded-full bg-gold ${playing || !reduced ? "motion-safe:animate-eq" : ""}`} style={{ animationDelay: `${delay}s` }} />)}
          </span>
          <Music2 size={12} /> {t("live_videoBadge")}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div className="mb-3 h-px w-12 bg-gold" />
          <h3 className="font-display text-2xl leading-tight text-sand sm:text-3xl">{t("live_videoTitle")}</h3>
          <p className="mt-2 max-w-sm text-xs leading-5 text-sand/65">{t("live_videoCaption")}</p>
        </div>
        <button
          type="button" onClick={toggle}
          aria-label={playing ? t("live_pause") : t("live_play")}
          className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-black/60 text-gold backdrop-blur transition hover:bg-gold hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:bottom-6 sm:right-6"
        >
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </button>
      </div>
    </div>
  );
}
