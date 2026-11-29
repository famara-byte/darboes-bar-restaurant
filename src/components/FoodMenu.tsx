"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { menuItems, menuCategories } from "@/data/restaurantData";
import { getMenuTranslation } from "@/data/menuTranslations";
import { useSite } from "@/components/LanguageProvider";

export function FoodMenu() {
  const { language, t, dir } = useSite();
  const [category, setCategory] = useState<string>("All");
  const translation = getMenuTranslation(language);
  const dishes = useMemo(() => category === "All" ? menuItems : menuItems.filter((item) => item.category === category), [category]);
  const categories = ["All", ...menuCategories.filter((item) => item !== "All")];

  return (
    <section id="menu" lang={language} dir={dir} className="border-y border-white/5 bg-[#100e0c] py-24">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">{t("menu_eyebrow")}</p>
          <h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">{translation.title}</h2>
          <p className="mt-4 leading-7 text-sand/60">{translation.subtitle}</p>
        </div>
        <div className="mb-7 mt-9 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center" aria-label={translation.categoryAll}>
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm transition ${category === item ? "border-gold bg-gold text-obsidian" : "border-white/10 bg-charcoal text-sand/70 hover:border-gold/50"}`}
            >
              {item === "All" ? translation.categoryAll : translation.categories[item]}
            </button>
          ))}
        </div>
        {/* Hover / keyboard focus / tap: the item lifts, glows gold and its photo, name and price light up; the others dim slightly (hover-capable devices only). */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [@media(hover:hover)]:[&:has(article:hover)>article:not(:hover)]:opacity-60">
          {dishes.map((item) => {
            const dish = translation.dishes[item.id];
            return (
              <article
                key={item.id}
                tabIndex={0}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-charcoal outline-none transition duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.025] hover:border-gold hover:shadow-[0_0_0_1px_rgba(245,158,11,.55),0_22px_55px_rgba(245,158,11,.22)] focus-visible:z-10 focus-visible:-translate-y-1.5 focus-visible:scale-[1.025] focus-visible:border-gold focus-visible:shadow-[0_0_0_2px_rgba(245,158,11,.8),0_22px_55px_rgba(245,158,11,.25)] active:scale-[1.01] active:border-gold active:shadow-[0_0_0_1px_rgba(245,158,11,.55),0_14px_36px_rgba(245,158,11,.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:focus-visible:translate-y-0 motion-reduce:focus-visible:scale-100 motion-reduce:active:scale-100"
              >
                <div className="relative h-52 overflow-hidden bg-[#211b16]">
                  <Image src={item.image} alt={dish.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110 group-active:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100 motion-reduce:group-active:scale-100" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-ember transition-colors duration-300 group-hover:text-gold group-focus-visible:text-gold group-active:text-gold">{translation.categories[item.category]}</p>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl leading-snug text-sand transition-colors duration-300 group-hover:text-gold group-focus-visible:text-gold group-active:text-gold">{dish.name}</h3>
                    <span className="shrink-0 rounded-full bg-gold/10 px-3 py-1.5 text-sm font-bold text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-obsidian group-focus-visible:bg-gold group-focus-visible:text-obsidian group-active:bg-gold group-active:text-obsidian">D{item.price}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-sand/60 transition-colors duration-300 group-hover:text-sand/80 group-focus-visible:text-sand/80">{dish.description}</p>
                </div>
                <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-ember via-gold to-amber-200 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-sand/35">{t("menu_note")}</p>
      </div>
    </section>
  );
}
