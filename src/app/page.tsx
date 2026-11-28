"use client";

import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveMusicAndReviews } from "@/components/LiveMusicAndReviews";
import { LocationSection } from "@/components/LocationSection";
import { MenuSection } from "@/components/MenuSection";
import { Navbar } from "@/components/Navbar";
import { ReservationDrawer } from "@/components/ReservationDrawer";
import { DigitalMenuQR } from "@/components/DigitalMenuQR";
import type { MenuItem } from "@/data/restaurantData";

export default function HomePage() {
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const selectedCount = Object.values(selectedItems).reduce((sum, quantity) => sum + quantity, 0);

  function updateQuantity(item: MenuItem, change: number) {
    setSelectedItems((current) => {
      const next = { ...current };
      const quantity = (next[item.id] ?? 0) + change;
      if (quantity <= 0) delete next[item.id];
      else next[item.id] = quantity;
      return next;
    });
  }

  return (
    <>
      <Navbar selectedCount={selectedCount} onBook={() => setDrawerOpen(true)} />
      <main>
        <Hero onReserve={() => setDrawerOpen(true)} />
        <DigitalMenuQR />
        <MenuSection selectedItems={selectedItems} onQuantityChange={updateQuantity} />
        <LiveMusicAndReviews onBook={() => setDrawerOpen(true)} />
        <LocationSection />
      </main>
      <Footer />
      <ReservationDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} selectedItems={selectedItems} onQuantityChange={updateQuantity} />
    </>
  );
}
