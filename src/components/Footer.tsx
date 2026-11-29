"use client";

import { ArrowUpRight } from "lucide-react";
import { restaurantData } from "@/data/restaurantData";
import { useSite } from "@/components/LanguageProvider";

export function Footer() {
  const { t, dir, language } = useSite();
  return <footer dir={dir} lang={language} className="border-t border-white/10 bg-[#090807] py-12"><div className="container-shell"><div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4"><div><a href="/#home" className="font-display text-xl text-sand">Darboe&apos;s<span className="text-gold">.</span></a><p className="mt-3 max-w-xs text-sm leading-6 text-sand/50">{t("footer_tagline")}</p></div><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-sand/75">{t("footer_visit")}</p><p className="mt-3 text-sm leading-6 text-sand/50">{restaurantData.address}</p></div><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-sand/75">{t("footer_hours")}</p><p className="mt-3 text-sm text-sand/50">{t("location_hoursValue")}</p><a className="mt-2 block text-sm text-sand/50 hover:text-gold" href={restaurantData.phoneHref}><bdi dir="ltr">{restaurantData.phone}</bdi></a></div><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-sand/75">{t("footer_explore")}</p><div className="mt-3 flex flex-col gap-2 text-sm text-sand/50"><a href="/#menu" className="hover:text-gold">{t("nav_menu")}</a><a href="/#live-music" className="hover:text-gold">{t("nav_liveMusic")}</a><a href="/#location" className="hover:text-gold">{t("nav_location")}</a><a href={restaurantData.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-gold hover:text-amber-300">{t("footer_whatsapp")} <ArrowUpRight size={13} /></a></div></div></div><div className="mt-10 border-t border-white/10 pt-5 text-xs text-sand/35">© {new Date().getFullYear()} Darboe&apos;s Bar &amp; Restaurant. {t("footer_rights")}</div></div></footer>;
}
