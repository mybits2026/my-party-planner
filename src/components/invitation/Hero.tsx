"use client";

import { CalendarCheck, Sparkles } from "lucide-react";
import { useCountdown } from "./useCountdown";
import { useInvitation, guestGreeting } from "./InvitationContext";
import { eventTarget, formatAdDate, formatBsDate } from "./eventFormat";

export function Hero() {
  const { t, lang, guestName, event } = useInvitation();
  const { days, hours, mins, secs } = useCountdown(eventTarget(event));
  const greeting = guestGreeting(lang, guestName);
  const adDate = event ? formatAdDate(event.date) : "January 30, 2027";
  const bsDate = event ? formatBsDate(event.date) : "Magh 16, 2083";

  const tiles = [
    { value: String(days).padStart(2, "0"), label: t("days") },
    { value: String(hours).padStart(2, "0"), label: t("hours") },
    { value: String(mins).padStart(2, "0"), label: t("mins") },
    { value: String(secs).padStart(2, "0"), label: t("secs") },
  ];

  return (
    <section className="relative bg-gradient-to-b from-crimson-900 via-crimson-800 to-crimson-950 text-ivory-50 py-16 md:py-24 px-4 overflow-hidden border-b-4 border-gold-500">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="text-gold-300 font-serif text-lg md:text-xl tracking-widest mb-3">{t("invocation")}</p>

        <div className="inline-block bg-crimson-950/60 border border-gold-500/40 rounded-full px-5 py-1.5 mb-6">
          <p className="text-gold-300 text-sm md:text-base font-medium">{greeting}</p>
        </div>

        <p className="text-ivory-200/90 text-xs md:text-sm uppercase tracking-[0.25em] mb-4">
          {t("heroSubtitle")}
        </p>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold gold-gradient-text tracking-wide leading-tight">
          Sunil Gautam
        </h1>
        <div className="flex items-center justify-center gap-4 my-3">
          <span className="h-px w-12 sm:w-20 bg-gold-500/60" />
          <span className="font-serif italic text-2xl md:text-3xl text-gold-300">&amp;</span>
          <span className="h-px w-12 sm:w-20 bg-gold-500/60" />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold gold-gradient-text tracking-wide leading-tight">
          Sumita Basnet
        </h1>

        <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-5 bg-ivory-50/10 backdrop-blur-sm border border-gold-400/40 rounded-2xl px-6 py-4">
          <div className="text-center">
            <span className="block text-xs uppercase tracking-widest text-gold-300">{t("dateLabelAD")}</span>
            <span className="font-serif text-lg md:text-xl font-semibold text-ivory-50">{adDate}</span>
          </div>
          <span className="hidden sm:block h-8 w-px bg-gold-400/40" />
          <div className="text-center">
            <span className="block text-xs uppercase tracking-widest text-gold-300">{t("dateLabelBS")}</span>
            <span className="font-serif text-lg md:text-xl font-semibold text-ivory-50">{bsDate}</span>
          </div>
        </div>

        <div className="mt-10 max-w-xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-gold-300/90 mb-3">{t("countdownTitle")}</p>
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {tiles.map((tile) => (
              <div key={tile.label} className="bg-crimson-950/70 border border-gold-500/35 rounded-xl p-3">
                <div className="font-display text-2xl sm:text-3xl font-bold text-gold-300">{tile.value}</div>
                <div className="text-[11px] uppercase tracking-wider text-ivory-200/80">{tile.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href="#rsvp-section"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-crimson-950 font-semibold text-sm shadow-lg transition transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t("btnRsvpNow")}</span>
          </a>
          <a
            href="#schedule-section"
            className="px-6 py-3 rounded-full bg-transparent hover:bg-ivory-50/10 border border-gold-400 text-gold-300 font-medium text-sm transition flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t("btnViewEvents")}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
