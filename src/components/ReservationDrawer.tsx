"use client";

import { useState } from "react";
import { getMenuTranslation } from "@/data/menuTranslations";
import { useSite } from "@/components/LanguageProvider";
import { Minus, Plus, X } from "lucide-react";
import { menuItems, type MenuItem } from "@/data/restaurantData";
import { restaurantData } from "@/data/restaurantData";

type Props = { open: boolean; onClose: () => void; selectedItems: Record<string, number>; onQuantityChange: (item: MenuItem, change: number) => void };
export function ReservationDrawer({ open, onClose, selectedItems, onQuantityChange }: Props) {
  const { t, language, dir } = useSite();
  const translation = getMenuTranslation(language);
  const [submitted, setSubmitted] = useState(false);
  const chosen = menuItems.filter((item) => (selectedItems[item.id] ?? 0) > 0);
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const lines = [
      `Hello ${restaurantData.name}, I would like to request a table.`,
      `Name: ${formData.get("name")}`,
      `Party size: ${formData.get("partySize")}`,
      `Date: ${formData.get("date")}`,
      `Arrival time: ${formData.get("time")}`,
      `Seating preference: ${formData.get("seating")}`,
      `Notes: ${formData.get("notes") || "None"}`,
      "",
      "Pre-selected dishes:",
      ...(chosen.length ? chosen.map((item) => `${selectedItems[item.id]} × ${item.name} — D${item.price * selectedItems[item.id]}`) : ["No dishes pre-selected"]),
    ];
    const url = `${restaurantData.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }
  return <div className={`fixed inset-0 z-50 ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
    <button aria-label={t("drawer_closeOverlay")} tabIndex={open ? 0 : -1} onClick={onClose} className={`absolute inset-0 bg-black/70 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
    <aside dir={dir} lang={language} role="dialog" aria-modal="true" aria-labelledby="reservation-title" className={`absolute right-0 top-0 flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#120f0d] shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5"><div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-ember">{t("drawer_eyebrow")}</p><h2 id="reservation-title" className="mt-1 font-display text-2xl text-sand">{t("drawer_title")}</h2></div><button onClick={onClose} className="rounded-full border border-white/10 p-2 text-sand/70 hover:text-gold" aria-label={t("drawer_close")}><X size={19} /></button></div>
      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          {submitted && <p role="status" className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-200">{t("drawer_submitted")}</p>}
          <label className="block text-sm text-sand/75">{t("drawer_name")}<input required name="name" autoComplete="name" className="mt-2 w-full rounded-xl border border-white/10 bg-charcoal px-4 py-3 text-sand outline-none focus:border-gold" placeholder={t("drawer_namePh")} /></label>
          <div className="grid grid-cols-2 gap-3"><label className="text-sm text-sand/75">{t("drawer_party")}<select name="partySize" defaultValue="2" className="mt-2 w-full rounded-xl border border-white/10 bg-charcoal px-3 py-3 text-sand outline-none focus:border-gold">{Array.from({ length: 20 }, (_, i) => i + 1).map((count) => <option key={count} value={count}>{count} {count === 1 ? t("drawer_guest") : t("drawer_guests")}</option>)}</select></label><label className="text-sm text-sand/75">{t("drawer_date")}<input required name="date" type="date" min={new Date().toISOString().split("T")[0]} className="mt-2 w-full rounded-xl border border-white/10 bg-charcoal px-3 py-3 text-sand outline-none focus:border-gold" /></label></div>
          <div className="grid grid-cols-2 gap-3"><label className="text-sm text-sand/75">{t("drawer_time")}<input required name="time" type="time" className="mt-2 w-full rounded-xl border border-white/10 bg-charcoal px-3 py-3 text-sand outline-none focus:border-gold" /></label><label className="text-sm text-sand/75">{t("drawer_seating")}<select name="seating" defaultValue="Open-Air Strip Terrace" className="mt-2 w-full rounded-xl border border-white/10 bg-charcoal px-3 py-3 text-sand outline-none focus:border-gold"><option value="VIP Stage Area">{t("drawer_seat1")}</option><option value="Open-Air Strip Terrace">{t("drawer_seat2")}</option><option value="Main Dining Hall">{t("drawer_seat3")}</option><option value="Bar Lounge">{t("drawer_seat4")}</option></select></label></div>
          <label className="block text-sm text-sand/75">{t("drawer_notes")} <span className="text-sand/40">{t("drawer_optional")}</span><textarea name="notes" rows={3} className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-charcoal px-4 py-3 text-sand outline-none focus:border-gold" placeholder={t("drawer_notesPh")} /></label>
          <div><div className="mb-3 flex items-center justify-between"><p className="text-sm font-semibold text-sand">{t("drawer_pre")}</p><a href="#menu" onClick={onClose} className="text-xs text-gold hover:underline">{t("drawer_browse")}</a></div>{chosen.length ? <div className="space-y-2">{chosen.map((item) => <div key={item.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-charcoal px-3 py-3"><div className="mr-3"><p className="text-sm text-sand">{translation.dishes[item.id].name}</p><p className="mt-1 text-xs text-sand/45">D{item.price} {t("drawer_each")} · D{item.price * selectedItems[item.id]}</p></div><div className="flex items-center gap-2"><button type="button" aria-label={t("drawer_remove", { name: translation.dishes[item.id].name })} onClick={() => onQuantityChange(item, -1)} className="rounded-full border border-white/15 p-1.5 hover:text-gold"><Minus size={13} /></button><span className="w-4 text-center text-sm">{selectedItems[item.id]}</span><button type="button" aria-label={t("drawer_add", { name: translation.dishes[item.id].name })} onClick={() => onQuantityChange(item, 1)} className="rounded-full border border-gold/50 p-1.5 text-gold"><Plus size={13} /></button></div></div>)}</div> : <p className="rounded-xl border border-dashed border-white/15 p-4 text-sm text-sand/45">{t("drawer_none")}</p>}</div>
        </div>
        <div className="border-t border-white/10 p-6"><button type="submit" className="w-full rounded-full bg-gold px-5 py-4 text-sm font-bold text-obsidian transition hover:bg-amber-300">{t("drawer_send")}</button><p className="mt-3 text-center text-xs text-sand/40">{t("drawer_note")}</p></div>
      </form>
    </aside>
  </div>;
}
