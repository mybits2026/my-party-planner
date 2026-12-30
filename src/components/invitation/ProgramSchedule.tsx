"use client";

import { Calendar, CalendarPlus, Map as MapIcon, MapPin, Music, Shirt } from "lucide-react";
import { toast } from "sonner";
import { useInvitation } from "./InvitationContext";
import { formatAdDate, formatBsDate } from "./eventFormat";

export function ProgramSchedule() {
  const { t, event } = useInvitation();

  const openMapPlaceholder = () => toast("Map is not available");
  const addToCalendar = () => toast("Calendar integration is not available");

  const dateLine = event
    ? `${formatAdDate(event.date)} (${formatBsDate(event.date)})${event.time ? ` • ${event.time}` : ""}`
    : t("event3Date");
  const venueLine = event?.location ? event.location : t("event3Venue");

  return (
    <section id="schedule-section" className="py-16 px-4 bg-ivory-100 border-y border-gold-500/25">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold-600 uppercase tracking-[0.2em] text-xs font-semibold mb-1">{t("scheduleSubtitle")}</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-crimson-900">{t("scheduleTitle")}</h2>
          <div className="h-0.5 w-20 bg-gold-500 mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-xl mx-auto">
          <article className="bg-ivory-50 rounded-2xl ornate-border p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition">
            <div>
              <div className="w-12 h-12 rounded-full bg-crimson-900/10 text-crimson-800 border border-crimson-800/25 flex items-center justify-center mb-4">
                <Music className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-crimson-900">{t("event3Title")}</h3>
              <p className="text-gold-600 text-xs font-semibold uppercase tracking-wider mt-1">{t("event3Sub")}</p>

              <div className="mt-5 space-y-2.5 text-sm text-crimson-900/85">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 shrink-0 mt-0.5 text-gold-600" />
                  <span>{dateLine}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gold-600" />
                  <span>{venueLine}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Shirt className="w-4 h-4 shrink-0 mt-0.5 text-gold-600" />
                  <span>{t("event3Dress")}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gold-500/20 flex gap-2">
              <button
                onClick={openMapPlaceholder}
                className="flex-1 py-2 rounded-lg bg-ivory-200 hover:bg-gold-300/40 text-crimson-900 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>{t("btnMap")}</span>
              </button>
              <button
                onClick={addToCalendar}
                className="flex-1 py-2 rounded-lg bg-crimson-900 hover:bg-crimson-800 text-gold-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>{t("btnCalendar")}</span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
