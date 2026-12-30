"use client";

import { Calendar, CalendarPlus, Flame, Map as MapIcon, MapPin, Music, Shirt, Sun } from "lucide-react";
import { toast } from "sonner";
import { useInvitation } from "./InvitationContext";
import type { TranslationKey } from "./translations";

interface EventItem {
  id: string;
  Icon: typeof Sun;
  titleKey: TranslationKey;
  subKey: TranslationKey;
  dateKey: TranslationKey;
  venueKey: TranslationKey;
  dressKey: TranslationKey;
  main?: boolean;
}

const events: EventItem[] = [
  {
    id: "mehendi",
    Icon: Sun,
    titleKey: "event1Title",
    subKey: "event1Sub",
    dateKey: "event1Date",
    venueKey: "event1Venue",
    dressKey: "event1Dress",
  },
  {
    id: "wedding",
    Icon: Flame,
    titleKey: "event2Title",
    subKey: "event2Sub",
    dateKey: "event2Date",
    venueKey: "event2Venue",
    dressKey: "event2Dress",
    main: true,
  },
  {
    id: "reception",
    Icon: Music,
    titleKey: "event3Title",
    subKey: "event3Sub",
    dateKey: "event3Date",
    venueKey: "event3Venue",
    dressKey: "event3Dress",
  },
];

export function ProgramSchedule() {
  const { t } = useInvitation();

  const openMapPlaceholder = () => toast("Map is not available");
  const addToCalendar = () => toast("Calendar integration is not available");

  return (
    <section id="schedule-section" className="py-16 px-4 bg-ivory-100 border-y border-gold-500/25">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-1">{t("scheduleSubtitle")}</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-crimson-900">{t("scheduleTitle")}</h2>
          <div className="h-0.5 w-20 bg-gold-500 mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => {
            const isMain = Boolean(event.main);
            return (
              <article
                key={event.id}
                className={
                  isMain
                    ? "bg-crimson-900 text-ivory-50 rounded-2xl border-2 border-gold-400 p-6 flex flex-col justify-between shadow-xl transform md:-translate-y-2 relative overflow-hidden"
                    : "bg-ivory-50 rounded-2xl ornate-border p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition"
                }
              >
                {isMain ? (
                  <div className="absolute top-3 right-3 bg-gold-400 text-crimson-950 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                    {t("mainEventBadge")}
                  </div>
                ) : null}
                <div>
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                      isMain
                        ? "bg-gold-400/20 text-gold-300 border border-gold-400/50"
                        : "bg-amber-100 text-amber-700 border border-amber-300"
                    }`}
                  >
                    <event.Icon className="w-6 h-6" />
                  </div>
                  <h3
                    className={`font-display text-xl font-bold ${isMain ? "text-gold-300" : "text-crimson-900"}`}
                  >
                    {t(event.titleKey)}
                  </h3>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider mt-1 ${
                      isMain ? "text-ivory-200/80" : "text-gold-600"
                    }`}
                  >
                    {t(event.subKey)}
                  </p>

                  <div className={`mt-5 space-y-2.5 text-sm ${isMain ? "text-ivory-100/90" : "text-crimson-900/85"}`}>
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 shrink-0 mt-0.5 text-gold-600" />
                      <span>{t(event.dateKey)}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gold-600" />
                      <span>{t(event.venueKey)}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Shirt className="w-4 h-4 shrink-0 mt-0.5 text-gold-600" />
                      <span>{t(event.dressKey)}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex gap-2 ${
                    isMain ? "border-gold-400/30" : "border-gold-500/20"
                  }`}
                >
                  <button
                    onClick={openMapPlaceholder}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isMain
                        ? "bg-ivory-50/15 hover:bg-ivory-50/25 text-ivory-50"
                        : "bg-ivory-200 hover:bg-gold-300/40 text-crimson-900"
                    }`}
                  >
                    <MapIcon className="w-3.5 h-3.5" />
                    <span>{t("btnMap")}</span>
                  </button>
                  <button
                    onClick={addToCalendar}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isMain
                        ? "bg-gold-400 hover:bg-gold-300 text-crimson-950"
                        : "bg-crimson-900 hover:bg-crimson-800 text-gold-300"
                    }`}
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>{t("btnCalendar")}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
