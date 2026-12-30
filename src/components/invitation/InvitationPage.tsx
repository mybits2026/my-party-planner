"use client";

import { useState } from "react";
import { OpeningCeremony } from "./OpeningCeremony";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { OurStory } from "./OurStory";
import { ProgramSchedule } from "./ProgramSchedule";
import { RsvpForm } from "./RsvpForm";
import { BlessingsWall } from "./BlessingsWall";
import { ShareFooter } from "./ShareFooter";
import { HostDashboard } from "./HostDashboard";

export function InvitationPage() {
  const [hostOpen, setHostOpen] = useState(false);

  return (
    <>
      <OpeningCeremony />
      <Header onOpenHost={() => setHostOpen(true)} />
      <div id="top" className="relative z-10">
        <Hero />
        <OurStory />
        <ProgramSchedule />
        <section id="rsvp-section" className="py-16 px-4 mandala-bg">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-ivory-50 ornate-border rounded-2xl p-6 md:p-8 shadow-sm">
              <RsvpForm />
            </div>
            <BlessingsWall />
          </div>
        </section>
        <ShareFooter />
      </div>
      <HostDashboard open={hostOpen} onClose={() => setHostOpen(false)} />
    </>
  );
}
