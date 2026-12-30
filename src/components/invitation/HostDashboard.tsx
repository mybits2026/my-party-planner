"use client";

import { Download, LayoutDashboard, X } from "lucide-react";
import { useInvitation } from "./InvitationContext";
import { escapeHtml, rsvpStats } from "./rsvps";

export function HostDashboard({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, rsvps } = useInvitation();

  if (!open) return null;

  const stats = rsvpStats(rsvps);

  const exportCsv = () => {
    const headers = ["Name", "Guests", "Ceremonies", "Meal Preference", "Wish", "Timestamp"];
    const rows = rsvps.map((item) => [
      `"${(item.name || "").replace(/"/g, '""')}"`,
      item.guests,
      `"${(item.ceremonies || []).join("; ")}"`,
      `"${item.diet}"`,
      `"${(item.wish || "").replace(/"/g, '""')}"`,
      `"${item.time || ""}"`,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rsvps.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-ivory-50 border-2 border-gold-500 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-crimson-900 text-gold-300 px-6 py-4 flex items-center justify-between border-b border-gold-500/40">
          <div className="flex items-center gap-2.5">
            <LayoutDashboard className="w-5 h-5" />
            <h3 className="font-display text-lg font-bold">{t("hostModalTitle")}</h3>
          </div>
          <button onClick={onClose} className="text-gold-300 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white border border-gold-500/35 rounded-xl p-3 text-center">
              <span className="block text-xs text-crimson-900/70">Total RSVPs</span>
              <span className="font-display text-2xl font-bold text-crimson-900">{stats.total}</span>
            </div>
            <div className="bg-white border border-gold-500/35 rounded-xl p-3 text-center">
              <span className="block text-xs text-crimson-900/70">Mehendi &amp; Haldi</span>
              <span className="font-display text-2xl font-bold text-amber-700">{stats.totalMehendi}</span>
            </div>
            <div className="bg-white border border-gold-500/35 rounded-xl p-3 text-center">
              <span className="block text-xs text-crimson-900/70">Wedding Guests</span>
              <span className="font-display text-2xl font-bold text-crimson-800">{stats.totalWedding}</span>
            </div>
            <div className="bg-white border border-gold-500/35 rounded-xl p-3 text-center">
              <span className="block text-xs text-crimson-900/70">Reception Guests</span>
              <span className="font-display text-2xl font-bold text-gold-600">{stats.totalReception}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-3">
            <h4 className="font-semibold text-sm text-crimson-900">Guest List Responses</h4>
            <button
              onClick={exportCsv}
              className="px-4 py-2 rounded-lg bg-crimson-900 hover:bg-crimson-800 text-gold-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto border border-gold-500/30 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-ivory-200 text-crimson-900 uppercase">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Guests</th>
                  <th className="p-3">Ceremonies</th>
                  <th className="p-3">Diet</th>
                  <th className="p-3">Message</th>
                </tr>
              </thead>
              <tbody>
                {rsvps.map((item, idx) => (
                  <tr key={idx} className="hover:bg-ivory-50">
                    <td className="p-3 font-medium text-crimson-900">{escapeHtml(item.name)}</td>
                    <td className="p-3">{item.guests}</td>
                    <td className="p-3">{escapeHtml((item.ceremonies || []).join(", "))}</td>
                    <td className="p-3">{escapeHtml(item.diet)}</td>
                    <td className="p-3 text-crimson-900/75 max-w-[180px] truncate">{escapeHtml(item.wish || "-")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
