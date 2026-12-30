"use client";

import { useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { useInvitation } from "./InvitationContext";
import { CEREMONIES } from "./rsvps";

const GUEST_OPTIONS = ["1", "2", "3", "4", "5+"];
const DIET_OPTIONS = ["Vegetarian", "Non-Vegetarian", "Vegan / Gluten-Free", "No Preference"];
const CHECKBOX_KEYS = ["chkEvent1", "chkEvent2", "chkEvent3"] as const;

export function RsvpForm() {
  const { t, addRsvp, guestName } = useInvitation();
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (guestName && guestName.trim() !== "" && nameRef.current && nameRef.current.value === "") {
      nameRef.current.value = guestName.trim();
    }
  }, [guestName]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) return;
    const guests = parseInt(String(data.get("guests") ?? "1"), 10) || 1;
    const diet = String(data.get("diet") ?? "Vegetarian");
    const ceremonies = Array.from(data.getAll("ceremonies")).map(String);
    const wish = String(data.get("wish") ?? "").trim();
    addRsvp({ name, guests, ceremonies, diet, wish });
    e.currentTarget.reset();
    toast("Thank you! Your RSVP & blessing are saved.");
  };

  return (
    <>
      <div className="mb-6">
        <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold">{t("rsvpSubtitle")}</p>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-crimson-900 mt-1">{t("rsvpTitle")}</h2>
      </div>
      <form id="rsvp-form" className="space-y-5" onSubmit={onSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-crimson-900 mb-1.5">
            {t("labelName")}
          </label>
          <input
            ref={nameRef}
            type="text"
            id="rsvp-name"
            required
            placeholder="e.g. Rajesh Hamal"
            className="w-full px-4 py-2.5 rounded-lg bg-white border border-gold-500/40 focus:border-crimson-800 focus:ring-2 focus:ring-crimson-800/20 outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-crimson-900 mb-1.5">
            {t("labelGuests")}
          </label>
          <select
            id="rsvp-guests"
            defaultValue="2"
            className="w-full px-4 py-2.5 rounded-lg bg-white border border-gold-500/40 focus:border-crimson-800 focus:ring-2 focus:ring-crimson-800/20 outline-none text-sm"
          >
            {GUEST_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-crimson-900 mb-2">
          {t("labelEvents")}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CEREMONIES.map((c, i) => (
            <label
              key={c}
              className="flex items-center gap-2.5 p-3 rounded-lg bg-white border border-gold-500/35 cursor-pointer hover:border-crimson-800 transition"
            >
              <input type="checkbox" name="ceremonies" value={c} defaultChecked className="w-4 h-4 accent-crimson-900 rounded" />
              <span className="text-xs font-medium text-crimson-900">{t(CHECKBOX_KEYS[i])}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-crimson-900 mb-1.5">
          {t("labelDiet")}
        </label>
        <select id="rsvp-diet" className="w-full px-4 py-2.5 rounded-lg bg-white border border-gold-500/40 focus:border-crimson-800 focus:ring-2 focus:ring-crimson-800/20 outline-none text-sm">
          {DIET_OPTIONS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-crimson-900 mb-1.5">
          {t("labelWish")}
        </label>
        <textarea
          id="rsvp-wish"
          rows={3}
          placeholder="Write your wishes and blessings..."
          className="w-full px-4 py-2.5 rounded-lg bg-white border border-gold-500/40 focus:border-crimson-800 focus:ring-2 focus:ring-crimson-800/20 outline-none text-sm"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-crimson-900 hover:bg-crimson-800 text-gold-300 font-semibold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>{t("btnSubmitRsvp")}</span>
      </button>
      </form>
    </>
  );
}
