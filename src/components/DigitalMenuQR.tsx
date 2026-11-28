"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { QrCode, Download, ExternalLink } from "lucide-react";

export function DigitalMenuQR() {
  const [menuUrl, setMenuUrl] = useState("https://darboesrestaurant.com/menu");
  useEffect(() => {
    setMenuUrl(`${window.location.origin}/menu`);
  }, []);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=360x360&format=png&margin=12&data=${encodeURIComponent(menuUrl)}`;
  return (
    <section className="border-b border-white/5 bg-[#100e0c] py-12">
      <div className="container-shell flex flex-col items-center justify-between gap-8 rounded-3xl border border-gold/20 bg-charcoal p-7 text-center sm:flex-row sm:text-left sm:p-9">
        <div className="max-w-xl"><p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-gold"><QrCode size={16} /> Scan to explore</p><h2 className="mt-3 font-display text-3xl text-sand">Darboe&apos;s digital menu</h2><p className="mt-3 text-sm leading-6 text-sand/60">Scan this code to choose one of 10 languages and read every dish name, category, and description in your selected language.</p><a href="/menu" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline">Open digital menu <ExternalLink size={14} /></a></div>
        <div className="shrink-0 rounded-2xl bg-white p-3"><Image src={qrUrl} alt="QR code to open Darboe's digital menu and language selection" width={190} height={190} unoptimized /><a href={qrUrl} download="darboes-digital-menu-qr.png" className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-obsidian px-3 py-2 text-xs font-semibold text-sand hover:text-gold"><Download size={14} /> Download QR code</a></div>
      </div>
    </section>
  );
}
