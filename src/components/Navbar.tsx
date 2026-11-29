"use client";

import { useState } from "react";
import { Menu, Phone, X, Languages } from "lucide-react";
import { restaurantData } from "@/data/restaurantData";
import { menuLanguages, type MenuLanguage } from "@/data/menuTranslations";
import { useSite } from "@/components/LanguageProvider";
import type { SiteKey } from "@/data/siteTranslations";

type Props = { selectedCount: number; onBook: () => void };
const links: [SiteKey, string][] = [["nav_menu", "/#menu"], ["nav_gallery", "/#gallery"], ["nav_liveMusic", "/#live-music"], ["nav_reviews", "/#reviews"], ["nav_location", "/#location"]];

export function Navbar({ selectedCount, onBook }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t, dir } = useSite();
  return (
    // The header is always LTR: logo on the left, language switcher fixed in the top-right corner, in every language.
    <header dir="ltr" className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/95 backdrop-blur-md">
      <div className="container-shell flex min-h-[76px] items-center justify-between gap-3">
        <a href="/#home" className="flex shrink-0 items-center gap-3" aria-label={t("nav_home")}>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/70 bg-gold/10 font-display text-lg font-bold text-gold">D</span>
          <span className="leading-tight"><span className="block font-display text-sm text-sand sm:text-base">Darboe&apos;s</span><span className="text-[10px] uppercase tracking-[.2em] text-muted">{t("brand_sub")}</span></span>
        </a>
        <nav className="hidden items-center gap-5 xl:flex" aria-label={t("nav_main")} lang={language}>
          {links.map(([key, href]) => <a key={href} href={href} className="whitespace-nowrap text-sm text-sand/75 transition hover:text-gold">{t(key)}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <a href={restaurantData.phoneHref} className="hidden items-center gap-2 text-sm text-sand/80 hover:text-gold xl:flex"><Phone size={15} />{restaurantData.phone}</a>
          <button onClick={onBook} className="relative hidden whitespace-nowrap rounded-full bg-gold px-4 py-3 text-xs font-bold text-obsidian transition hover:bg-amber-300 md:inline-flex sm:px-5 sm:text-sm">{t("nav_book")}{selectedCount > 0 && <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[11px] text-white">{selectedCount}</span>}</button>
          <button className="relative rounded-lg border border-white/15 p-2 text-sand xl:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? t("nav_close") : t("nav_open")}>
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}{selectedCount > 0 && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-gold" />}
          </button>
          <label className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-2 text-sand/80 sm:px-3" aria-label={t("nav_language")}>
            <Languages size={15} className="shrink-0 text-gold" />
            <select value={language} onChange={(event) => setLanguage(event.target.value as MenuLanguage)} className="max-w-[94px] bg-transparent text-xs outline-none sm:max-w-none sm:text-sm" aria-label={t("nav_language")}>
              {menuLanguages.map((option) => <option key={option.code} value={option.code} className="bg-charcoal text-sand">{option.native}</option>)}
            </select>
          </label>
        </div>
      </div>
      {mobileOpen && <div dir={dir} lang={language} className="border-t border-white/10 bg-charcoal px-5 py-4 xl:hidden"><nav className="container-shell flex flex-col gap-4">{links.map(([key, href]) => <a key={href} onClick={() => setMobileOpen(false)} href={href} className="text-sm text-sand/80">{t(key)}</a>)}<a href={restaurantData.phoneHref} className="text-sm text-sand/80">{t("nav_call")} <bdi dir="ltr">{restaurantData.phone}</bdi></a><button onClick={() => { setMobileOpen(false); onBook(); }} className="rounded-full bg-gold px-5 py-3 text-sm font-bold text-obsidian">{t("nav_book")}{selectedCount > 0 ? ` (${selectedCount})` : ""}</button></nav></div>}
    </header>
  );
}
