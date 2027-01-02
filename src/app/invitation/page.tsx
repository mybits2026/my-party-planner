import type { Metadata } from "next";
import { prisma } from "@/lib/db/client";
import { InvitationProvider } from "@/components/invitation/InvitationContext";
import { InvitationPage } from "@/components/invitation/InvitationPage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sunil & Sumita — Wedding Reception Invitation",
};

export default async function InvitationRoute() {
  let event = null;
  try {
    event = await prisma.event.findFirst();
  } catch {
    // DB unavailable — fall back to defaults
  }
  return (
    <InvitationProvider event={event}>
      <InvitationPage />
    </InvitationProvider>
  );
}
