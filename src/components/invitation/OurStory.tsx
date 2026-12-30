"use client";

import { Heart } from "lucide-react";
import { useInvitation } from "./InvitationContext";

export function OurStory() {
  const { t } = useInvitation();

  return (
    <section className="py-16 px-4 mandala-bg">
      <div className="max-w-3xl mx-auto text-center bg-ivory-50 ornate-border rounded-2xl p-8 md:p-12 shadow-sm">
        <Heart className="w-7 h-7 text-crimson-800 mx-auto mb-3 fill-crimson-800/15" />
        <h2 className="font-display text-2xl md:text-3xl font-bold text-crimson-900 mb-2">{t("storyTitle")}</h2>
        <div className="h-0.5 w-16 bg-gold-500 mx-auto mb-6" />
        <p className="font-serif text-lg md:text-xl text-crimson-900/90 leading-relaxed">{t("storyBody")}</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-gold-500/30 pt-6">
          <div>
            <p className="text-gold-600 uppercase tracking-widest text-xs font-semibold">{t("groomSide")}</p>
            <p className="font-serif text-xl font-bold text-crimson-900 mt-1">Sunil Gautam</p>
            <p className="text-crimson-900/70">{t("groomParents")}</p>
          </div>
          <div>
            <p className="text-gold-600 uppercase tracking-widest text-xs font-semibold">{t("brideSide")}</p>
            <p className="font-serif text-xl font-bold text-crimson-900 mt-1">Sumita (Maya) Basnet</p>
            <p className="text-crimson-900/70">{t("brideParents")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
