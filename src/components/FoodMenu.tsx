"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { menuItems, menuCategories } from "@/data/restaurantData";
import { getMenuTranslation, menuLanguages } from "@/data/menuTranslations";
import { useMenuLanguage } from "@/components/LanguageProvider";

export function FoodMenu() {
  const { language } = useMenuLanguage();
  const [category, setCategory] = useState<string>("All");
  const translation = getMenuTranslation(language);
  const languageInfo = menuLanguages.find((entry) => entry.code === language);
  const textDirection = languageInfo?.dir ?? "ltr";
  const dishes = useMemo(() => category === "All" ? menuItems : menuItems.filter((item) => item.category === category), [category]);
  const categories = ["All", ...menuCategories.filter((item) => item !== "All")];

  return (
    <section id="menu" lang={language} dir={textDirection} className="border-y border-white/5 bg-[#100e0c] py-24">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">The menu</p>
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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((item) => {
            const dish = translation.dishes[item.id];
            return (
              <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal">
                <div className="relative h-52 bg-[#211b16]">
                  <Image src={item.image} alt={dish.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" unoptimized />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-ember">{translation.categories[item.category]}</p>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl leading-snug text-sand">{dish.name}</h3>
                    <span className="shrink-0 rounded-full bg-gold/10 px-3 py-1.5 text-sm font-bold text-gold">D{item.price}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-sand/60">{dish.description}</p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-sand/35">Prices and availability may change. Please confirm your order with our team.</p>
      </div>
    </section>
  );
}
