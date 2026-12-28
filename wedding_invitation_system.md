## Wedding Invitation System (Personal Use)

### 1. Core Features
- **Single Event (Wedding Reception Only)**: For now, only the wedding reception, with details like date, time, location.
- **Guest List Management**: Manage guest details (name, contact info).
- **RSVP Tracking**: Track guest responses (yes/no/maybe) per guest and event-level counts (attending/declined/maybe).

### 2. Tech Stack
- **Frontend**: Next.js, TypeScript, Tailwind CSS, React 19, `@base-ui/react`, Radix/Shadcn primitives.
- **Backend**: Supabase for database (no authentication; personal use only).
- **Email**: Not used for now (no invitation sending).

### 3. Development Plan
1. **Setup Project**: Initialize a Next.js project with TypeScript, Tailwind CSS, and React 19, following the `get-migrated` conventions.
2. **Data Model**: Prisma models for the reception event (date, time, location) and guests (name, contact info), with RSVP (yes/no/maybe) per guest and event-level counts.
3. **Event and Guest Management**: Develop forms to manage the reception event and guest list (single-user, no auth).
4. **RSVP Tracking**: Add functionality to track guest responses and event-level counts.

### 4. Out of Scope for Now
- User accounts and authentication.
- Sending invitations to guests (email).
- Deployment to Vercel.
- Multi-event support, calendar view, notifications, analytics, help center.

We will expand the system later.

### 5. Additional Considerations (deferred)
- Notifications (event reminders, RSVP updates).
- Analytics (event attendance, guest behavior).
- Security hardening and regular updates.
- Help center / support ticket system.

If you need further assistance with any specific part of the plan, feel free to ask!
