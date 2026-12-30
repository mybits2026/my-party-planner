"use client";

import { useInvitation } from "./InvitationContext";
import { escapeHtml } from "./rsvps";

export function BlessingsWall() {
  const { t, rsvps } = useInvitation();

  return (
    <div className="lg:col-span-5 bg-ivory-50 ornate-border rounded-2xl p-6 shadow-sm flex flex-col max-h-[540px]">
      <div className="flex items-center justify-between mb-4 border-b border-gold-500/25 pb-3">
        <div>
          <h3 className="font-display text-xl font-bold text-crimson-900">{t("wishesTitle")}</h3>
          <p className="text-xs text-gold-600">{t("wishesSubtitle")}</p>
        </div>
        <span className="bg-crimson-900 text-gold-300 text-xs font-bold px-2.5 py-1 rounded-full">{rsvps.length}</span>
      </div>

      <div className="space-y-3 overflow-y-auto pr-1 flex-1">
        {rsvps.length === 0 ? (
          <p className="text-sm text-crimson-900/70">{t("wishesSubtitle")}</p>
        ) : (
          [...rsvps].reverse().map((item, idx) => (
            <div key={idx} className="bg-white border border-gold-500/30 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="font-serif font-bold text-crimson-900 text-base">{escapeHtml(item.name)}</h4>
                <span className="text-[10px] bg-ivory-200 text-crimson-900 px-2 py-0.5 rounded-full font-semibold">
                  {item.guests} Guest(s)
                </span>
              </div>
              <p className="text-sm text-crimson-900/85 italic">
                &quot;{escapeHtml(item.wish || "Sending warm blessings for your wedding!")}&quot;
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {(item.ceremonies || []).map((c) => (
                  <span key={c} className="text-[10px] bg-gold-300/30 text-crimson-900 px-2 py-0.5 rounded">
                    {escapeHtml(c)}
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
