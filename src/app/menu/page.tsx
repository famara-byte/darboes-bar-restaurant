"use client";

import { Footer } from "@/components/Footer";
import { FoodMenu } from "@/components/FoodMenu";
import { LanguageProvider, useSite } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { restaurantData } from "@/data/restaurantData";

function MenuContent() {
  const { dir } = useSite();
  return (
    <>
      <Navbar selectedCount={0} onBook={() => window.open(restaurantData.whatsapp, "_blank", "noreferrer")} />
      <main dir={dir}>
        <FoodMenu />
      </main>
      <Footer />
    </>
  );
}

// The language comes from ?lang= (or the saved choice) via LanguageProvider, and the switcher keeps the URL in sync.
export default function DigitalMenuPage() {
  return (
    <LanguageProvider>
      <MenuContent />
    </LanguageProvider>
  );
}
