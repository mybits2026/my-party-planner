"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { translations } from "./translations";
import type { Lang, TranslationKey } from "./translations";
import { RsvpEntry, RsvpDraft, STORAGE_KEY, loadRsvps } from "./rsvps";
import type { InvitationEvent } from "./event";
import { useAmbientMusic } from "./useAmbientMusic";

interface InvitationContextValue {
  lang: Lang;
  t: (key: TranslationKey) => string;
  toggleLang: () => void;
  guestName: string | null;
  musicOn: boolean;
  toggleMusic: () => void;
  rsvps: RsvpEntry[];
  addRsvp: (draft: RsvpDraft) => void;
  event: InvitationEvent | null;
}

const InvitationContext = createContext<InvitationContextValue | null>(null);

export function guestGreeting(lang: Lang, guestName: string | null): string {
  if (guestName && guestName.trim() !== "") {
    return lang === "en"
      ? `Namaste, ${guestName.trim()} Ji — You are warmly invited`
      : `नमस्ते, ${guestName.trim()} ज्यू — यहाँलाई हार्दिक निमन्त्रणा छ`;
  }
  return lang === "en" ? "Namaste & Warm Welcome" : "नमस्ते तथा हार्दिक स्वागतम्";
}

export function InvitationProvider({
  children,
  event,
}: {
  children: ReactNode;
  event?: InvitationEvent | null;
}) {
  const [lang, setLang] = useState<Lang>("en");
  const [guestName, setGuestName] = useState<string | null>(null);
  const [rsvps, setRsvps] = useState<RsvpEntry[]>(() => loadRsvps());
  const { playing: musicOn, toggle: toggleMusic } = useAmbientMusic();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rsvps));
    } catch {
      // localStorage unavailable (private mode, etc.) — ignore
    }
  }, [rsvps]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("guest");
    if (guest && guest.trim() !== "") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a URL param is external system state
      setGuestName(guest.trim());
    }
  }, []);

  const t = (key: TranslationKey) => translations[lang][key] ?? translations.en[key];
  const toggleLang = () => setLang(lang === "en" ? "ne" : "en");
  const addRsvp = (draft: RsvpDraft) => {
    setRsvps((prev) => [...prev, { ...draft, time: new Date().toISOString() }]);
  };

  return (
    <InvitationContext.Provider
      value={{ lang, t, toggleLang, guestName, musicOn, toggleMusic, rsvps, addRsvp, event: event ?? null }}
    >
      {children}
    </InvitationContext.Provider>
  );
}

export function useInvitation(): InvitationContextValue {
  const ctx = useContext(InvitationContext);
  if (!ctx) {
    throw new Error("useInvitation must be used within an InvitationProvider");
  }
  return ctx;
}
