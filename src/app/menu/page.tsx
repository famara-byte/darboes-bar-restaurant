"use client";

import { useEffect } from "react";
import { Footer } from "@/components/Footer";
import { FoodMenu } from "@/components/FoodMenu";
import { LanguageProvider, useMenuLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { restaurantData } from "@/data/restaurantData";
import { menuLanguages, type MenuLanguage } from "@/data/menuTranslations";

function MenuQuerySync() {
  const { language, setLanguage } = useMenuLanguage();

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("lang");
    if (menuLanguages.some((entry) => entry.code === code)) setLanguage(code as MenuLanguage);
  }, [setLanguage]);

  useEffect(() => {
    window.history.replaceState(null, "", `/menu?lang=${language}`);
  }, [language]);

  return null;
}

export default function DigitalMenuPage() {
  return (
    <LanguageProvider>
      <MenuQuerySync />
      <Navbar selectedCount={0} onBook={() => window.open(restaurantData.whatsapp, "_blank", "noreferrer")} />
      <main>
        <FoodMenu />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
