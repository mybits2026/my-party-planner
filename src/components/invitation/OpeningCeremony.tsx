"use client";

import { useCallback, useState } from "react";
import { useInvitation, guestGreeting } from "./InvitationContext";

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const PETAL_COLORS = ["#E2BA57", "#C99B3B", "#A61C2E", "#F2D68B"];

let petalSeq = 0;

export function OpeningCeremony() {
  const { t, lang, guestName, toggleMusic, musicOn } = useInvitation();
  const [opened, setOpened] = useState(false);
  const [petals, setPetals] = useState<Petal[]>([]);

  const spawnPetals = useCallback(() => {
    const list: Petal[] = [];
    for (let i = 0; i < 18; i++) {
      list.push({
        id: ++petalSeq,
        left: Math.random() * 100,
        size: 6 + Math.random() * 8,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 6,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      });
    }
    setPetals(list);
  }, []);

  const openInvitation = useCallback(() => {
    setOpened(true);
    spawnPetals();
    if (!musicOn) toggleMusic();
  }, [spawnPetals, toggleMusic, musicOn]);

  const greeting = guestGreeting(lang, guestName);

  return (
    <>
      <div className={`curtain-overlay${opened ? " opened" : ""}`} aria-label="Opening Ceremony">
        <div className="door-panel door-left flex items-center justify-end">
          <div className="absolute inset-4 border border-gold-500/30 rounded-sm pointer-events-none" />
          <div className="w-48 h-48 md:w-72 md:h-72 rounded-full border-2 border-gold-500/20 -mr-24 md:-mr-36" />
        </div>
        <div className="door-panel door-right flex items-center justify-start">
          <div className="absolute inset-4 border border-gold-500/30 rounded-sm pointer-events-none" />
          <div className="w-48 h-48 md:w-72 md:h-72 rounded-full border-2 border-gold-500/20 -ml-24 md:-ml-36" />
        </div>

        <div className="wax-seal-wrapper flex flex-col items-center text-center px-4">
          <p className="text-gold-300 font-display tracking-[0.25em] text-xs md:text-sm uppercase mb-4 drop-shadow">
            <span>{t("sealTop")}</span>
          </p>
          <button
            id="open-invitation-btn"
            onClick={openInvitation}
            className="animate-seal group relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-gold-600 p-1.5 shadow-2xl cursor-pointer focus:outline-none focus:ring-4 focus:ring-gold-300/50 transition-transform active:scale-95"
          >
            <div className="w-full h-full rounded-full border-2 border-crimson-900/40 bg-gradient-to-br from-gold-400 to-gold-600 flex flex-col items-center justify-center text-crimson-950">
              <span className="font-display font-bold text-2xl md:text-3xl tracking-wider">S &amp; S</span>
              <span className="text-[10px] md:text-xs font-semibold tracking-widest uppercase mt-1 opacity-90">
                {t("tapToOpen")}
              </span>
            </div>
          </button>
          <h2 className="text-ivory-100 font-serif text-xl md:text-2xl mt-6 tracking-wide">Sunil &amp; Sumita (Maya)</h2>
          <p className="text-gold-300/90 text-sm mt-1 italic">{greeting}</p>
        </div>
      </div>

      <div className="petals-container fixed inset-0 pointer-events-none overflow-hidden z-0">
        {petals.map((p) => (
          <div
            key={p.id}
            className="petal rounded-full opacity-70"
            style={{
              left: `${p.left}vw`,
              width: `${p.size}px`,
              height: `${p.size * 1.4}px`,
              backgroundColor: p.color,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
