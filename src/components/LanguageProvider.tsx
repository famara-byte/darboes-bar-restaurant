"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { type MenuLanguage } from "@/data/menuTranslations";

type LanguageContextValue = {
  language: MenuLanguage;
  setLanguage: (language: MenuLanguage) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, initialLanguage = "en" }: { children: ReactNode; initialLanguage?: MenuLanguage }) {
  const [language, setLanguageState] = useState<MenuLanguage>(initialLanguage);
  const setLanguage = useCallback((next: MenuLanguage) => {
    setLanguageState(next);
  }, []);
  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useMenuLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useMenuLanguage must be used within LanguageProvider");
  return context;
}
