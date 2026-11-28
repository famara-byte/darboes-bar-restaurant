"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Utensils, Languages } from "lucide-react";
import { menuCategories, menuItems, type MenuItem } from "@/data/restaurantData";
import { getDishName, getMenuCopy, menuLanguages, type MenuLanguage } from "@/data/menuTranslations";

type Props = { selectedItems: Record<string, number>; onQuantityChange: (item: MenuItem, change: number) => void };
export function MenuSection({ selectedItems, onQuantityChange }: Props) {
  const [active, setActive] = useState<(typeof menuCategories)[number] | "All">("All");
  const [language, setLanguage] = useState<MenuLanguage>("en");
  const copy = getMenuCopy(language);
  const visibleItems = useMemo(() => active === "All" ? menuItems : menuItems.filter((item) => item.category === active), [active]);
  const selectedLanguage = menuLanguages.find((option) => option.code === language);
  return (
    <section id="menu" lang={language} dir={selectedLanguage?.dir ?? "ltr"} className="border-y border-white/5 bg-[#100e0c] py-24">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-semibold uppercase tracking-[.25em] text-ember">{copy.booking}</p><h2 className="mt-4 font-display text-4xl text-sand sm:text-5xl">{copy.heading}</h2><p className="mt-4 leading-7 text-sand/60">{copy.intro}</p>
          <label className="mx-auto mt-6 inline-flex items-center gap-3 rounded-full border border-gold/35 bg-charcoal px-4 py-3 text-sm text-sand"><Languages size={17} className="text-gold" /><span className="sr-only">Select menu language</span><select aria-label="Select menu language" value={language} onChange={(event) => setLanguage(event.target.value as MenuLanguage)} className="bg-transparent outline-none"><option value="en">English</option><option value="fr">Français — French</option><option value="ar">العربية — Arabic</option><option value="es">Español — Spanish</option><option value="pt">Português — Portuguese</option><option value="de">Deutsch — German</option><option value="it">Italiano — Italian</option><option value="nl">Nederlands — Dutch</option><option value="zh">中文 — Chinese</option><option value="ru">Русский — Russian</option></select></label>
        </div>
        <div className="mt-9 flex gap-2 overflow-x-auto pb-3 md:flex-wrap md:justify-center" role="tablist" aria-label="Menu categories">{menuCategories.map((category) => <button key={category} role="tab" aria-selected={active === category} onClick={() => setActive(category)} className={`shrink-0 rounded-full border px-4 py-2.5 text-xs transition ${active === category ? "border-gold bg-gold text-obsidian" : "border-white/10 text-sand/65 hover:border-gold/50 hover:text-gold"}`}>{category === "All" ? copy.all : copy.categories[category]}</button>)}</div>
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visibleItems.map((item) => {
          const quantity = selectedItems[item.id] ?? 0;
          return <article key={item.id} className="flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-white/[.08] bg-charcoal transition hover:border-gold/30">
            <div className="relative h-48 w-full bg-[#211b16]"><Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" unoptimized /><span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[10px] text-sand/80">{copy.photo}</span></div>
            <div className="flex flex-1 flex-col p-6"><div className="flex items-start justify-between gap-3"><div><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-ember">{copy.categories[item.category]}</span><h3 className="mt-2 font-display text-xl leading-snug text-sand">{getDishName(item.id, item.name, language)}</h3></div><span className="shrink-0 font-semibold text-gold">D{item.price}</span></div>
            <p className="mt-3 flex-1 text-sm leading-6 text-sand/55">{item.description}</p>
            <div className="mt-5 flex items-center justify-between"><span className="inline-flex items-center gap-1.5 text-xs text-sand/40"><Utensils size={13} /> GMD</span>{quantity > 0 ? <div className="flex items-center gap-3"><button aria-label={`Remove one ${item.name}`} onClick={() => onQuantityChange(item, -1)} className="grid h-8 w-8 place-items-center rounded-full border border-white/15 hover:border-gold hover:text-gold"><Minus size={14} /></button><span className="min-w-4 text-center text-sm font-semibold">{quantity}</span><button aria-label={`Add one ${item.name}`} onClick={() => onQuantityChange(item, 1)} className="grid h-8 w-8 place-items-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-obsidian"><Plus size={14} /></button></div> : <button onClick={() => onQuantityChange(item, 1)} className="rounded-full border border-gold/45 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold hover:text-obsidian">{copy.add}</button>}</div></div>
          </article>;
        })}</div>
        <p className="mt-5 text-center text-xs text-sand/35">Menu items and prices should be confirmed with the restaurant. Food images are representative stock photography, not verified photos of these exact dishes.</p>
      </div>
    </section>
  );
}
