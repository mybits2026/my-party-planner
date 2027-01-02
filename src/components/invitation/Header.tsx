"use client";

import { Globe, LayoutDashboard, Volume2, VolumeX } from "lucide-react";
import { useInvitation } from "./InvitationContext";

export function Header({ onOpenHost }: { onOpenHost: () => void }) {
  const { lang, t, toggleLang, musicOn, toggleMusic } = useInvitation();

  return (
    <header className="sticky top-0 z-30 bg-crimson-900/95 backdrop-blur-md border-b border-gold-500/40 shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
        <a
          href="#top"
          className="font-display text-gold-300 font-semibold text-sm sm:text-base tracking-wider flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-gold-400 inline-block" />
          <span>{t("namaskar")}</span>
        </a>

        <div className="flex items-center gap-2">
          <button
            id="lang-toggle-btn"
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-full bg-crimson-800 hover:bg-crimson-950 border border-gold-400/50 text-gold-300 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span id="lang-toggle-label">{lang === "en" ? "नेपाली" : "English"}</span>
          </button>

          <button
            id="music-toggle-btn"
            onClick={toggleMusic}
            className="px-3 py-1.5 rounded-full bg-crimson-800 hover:bg-crimson-950 border border-gold-400/50 text-gold-300 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer"
            title="Toggle Nepali Marriage Theme Music"
          >
            {musicOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span id="music-label" className="hidden sm:inline">
              {t(musicOn ? "musicOn" : "musicOff")}
            </span>
          </button>

          <button
            id="host-dashboard-toggle"
            onClick={onOpenHost}
            className="px-3 py-1.5 rounded-full bg-gold-500 hover:bg-gold-400 text-crimson-950 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span id="hostBtn" className="hidden sm:inline">
              {t("hostBtn")}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
