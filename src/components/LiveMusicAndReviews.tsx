"use client";

import { ArrowUpRight, ExternalLink, Music2, Star } from "lucide-react";
import { restaurantData } from "@/data/restaurantData";
import { LiveVideo } from "@/components/LiveVideo";
import { useSite } from "@/components/LanguageProvider";

type Props = { onBook: () => void };
const reviewUrl = "https://www.tripadvisor.com/Restaurant_Review-g297575-d2042738-Reviews-Darboe_s_Restaurant-Kololi_Serekunda_Banjul_Division.html";
// Guest quotes are shown verbatim in their original English; only the surrounding labels are translated.
const reviews = [
  { name: "Fitzy2014", text: "Good cold beer, good food and the best hospitality. They had a band playing who were very good.", url: reviewUrl },
  { name: "Anton W.", text: "Delicious food, also regular live music… local dishes really top. The Sizzlers are also delicious.", url: reviewUrl },
  { name: "Louise W.", text: "The live band is really fantastic… we will definitely be back.", url: reviewUrl },
];

export function LiveMusicAndReviews({ onBook }: Props) {
  const { t, dir, language } = useSite();
  const schedule = [
    { days: t("live_s1_days"), title: t("live_s1_title"), detail: t("live_s1_detail") },
    { days: t("live_s2_days"), title: t("live_s2_title"), detail: t("live_s2_detail") },
  ];
  return <>
    <section id="live-music" dir={dir} lang={language} className="py-24"><div className="container-shell grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr]">
      <div><p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">{t("live_eyebrow")}</p><h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">{t("live_title")}</h2><p className="mt-5 leading-7 text-sand/60">{t("live_intro")}</p><div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><button onClick={onBook} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-bold text-obsidian hover:bg-amber-300"><Music2 size={16} /> {t("live_bookVip")} <ArrowUpRight size={15} /></button><a href={restaurantData.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3.5 text-sm font-semibold text-sand hover:border-gold/50 hover:text-gold">{t("live_latest")} <ExternalLink size={14} /></a></div>
        <div className="mt-8 space-y-3">{schedule.map((event) => <article key={event.days} className="flex gap-5 rounded-2xl border border-white/10 bg-charcoal p-5 transition duration-300 hover:border-gold/40 sm:p-6"><div className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><Music2 size={19} /></div><div><p className="text-[10px] font-semibold tracking-[.2em] text-ember">{event.days}</p><h3 className="mt-1 font-display text-xl text-sand">{event.title}</h3><p className="mt-1 text-sm leading-6 text-sand/55">{event.detail}</p></div></article>)}</div></div>
      <div className="px-3 sm:px-6 lg:px-3"><LiveVideo /></div>
    </div></section>
    <section id="reviews" dir={dir} lang={language} className="border-y border-white/5 bg-[#100e0c] py-24"><div className="container-shell"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">{t("reviews_eyebrow")}</p><h2 className="mt-3 font-display text-4xl text-sand">{t("reviews_title")}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-sand/55">{t("reviews_intro")}</p></div><div className="flex flex-wrap gap-3"><a href={restaurantData.googleMapsReviews} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm text-sand hover:border-gold/50 hover:text-gold"><Star size={15} /> {t("reviews_google")} <ExternalLink size={13} /></a><a href={restaurantData.tripadvisor} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-bold text-obsidian hover:bg-amber-300">{t("reviews_trip")} <ArrowUpRight size={14} /></a></div></div>
      <div className="mt-9 grid gap-4 md:grid-cols-3">{reviews.map((review) => <article key={review.name} className="flex flex-col rounded-2xl border border-white/[.08] bg-charcoal p-6"><div className="flex items-center gap-1 text-gold" aria-label={t("reviews_aria")}><Star size={14} fill="currentColor" /><span className="ms-2 text-xs text-sand/50">{t("reviews_guest")}</span></div><p lang="en" dir="ltr" className="mt-4 flex-1 text-sm leading-6 text-sand/70">“{review.text}”</p>{language !== "en" && <p className="mt-2 text-[11px] text-sand/35">{t("reviews_original")}</p>}<div className="mt-5 border-t border-white/10 pt-4"><p className="text-sm font-semibold text-sand">{review.name}</p><a href={review.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-gold hover:underline">{t("reviews_read")} <ExternalLink size={11} /></a></div></article>)}</div>
    </div></section>
  </>;
}
