"use client";

import { ArrowDown, ArrowUpRight, Music2, Star } from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { useHeroParallax } from "@/hooks/useHeroParallax";

type Props = { onReserve: () => void };

// translate3d driven by the --mx / --my custom properties; depth = pixels at full deflection.
const shift = (x: number, y: number = x) => ({ transform: `translate3d(calc(var(--mx, 0) * ${x}px), calc(var(--my, 0) * ${y}px), 0)` });

export function Hero({ onReserve }: Props) {
  const heroRef = useHeroParallax<HTMLElement>();
  return (
    <section ref={heroRef} id="home" className="relative isolate overflow-hidden bg-hero-glow">
      <div className="absolute inset-0 -z-10 opacity-25" style={{ backgroundImage: "linear-gradient(115deg, transparent 20%, rgba(245,158,11,.10) 60%, transparent), radial-gradient(circle at 80% 45%, rgba(217,119,6,.2), transparent 30%)" }} />
      {/* Background glow shapes at different depths */}
      <div aria-hidden className="pointer-events-none absolute -z-10 left-[6%] top-[12%] h-72 w-72 rounded-full bg-gold/10 blur-3xl will-change-transform" style={shift(-46, -34)} />
      <div aria-hidden className="pointer-events-none absolute -z-10 right-[4%] bottom-[8%] h-96 w-96 rounded-full bg-ember/20 blur-3xl will-change-transform" style={shift(58, 40)} />
      <div aria-hidden className="pointer-events-none absolute -z-10 right-[34%] top-[6%] hidden h-40 w-40 rounded-full border border-gold/20 will-change-transform lg:block" style={shift(-26, 22)} />

      <div className="container-shell grid min-h-[630px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold tracking-wide text-gold will-change-transform" style={shift(10, 7)}><Star size={14} fill="currentColor" /> #4 in Kololi · 4.5★ guest rating</div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.28em] text-ember will-change-transform" style={shift(8, 5)}>Senegambia Strip · Kololi, The Gambia</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.08] text-sand will-change-transform sm:text-6xl xl:text-7xl" style={shift(16, 10)}>A taste of The Gambia, <span className="italic text-gold">served sizzling.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-sand/65 will-change-transform sm:text-lg" style={shift(9, 6)}>Discover authentic Gambian cuisine, sizzling iron-plate grills and nightly live music at the heart of the Senegambia Strip.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={onReserve} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold text-obsidian transition hover:bg-amber-300"><ArrowUpRight size={17} /> Reserve via WhatsApp</button>
            <a href="/#menu" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-semibold text-sand transition hover:border-gold/60 hover:text-gold">View Digital Menu <ArrowDown size={16} /></a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-sand/60"><span className="inline-flex items-center gap-2"><Star size={15} className="text-gold" /> 950+ guest reviews</span><span className="inline-flex items-center gap-2"><Music2 size={15} className="text-gold" /> Live music nightly</span><span>Open daily · 8 AM – 2 AM</span></div>
        </div>

        {/* 3D slider card: perspective on the wrapper, tilt follows the pointer */}
        <div className="relative mx-auto w-full max-w-[500px] [perspective:1200px]">
          <div
            className="relative will-change-transform [transform-style:preserve-3d]"
            style={{ transform: "rotateY(calc(-6deg + var(--mx, 0) * 12deg)) rotateX(calc(3deg + var(--my, 0) * -9deg))" }}
          >
            <div aria-hidden className="absolute -inset-5 rounded-[2rem] border border-gold/20" style={{ transform: "translateZ(-30px)" }} />
            <div aria-hidden className="absolute -right-2 top-10 h-64 w-64 rounded-full bg-ember/20 blur-3xl" style={{ transform: "translateZ(-60px)" }} />
            <div style={{ transform: "translateZ(0)" }}>
              <HeroSlider />
            </div>
            <div className="absolute -left-2 -top-5 rounded-2xl border border-gold/30 bg-[#171412]/95 px-4 py-2.5 shadow-xl backdrop-blur sm:-left-4 sm:px-5 sm:py-3" style={{ transform: "translateZ(60px)" }}>
              <p className="text-[10px] uppercase tracking-[.18em] text-sand/50">Made with local flavour</p>
              <p className="mt-1 font-display text-lg text-gold">Good food. Good rhythm.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
