"use client";

import { useEffect, useRef } from "react";

/**
 * Drives --mx / --my (range -1..1) on the referenced element.
 * - Mouse: eased toward the pointer position inside the element (rAF + lerp).
 * - Touch / coarse pointers: device orientation when available, otherwise a gentle idle float.
 * - prefers-reduced-motion: stays at rest.
 * Only CSS custom properties change; consumers apply them through transform, so no layout work.
 */
export function useHeroParallax<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
    if (reduced) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let usingOrientation = false;
    let lastPointerAt = 0;
    let visible = true;
    const start = performance.now();

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      lastPointerAt = performance.now();
    };
    const onLeave = () => { tx = 0; ty = 0; };
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma == null || event.beta == null) return;
      usingOrientation = true;
      tx = Math.max(-1, Math.min(1, event.gamma / 25));
      ty = Math.max(-1, Math.min(1, (event.beta - 45) / 25));
    };

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0 });
    observer.observe(el);

    const tick = (now: number) => {
      if (visible) {
        if (coarse && !usingOrientation) {
          const t = (now - start) / 1000;
          tx = Math.sin(t * 0.7) * 0.45;
          ty = Math.cos(t * 0.55) * 0.35;
        } else if (!coarse && lastPointerAt === 0) {
          // Desktop before the first mouse move: a very slow idle drift so the hero feels alive.
          const t = (now - start) / 1000;
          tx = Math.sin(t * 0.5) * 0.18;
          ty = Math.cos(t * 0.4) * 0.12;
        }
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        el.style.setProperty("--mx", cx.toFixed(4));
        el.style.setProperty("--my", cy.toFixed(4));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    if (!coarse) {
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("deviceorientation", onOrientation);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  return ref;
}
