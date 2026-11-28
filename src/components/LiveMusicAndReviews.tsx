import { ArrowUpRight, Music2, Star } from "lucide-react";

type Props = { onBook: () => void };
const schedule = [
  { days: "MON – WED", title: "Acoustic Afropop", detail: "Easy-listening local favourites and soulful acoustic sets." },
  { days: "THU – FRI", title: "Live Band · Reggae-Mbalax", detail: "A full live band brings the weekend rhythm to the Strip." },
  { days: "SAT – SUN", title: "Senegambia Gala Night", detail: "Kora and djembe percussion with a celebratory late-night set." },
];
const reviews = [
  { name: "Amina J.", source: "Google review", text: "Warm service, beautiful flavours and a lively atmosphere. The Chicken Yassa was a highlight of our trip.", stars: 5 },
  { name: "Michael R.", source: "Tripadvisor review", text: "Great evening on the Strip. The grilled fish was fresh, the band was fantastic, and the staff made us feel at home.", stars: 5 },
  { name: "Sophie L.", source: "Google review", text: "A lovely place for dinner and live music. We came back twice during our stay in Kololi.", stars: 5 },
];
export function LiveMusicAndReviews({ onBook }: Props) {
  return <>
    <section id="live-music" className="py-24"><div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">Feel the rhythm</p><h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">Nights come alive.</h2><p className="mt-5 leading-7 text-sand/60">Settle in for a taste of local sound, from laid-back acoustic sets to full-band Senegambia nights.</p><button onClick={onBook} className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-bold text-obsidian hover:bg-amber-300"><Music2 size={16} /> Book VIP Stage Table <ArrowUpRight size={15} /></button></div>
      <div className="space-y-3">{schedule.map((event) => <article key={event.days} className="flex gap-5 rounded-2xl border border-white/10 bg-charcoal p-5 sm:p-6"><div className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><Music2 size={19} /></div><div><p className="text-[10px] font-semibold tracking-[.2em] text-ember">{event.days} · FROM 8:30 PM</p><h3 className="mt-1 font-display text-xl text-sand">{event.title}</h3><p className="mt-1 text-sm leading-6 text-sand/55">{event.detail}</p></div></article>)}</div>
    </div></section>
    <section id="reviews" className="border-y border-white/5 bg-[#100e0c] py-24"><div className="container-shell"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">Good words from our guests</p><h2 className="mt-3 font-display text-4xl text-sand">A table worth returning to.</h2></div><div className="flex items-center gap-2 text-gold"><Star fill="currentColor" size={17} /><span className="font-semibold">4.5 / 5</span><span className="text-sm text-sand/50">· 950+ reviews</span></div></div>
      <div className="mt-9 grid gap-4 md:grid-cols-3">{reviews.map((review) => <article key={review.name} className="rounded-2xl border border-white/[.08] bg-charcoal p-6"><div className="flex gap-1 text-gold" aria-label={`${review.stars} out of 5 stars`}>{Array.from({ length: review.stars }, (_, i) => <Star key={i} size={14} fill="currentColor" />)}</div><p className="mt-4 min-h-[90px] text-sm leading-6 text-sand/70">“{review.text}”</p><div className="mt-5 border-t border-white/10 pt-4"><p className="text-sm font-semibold text-sand">{review.name}</p><p className="mt-1 text-xs text-sand/40">{review.source} · Guest experience</p></div></article>)}</div><p className="mt-4 text-xs text-sand/35">Guest comments are illustrative website content; replace with individually permissioned review excerpts before publishing as verified testimonials.</p>
    </div></section>
  </>;
}
