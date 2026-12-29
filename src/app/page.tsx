import { prisma } from "@/lib/db/client";
import { addGuest, deleteGuest, saveEvent, setGuestRsvp } from "@/features/reception/actions";

export const dynamic = "force-dynamic";

export default async function Home() {
  const event = await prisma.event.findFirst();
  const guests = event
    ? await prisma.guest.findMany({
        where: { eventId: event.id },
        orderBy: { createdAt: "asc" },
      })
    : [];

  const attending = guests.filter((g) => g.rsvp === "yes").length;
  const declined = guests.filter((g) => g.rsvp === "no").length;
  const maybe = guests.filter((g) => g.rsvp === "maybe").length;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="mb-4 text-sm">
        <a href="/invitation" className="text-primary underline underline-offset-4">
          Shareable invitation page
        </a>
      </p>
      <h1 className="font-serif-display text-3xl mb-2">Wedding Reception</h1>
      <p className="text-muted-foreground mb-8">Personal plan for your wedding reception.</p>

      <section className="mb-10 rounded-lg border border-border p-6">
        <h2 className="text-xl font-semibold mb-4">Reception details</h2>
        <form action={saveEvent} className="grid gap-3">
          <div className="grid gap-1">
            <label htmlFor="event-name" className="text-sm text-muted-foreground">Name</label>
            <input
              id="event-name"
              name="name"
              defaultValue={event?.name ?? "Wedding Reception"}
              className="rounded-md border border-border bg-background px-3 py-2"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="event-date" className="text-sm text-muted-foreground">Date</label>
            <input
              id="event-date"
              name="date"
              type="date"
              defaultValue={event ? event.date.toISOString().slice(0, 10) : ""}
              required
              className="rounded-md border border-border bg-background px-3 py-2"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="event-time" className="text-sm text-muted-foreground">Time</label>
            <input
              id="event-time"
              name="time"
              defaultValue={event?.time ?? ""}
              placeholder="e.g. 18:00"
              className="rounded-md border border-border bg-background px-3 py-2"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="event-location" className="text-sm text-muted-foreground">Location</label>
            <input
              id="event-location"
              name="location"
              defaultValue={event?.location ?? ""}
              className="rounded-md border border-border bg-background px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="btn-arrow w-fit rounded-full px-6 h-10 text-sm"
          >
            Save reception
          </button>
        </form>
      </section>

      <section className="mb-10 grid grid-cols-4 gap-4">
        <div className="rounded-lg border border-border p-4 text-center">
          <div className="text-2xl font-semibold">{guests.length}</div>
          <div className="text-sm text-muted-foreground">Total</div>
        </div>
        <div className="rounded-lg border border-border p-4 text-center">
          <div className="text-2xl font-semibold">{attending}</div>
          <div className="text-sm text-muted-foreground">Attending</div>
        </div>
        <div className="rounded-lg border border-border p-4 text-center">
          <div className="text-2xl font-semibold">{declined}</div>
          <div className="text-sm text-muted-foreground">Declined</div>
        </div>
        <div className="rounded-lg border border-border p-4 text-center">
          <div className="text-2xl font-semibold">{maybe}</div>
          <div className="text-sm text-muted-foreground">Maybe</div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Add guest</h2>
        {event ? (
          <form action={addGuest} className="grid gap-3">
            <input name="name" placeholder="Guest name" required className="rounded-md border border-border bg-background px-3 py-2" />
            <input name="contact" placeholder="Contact (optional)" className="rounded-md border border-border bg-background px-3 py-2" />
            <button type="submit" className="btn-arrow w-fit rounded-full px-6 h-10 text-sm">Add guest</button>
          </form>
        ) : (
          <p className="text-muted-foreground">Save the reception details first to add guests.</p>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Guests</h2>
        {guests.length === 0 ? (
          <p className="text-muted-foreground">No guests yet.</p>
        ) : (
          <ul className="grid gap-2">
            {guests.map((g) => (
              <li key={g.id} className="flex items-center justify-between gap-4 rounded-md border border-border p-3">
                <div>
                  <div className="font-medium">{g.name}</div>
                  {g.contact ? <div className="text-sm text-muted-foreground">{g.contact}</div> : null}
                </div>
                <div className="flex items-center gap-2">
                  <form action={setGuestRsvp}>
                    <input type="hidden" name="id" value={g.id} />
                    <select
                      name="rsvp"
                      defaultValue={g.rsvp ?? ""}
                      className="rounded-md border border-border bg-background px-2 py-1"
                    >
                      <option value="">No response</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                      <option value="maybe">Maybe</option>
                    </select>
                    <button type="submit" className="btn-arrow rounded-full px-4 h-8 text-xs">Save</button>
                  </form>
                  <form action={deleteGuest}>
                    <input type="hidden" name="id" value={g.id} />
                    <button type="submit" className="text-sm text-muted-foreground underline">Delete</button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
