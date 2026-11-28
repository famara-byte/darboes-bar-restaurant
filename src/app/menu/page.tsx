"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Languages } from "lucide-react";
import { menuItems, menuCategories } from "@/data/restaurantData";
import { getMenuTranslation, menuLanguages, type MenuLanguage } from "@/data/menuTranslations";

export default function DigitalMenuPage() {
  const [language, setLanguage] = useState<MenuLanguage | null>(null);
  const [category, setCategory] = useState<string>("All");
  const languageInfo = menuLanguages.find((entry) => entry.code === language);
  const translation = language ? getMenuTranslation(language) : null;
  const dishes = useMemo(() => category === "All" ? menuItems : menuItems.filter((item) => item.category === category), [category]);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("lang");
    if (menuLanguages.some((entry) => entry.code === code)) setLanguage(code as MenuLanguage);
  }, []);

  function chooseLanguage(value: MenuLanguage) {
    setLanguage(value);
    document.documentElement.lang = value;
    document.documentElement.dir = value === "ar" ? "rtl" : "ltr";
    window.history.replaceState(null, "", `/menu?lang=${value}`);
  }

  if (!language || !translation) {
    return (
      <main className="relative grid min-h-screen place-items-center overflow-hidden bg-obsidian px-5 py-12">
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-ember/10 blur-3xl" />
        <section className="relative w-full max-w-2xl rounded-3xl border border-gold/20 bg-charcoal p-7 text-center shadow-2xl sm:p-12" aria-labelledby="language-title">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold"><Languages size={26} /></span>
          <p className="mt-7 text-xs font-semibold uppercase tracking-[.25em] text-ember">Darboe&apos;s Bar &amp; Restaurant</p>
          <h1 id="language-title" className="mt-3 font-display text-3xl text-sand sm:text-5xl">Choose your language</h1>
          <p className="mt-3 text-sand/60">Select a language to see the full menu, dish descriptions, and categories in that language.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">{menuLanguages.map((option) => <button key={option.code} onClick={() => chooseLanguage(option.code)} lang={option.code} dir={option.dir ?? "ltr"} className="rounded-2xl border border-white/10 bg-obsidian/70 px-4 py-4 text-left transition hover:border-gold/60 hover:bg-gold/10 focus:outline-none focus:ring-2 focus:ring-gold"><span className="block text-lg font-semibold text-sand">{option.native}</span><span className="mt-1 block text-xs text-sand/45">{option.label}</span></button>)}</div>
          <Link href="/" className="mt-8 inline-flex items-center gap-2 text-sm text-sand/50 hover:text-gold"><ArrowLeft size={15} /> Back to website</Link>
        </section>
      </main>
    );
  }

  const textDirection = languageInfo?.dir ?? "ltr";
  return (
    <main lang={language} dir={textDirection} className="min-h-screen bg-obsidian pb-16 text-sand">
      <header className="border-b border-white/10 bg-charcoal/90 px-5 py-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-ember">Darboe&apos;s Bar &amp; Restaurant</p>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl">{translation.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-sand/60">{translation.subtitle}</p>
        <label className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-obsidian px-4 py-2 text-sm"><Languages size={16} className="text-gold" /><span className="sr-only">{translation.changeLanguage}</span><select aria-label={translation.changeLanguage} value={language} onChange={(event) => chooseLanguage(event.target.value as MenuLanguage)} className="bg-transparent text-sand outline-none">{menuLanguages.map((entry) => <option key={entry.code} value={entry.code} className="bg-charcoal">{entry.native} — {entry.label}</option>)}</select></label>
      </header>
      <div className="container-shell pt-8">
        <div className="mb-7 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center" aria-label={translation.categoryAll}>{["All", ...menuCategories.filter((item) => item !== "All")].map((item) => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm transition ${category === item ? "border-gold bg-gold text-obsidian" : "border-white/10 bg-charcoal text-sand/70 hover:border-gold/50"}`}>{item === "All" ? translation.categoryAll : translation.categories[item]}</button>)}</div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{dishes.map((item) => {
          const dish = translation.dishes[item.id];
          return <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal">
            <div className="relative h-52 bg-[#211b16]"><Image src={item.image} alt={dish.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" unoptimized /></div>
            <div className="p-5"><p className="text-xs font-semibold uppercase tracking-[.16em] text-ember">{translation.categories[item.category]}</p><div className="mt-2 flex items-start justify-between gap-3"><h2 className="font-display text-xl leading-snug text-sand">{dish.name}</h2><span className="shrink-0 rounded-full bg-gold/10 px-3 py-1.5 text-sm font-bold text-gold">D{item.price}</span></div><p className="mt-3 text-sm leading-6 text-sand/60">{dish.description}</p></div>
          </article>;
        })}</div>
        <p className="mt-8 text-center text-xs text-sand/35">Prices and availability may change. Please confirm your order with our team.</p>
      </div>
    </main>
  );
}
