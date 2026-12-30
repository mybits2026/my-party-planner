"use client";

import { Copy, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useInvitation } from "./InvitationContext";

export function ShareFooter() {
  const { t } = useInvitation();

  const shareWhatsApp = () => {
    const text = encodeURIComponent("Wedding invitation: Sunil & Sumita (Maya)");
    const url = encodeURIComponent(window.location.href);
    window.open(`https://wa.me/?text=${text} ${url}`, "_blank");
  };

  const copyInviteLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      toast("Invitation link copied to clipboard");
    });
  };

  return (
    <footer className="bg-crimson-950 text-ivory-100 py-12 px-4 border-t-4 border-gold-500 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-2xl gold-gradient-text font-bold mb-2">Sunil &amp; Sumita (Maya)</h2>
        <p className="text-sm text-ivory-200/80 mb-6">{t("footerQuote")}</p>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={shareWhatsApp}
            className="px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t("btnWhatsApp")}</span>
          </button>
          <button
            onClick={copyInviteLink}
            className="px-5 py-2.5 rounded-full bg-ivory-50/10 hover:bg-ivory-50/20 border border-gold-400/50 text-gold-300 text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>{t("btnCopyLink")}</span>
          </button>
        </div>

        <p className="text-[11px] text-ivory-200/50 tracking-wider">
          &copy; 2026–2027 Sunil Gautam &amp; Sumita Basnet Wedding Invitation • Made with Love
        </p>
      </div>
    </footer>
  );
}
