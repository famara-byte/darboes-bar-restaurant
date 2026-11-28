import Image from "next/image";
import { ArrowDown, ArrowUpRight, Music2, Star } from "lucide-react";
import { menuItems } from "@/data/restaurantData";

type Props = { onReserve: () => void };
export function Hero({ onReserve }: Props) {
  const featuredDish = menuItems[0];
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
        <div className="relative mx-auto w-full max-w-[500px] [perspective:1200px]">
          <div className="absolute -inset-5 rounded-[2rem] border border-gold/20" />
          <div className="absolute -right-2 top-10 h-64 w-64 rounded-full bg-ember/20 blur-3xl" />
          <div className="group relative aspect-[4/4.2] overflow-hidden rounded-[1.6rem] border border-white/15 bg-charcoal shadow-[0_35px_90px_rgba(0,0,0,.55)] transition duration-700 ease-out [transform:rotateY(-9deg)_rotateX(3deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)]">
            <Image src={featuredDish.image} alt={featuredDish.imageAlt} fill priority sizes="(max-width: 1024px) 90vw, 500px" className="object-cover transition duration-700 group-hover:scale-105" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/15" />
            <div className="absolute left-5 top-5 rounded-full border border-gold/40 bg-black/55 px-4 py-2 text-[10px] uppercase tracking-[.18em] text-gold">A Darboe&apos;s favourite</div>
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9"><div className="mb-4 h-px w-14 bg-gold" /><p className="text-xs uppercase tracking-[.2em] text-sand/65">Gambian signature · GMD {featuredDish.price}</p><h2 className="mt-3 max-w-sm font-display text-3xl leading-tight text-sand sm:text-4xl">{featuredDish.name}</h2><p className="mt-3 max-w-sm text-sm leading-6 text-sand/70">A rich, bright taste of the coast, prepared with care and served with good rhythm.</p><a href="#gallery" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-amber-300">Explore our gallery <ArrowUpRight size={15} /></a></div>
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-gold/30 bg-[#171412]/95 px-5 py-3 shadow-xl backdrop-blur"><p className="text-[10px] uppercase tracking-[.18em] text-sand/50">Made with local flavour</p><p className="mt-1 font-display text-lg text-gold">Good food. Good rhythm.</p></div>
        </div>
      </div>
    </section>
  );
}
