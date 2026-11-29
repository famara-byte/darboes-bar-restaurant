"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { menuLanguages, type MenuLanguage } from "@/data/menuTranslations";
import { translate, type SiteKey } from "@/data/siteTranslations";

const STORAGE_KEY = "darboe-language";

type LanguageContextValue = {
  language: MenuLanguage;
  setLanguage: (language: MenuLanguage) => void;
  /** Direction of the page content. The header stays LTR so the switcher is always top-right. */
  dir: "ltr" | "rtl";
  t: (key: SiteKey, vars?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: string | null | undefined): value is MenuLanguage {
  return !!value && menuLanguages.some((entry) => entry.code === value);
}

export function LanguageProvider({ children, initialLanguage = "en" }: { children: ReactNode; initialLanguage?: MenuLanguage }) {
  const [language, setLanguageState] = useState<MenuLanguage>(initialLanguage);

  // ?lang= wins, then the saved choice. Runs after hydration so server and client markup match.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try { saved = window.localStorage.getItem(STORAGE_KEY); } catch { /* storage unavailable */ }
    const next = isLanguage(fromUrl) ? fromUrl : isLanguage(saved) ? saved : null;
    if (next) setLanguageState(next);
  }, []);

  const t = useCallback((key: SiteKey, vars?: Record<string, string | number>) => translate(language, key, vars), [language]);
  const dir: "ltr" | "rtl" = menuLanguages.find((entry) => entry.code === language)?.dir ?? "ltr";

  // Keep <html lang>, the document title and the meta description in step with the language.
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translate(language, "meta_title");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", translate(language, "meta_desc"));
  }, [language]);

  const setLanguage = useCallback((next: MenuLanguage) => {
    setLanguageState(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* storage unavailable */ }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, []);

  const value = useMemo(() => ({ language, setLanguage, dir, t }), [language, setLanguage, dir, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useSite() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useSite must be used within LanguageProvider");
  return context;
}

/** Backwards-compatible alias. */
export const useMenuLanguage = useSite;
