"use client";

import { useState } from "react";
import { Footer } from "@/components/Footer";
import { FoodMenu } from "@/components/FoodMenu";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { LanguageProvider } from "@/components/LanguageProvider";
import { LiveMusicAndReviews } from "@/components/LiveMusicAndReviews";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { ReservationDrawer } from "@/components/ReservationDrawer";

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <LanguageProvider>
      <Navbar selectedCount={0} onBook={() => setDrawerOpen(true)} />
      <main>
        <Hero onReserve={() => setDrawerOpen(true)} />
        <Gallery />
        <FoodMenu />
        <LiveMusicAndReviews onBook={() => setDrawerOpen(true)} />
        <LocationSection />
      </main>
      <Footer />
      <ReservationDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} selectedItems={{}} onQuantityChange={() => undefined} />
    </LanguageProvider>
  );
}
