import { ArrowDown, ArrowUpRight, Music2, Star } from "lucide-react";

type Props = { onReserve: () => void };
export function Hero({ onReserve }: Props) {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-hero-glow">
      <div className="absolute inset-0 -z-10 opacity-25" style={{ backgroundImage: "linear-gradient(115deg, transparent 20%, rgba(245,158,11,.10) 60%, transparent), radial-gradient(circle at 80% 45%, rgba(217,119,6,.2), transparent 30%)" }} />
      <div className="container-shell grid min-h-[630px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold tracking-wide text-gold"><Star size={14} fill="currentColor" /> #4 in Kololi · 4.5★ guest rating</div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.28em] text-ember">Senegambia Strip · Kololi, The Gambia</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.08] text-sand sm:text-6xl xl:text-7xl">A taste of The Gambia, <span className="italic text-gold">served sizzling.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-sand/65 sm:text-lg">Discover authentic Gambian cuisine, sizzling iron-plate grills and nightly live music at the heart of the Senegambia Strip.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={onReserve} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold text-obsidian transition hover:bg-amber-300"><ArrowUpRight size={17} /> Reserve via WhatsApp</button>
            <a href="#menu" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-semibold text-sand transition hover:border-gold/60 hover:text-gold">Explore Digital Menu <ArrowDown size={16} /></a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-sand/60"><span className="inline-flex items-center gap-2"><Star size={15} className="text-gold" /> 950+ guest reviews</span><span className="inline-flex items-center gap-2"><Music2 size={15} className="text-gold" /> Live music nightly</span><span>Open daily · 8 AM – 2 AM</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute -inset-4 rounded-[2rem] border border-gold/20" />
          <div className="relative flex aspect-[4/4.2] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-[#322316] via-[#1d1712] to-[#100e0c] p-8 sm:p-10">
            <div className="absolute -right-16 top-6 h-64 w-64 rounded-full bg-ember/20 blur-3xl" />
            <div className="relative flex items-center justify-between"><span className="rounded-full border border-gold/30 bg-black/20 px-4 py-2 text-xs uppercase tracking-[.18em] text-gold">The Senegambia experience</span><span className="text-3xl">✦</span></div>
            <div className="relative"><div className="mb-5 h-px w-14 bg-gold" /><p className="font-display text-4xl leading-tight text-sand sm:text-5xl">Good food.<br /><span className="italic text-gold">Good rhythm.</span><br />Good company.</p><p className="mt-5 max-w-xs text-sm leading-6 text-sand/55">From a family table to a night on the dance floor, make it a night to remember.</p></div>
            <div className="relative flex items-end justify-between border-t border-white/10 pt-5"><span className="text-xs uppercase tracking-[.18em] text-sand/50">Darboe&apos;s · Kololi</span><span className="font-display text-2xl text-gold">Since day one</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
