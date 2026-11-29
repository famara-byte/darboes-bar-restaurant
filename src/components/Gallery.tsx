"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { menuItems } from "@/data/restaurantData";
import { getMenuTranslation } from "@/data/menuTranslations";
import { useSite } from "@/components/LanguageProvider";

export function Gallery() {
  const { t, language, dir } = useSite();
  const translation = getMenuTranslation(language);
  const [activeImage, setActiveImage] = useState<(typeof menuItems)[number] | null>(null);
  const photos = menuItems.slice(0, 8);
  const nameOf = (id: string) => translation.dishes[id].name;

  return (
    <>
      <section id="gallery" dir={dir} lang={language} className="border-y border-white/5 bg-[#100e0c] py-24">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">{t("gallery_eyebrow")}</p>
            <h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">{t("gallery_title")}</h2>
            <p className="mt-4 leading-7 text-sand/60">{t("gallery_intro")}</p>
          </div>
          <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 sm:gap-4">
            {photos.map((item, index) => (
              <button key={item.id} onClick={() => setActiveImage(item)} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal text-start transition duration-300 hover:border-gold/60 focus-visible:border-gold focus-visible:outline-none ${index === 0 || index === 5 ? "row-span-2" : ""}`} aria-label={t("gallery_view", { name: nameOf(item.id) })}>
                <Image src={item.image} alt={nameOf(item.id)} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" unoptimized />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/5" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4"><span><span className="block text-[10px] uppercase tracking-[.15em] text-gold">{translation.categories[item.category]}</span><span className="mt-1 block font-display text-lg text-white">{nameOf(item.id)}</span></span><Expand size={17} className="mb-1 shrink-0 text-white/80" /></span>
              </button>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-sand/40">{t("gallery_note")}</p>
        </div>
      </section>
      {activeImage && <div role="dialog" aria-modal="true" aria-label={t("gallery_preview", { name: nameOf(activeImage.id) })} className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-5" onClick={() => setActiveImage(null)}>
        <button aria-label={t("gallery_close")} className="absolute right-5 top-5 rounded-full border border-white/20 p-3 text-white hover:text-gold"><X size={22} /></button>
        <div className="relative h-[75vh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
          <Image src={activeImage.image} alt={nameOf(activeImage.id)} fill sizes="90vw" className="rounded-2xl object-contain" unoptimized />
          <p dir={dir} className="absolute bottom-3 left-3 rounded-full bg-black/70 px-4 py-2 text-sm text-white">{nameOf(activeImage.id)} · {t("gallery_illustrative")}</p>
        </div>
      </div>}
    </>
  );
}
