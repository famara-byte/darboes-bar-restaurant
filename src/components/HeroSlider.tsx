"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { menuItems } from "@/data/restaurantData";
import { getMenuTranslation } from "@/data/menuTranslations";
import { useMenuLanguage } from "@/components/LanguageProvider";

const INTERVAL_MS = 3000;

export function HeroSlider() {
  const { language, t } = useMenuLanguage();
  const translation = getMenuTranslation(language);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = menuItems.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      query.removeEventListener("change", onChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Re-armed on every slide change, so manual navigation restarts the 3s countdown.
  useEffect(() => {
    if (paused || reduced || hidden) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced, hidden, count]);

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  function onTouchStart(event: React.TouchEvent) {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
    setPaused(true);
  }
  function onTouchEnd(event: React.TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    setPaused(false);
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
  }

  const active = menuItems[index];
  const activeDish = translation.dishes[active.id];

  return (
    <div
      className="group relative aspect-[4/4.2] w-full touch-pan-y select-none overflow-hidden rounded-[1.6rem] border border-white/15 bg-charcoal shadow-[0_35px_90px_rgba(0,0,0,.55)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("hero_carousel")}
    >
      {menuItems.map((item, i) => (
        <div
          key={item.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 ${reduced ? "duration-300" : "duration-1000"} transition-opacity ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={item.image}
            alt={translation.dishes[item.id].name}
            fill
            priority={i === 0}
            loading="eager"
            sizes="(max-width: 1024px) 90vw, 500px"
            className={`object-cover ${reduced ? "" : "transition-transform duration-[4000ms] ease-out"} ${i === index && !reduced ? "scale-110" : "scale-100"}`}
            draggable={false}
            unoptimized
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/15" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <div className="mb-4 h-px w-14 bg-gold" />
        <div aria-live="polite" lang={language}>
          <p className="text-xs uppercase tracking-[.2em] text-sand/65">{translation.categories[active.category]} · GMD {active.price}</p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h2 className="max-w-sm font-display text-2xl leading-tight text-sand sm:text-3xl">{activeDish.name}</h2>
            <span className="shrink-0 rounded-full border border-gold/40 bg-black/50 px-3 py-1.5 text-sm font-bold text-gold">D{active.price}</span>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <a href="/#menu" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-gold hover:text-amber-300">{t("hero_seeMenu")} <ArrowUpRight size={15} /></a>
          <div className="flex items-center" role="tablist" aria-label={t("hero_chooseDish")}>
            {menuItems.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={t("hero_showDish", { name: translation.dishes[item.id].name })}
                onClick={() => go(i)}
                className="grid h-5 w-3 place-items-center sm:w-4"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-4 bg-gold" : "w-1.5 bg-white/35 hover:bg-white/60"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
