"use client";

import { Clock3, MapPin, Phone, Users, MessageCircle, Navigation } from "lucide-react";
import { restaurantData } from "@/data/restaurantData";
import { useSite } from "@/components/LanguageProvider";

export function LocationSection() {
  const { t, dir, language } = useSite();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${restaurantData.name}, ${restaurantData.address}`)}`;
  const distance = (value: string) => {
    const match = value.match(/(\d+) min (walk|taxi)/);
    return match ? t(match[2] === "walk" ? "location_walk" : "location_taxi", { n: match[1] }) : value;
  };
  return <section id="location" dir={dir} lang={language} className="py-24"><div className="container-shell"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">{t("location_eyebrow")}</p><h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">{t("location_title")}</h2><p className="mt-4 text-sand/60">{t("location_intro")}</p></div>
    <div className="mt-10 grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
      <div className="rounded-2xl border border-white/10 bg-charcoal p-6 sm:p-8"><div className="space-y-5"><div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-gold" size={19} /><div><p className="font-semibold text-sand">{t("location_address")}</p><p className="mt-1 text-sm leading-6 text-sand/55">{restaurantData.address}</p></div></div><div className="flex gap-4"><Clock3 className="mt-1 shrink-0 text-gold" size={19} /><div><p className="font-semibold text-sand">{t("location_hours")}</p><p className="mt-1 text-sm text-sand/55">{t("location_hoursValue")}</p></div></div><div className="flex flex-wrap gap-3"><a className="inline-flex items-center gap-2 text-sm text-sand/70 hover:text-gold" href={restaurantData.phoneHref}><Phone size={15} /><bdi dir="ltr">{restaurantData.phone}</bdi></a><a className="inline-flex items-center gap-2 text-sm text-sand/70 hover:text-gold" href={restaurantData.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp</a></div></div>
      <div className="mt-7 border-t border-white/10 pt-6"><p className="mb-3 text-xs font-semibold uppercase tracking-[.15em] text-sand/50">{t("location_nearby")}</p><div className="flex flex-wrap gap-2">{restaurantData.resorts.map((resort) => <span key={resort.name} className="rounded-full border border-gold/20 bg-gold/5 px-3 py-2 text-xs text-sand/75">{resort.name} <span className="text-gold">· {distance(resort.distance)}</span></span>)}</div></div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row"><a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-semibold hover:border-gold/50 hover:text-gold"><Navigation size={15} /> {t("location_maps")}</a><a href={`${restaurantData.whatsapp}?text=${encodeURIComponent("Hello, I would like to enquire about a group or tour dinner.")}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-bold text-obsidian hover:bg-amber-300"><Users size={15} /> {t("location_group")}</a></div></div>
      <div className="min-h-[350px] overflow-hidden rounded-2xl border border-white/10 bg-charcoal"><iframe title={t("location_mapTitle")} src="https://www.openstreetmap.org/export/embed.html?bbox=-16.735%2C13.435%2C-16.711%2C13.450&layer=mapnik&marker=13.4426%2C-16.7231" className="h-full min-h-[350px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    </div></div></section>;
}
