"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db/client";

export async function saveEvent(formData: FormData) {
  try {
    const name = String(formData.get("name") ?? "").trim();
    const date = String(formData.get("date") ?? "").trim();
    const time = String(formData.get("time") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();

    if (!date) {
      console.error("[saveEvent]: date is required");
      return;
    }

    const data = {
      name: name || "Wedding Reception",
      date: new Date(date),
      time: time || null,
      location: location || null,
    };

    const existing = await prisma.event.findFirst();
    if (existing) {
      await prisma.event.update({ where: { id: existing.id }, data });
    } else {
      await prisma.event.create({ data });
    }

    revalidatePath("/");
    revalidatePath("/invitation");
  } catch (err) {
    console.error("[saveEvent]", err);
  }
}

export async function addGuest(formData: FormData) {
  try {
    const name = String(formData.get("name") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();

    if (!name) {
      console.error("[addGuest]: name is required");
      return;
    }

    const event = await prisma.event.findFirst();
    if (!event) {
      console.error("[addGuest]: no event found");
      return;
    }

    await prisma.guest.create({
      data: { name, contact: contact || null, eventId: event.id },
    });

    revalidatePath("/");
  } catch (err) {
    console.error("[addGuest]", err);
  }
}

export async function setGuestRsvp(formData: FormData) {
  try {
    const id = String(formData.get("id") ?? "").trim();
    const rsvp = String(formData.get("rsvp") ?? "").trim();

    if (!id) {
      console.error("[setGuestRsvp]: id is required");
      return;
    }
    if (!["", "yes", "no", "maybe"].includes(rsvp)) {
      console.error("[setGuestRsvp]: invalid rsvp", rsvp);
      return;
    }

    const value = rsvp === "" ? null : (rsvp as "yes" | "no" | "maybe");
    await prisma.guest.update({
      where: { id },
      data: { rsvp: value },
    });

    revalidatePath("/");
  } catch (err) {
    console.error("[setGuestRsvp]", err);
  }
}

export async function deleteGuest(formData: FormData) {
  try {
    const id = String(formData.get("id") ?? "").trim();
    if (!id) {
      console.error("[deleteGuest]: id is required");
      return;
    }
    await prisma.guest.delete({ where: { id } });
    revalidatePath("/");
  } catch (err) {
    console.error("[deleteGuest]", err);
  }
}
