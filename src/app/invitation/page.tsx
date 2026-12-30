import type { Metadata } from "next";
import { InvitationProvider } from "@/components/invitation/InvitationContext";
import { InvitationPage } from "@/components/invitation/InvitationPage";

export const metadata: Metadata = {
  title: "Sunil & Sumita (Maya) — Wedding Invitation",
};

export default function InvitationRoute() {
  return (
    <InvitationProvider>
      <InvitationPage />
    </InvitationProvider>
  );
}
