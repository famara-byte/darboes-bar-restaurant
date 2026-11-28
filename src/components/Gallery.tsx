"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { menuItems } from "@/data/restaurantData";

export function Gallery() {
  const [activeImage, setActiveImage] = useState<(typeof menuItems)[number] | null>(null);
  const photos = menuItems.slice(0, 8);

  return (
    <>
      <section id="gallery" className="border-y border-white/5 bg-[#100e0c] py-24">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">A taste of the experience</p>
            <h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">From our table to yours.</h2>
            <p className="mt-4 leading-7 text-sand/60">Explore menu inspiration and the flavours that make an evening at Darboe&apos;s memorable.</p>
          </div>
          <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 sm:gap-4">
            {photos.map((item, index) => (
              <button key={item.id} onClick={() => setActiveImage(item)} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal text-left ${index === 0 || index === 5 ? "row-span-2" : ""}`} aria-label={`View ${item.name} photo`}>
                <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-110" unoptimized />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/5" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4"><span><span className="block text-[10px] uppercase tracking-[.15em] text-gold">{item.category}</span><span className="mt-1 block font-display text-lg text-white">{item.name}</span></span><Expand size={17} className="mb-1 shrink-0 text-white/80" /></span>
              </button>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-sand/40">These are representative menu images, not verified photos from the restaurant. Restaurant and event photos can be added when supplied as downloadable image files or public image URLs.</p>
        </div>
      </section>
      {activeImage && <div role="dialog" aria-modal="true" aria-label={`${activeImage.name} image preview`} className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-5" onClick={() => setActiveImage(null)}>
        <button aria-label="Close image preview" className="absolute right-5 top-5 rounded-full border border-white/20 p-3 text-white hover:text-gold"><X size={22} /></button>
        <div className="relative h-[75vh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
          <Image src={activeImage.image} alt={activeImage.imageAlt} fill sizes="90vw" className="rounded-2xl object-contain" unoptimized />
          <p className="absolute bottom-3 left-3 rounded-full bg-black/70 px-4 py-2 text-sm text-white">{activeImage.name} · illustrative photo</p>
        </div>
      </div>}
    </>
  );
}
