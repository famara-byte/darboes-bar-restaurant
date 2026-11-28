"use client";

import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { LiveMusicAndReviews } from "@/components/LiveMusicAndReviews";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { ReservationDrawer } from "@/components/ReservationDrawer";

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <Navbar selectedCount={0} onBook={() => setDrawerOpen(true)} />
      <main>
        <Hero onReserve={() => setDrawerOpen(true)} />
        <Gallery />
        <LiveMusicAndReviews onBook={() => setDrawerOpen(true)} />
        <LocationSection />
      </main>
      <Footer />
      <ReservationDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} selectedItems={{}} onQuantityChange={() => undefined} />
    </>
  );
}
