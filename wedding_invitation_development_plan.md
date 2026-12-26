# my-party-planner — Wedding Invitation System Development Plan

Plan to develop the wedding invitation system described in `wedding_invitation_system.md`, as a new standalone app named `my-party-planner`.

## 1. Purpose and References

- Spec: `wedding_invitation_system.md` (features and considerations)
- Prior plan: `plan.md` (earlier plan for a Nimtto.com-style reception invitation system)
- App: `my-party-planner` (new standalone app; `get-migrated/` is a separate app and will not be touched)
- Stack conventions are taken from the separate `get-migrated/` app (Next.js App Router, React 19, TypeScript, Tailwind CSS v4, `@base-ui/react` + shadcn-style UI, Prisma + PostgreSQL, Resend email, react-day-picker, jest + Playwright)

## 2. Feature Scope (from the spec)

- User accounts (create and manage account)
- Event creation: marriage and reception parties, with date, time, location, guest list
- Invitation management: send and manage invitations to guests
- RSVP tracking: guest responses (yes/no/maybe) per event
- Guest list management: guest details (name, contact info, RSVP status)
- Event calendar: calendar view of upcoming events

## 3. Tech Stack (same conventions as `get-migrated`, new standalone app)

- Frontend: Next.js (App Router), React 19, TypeScript, Tailwind CSS v4
- UI primitives: `@base-ui/react` plus shadcn-style components (conventions from `get-migrated`)
- Data/auth: Prisma with PostgreSQL (Supabase Postgres); schema defined in the new app
- Auth: basic authentication for now (per `plan.md`); Supabase Auth can replace it later
- Email: Resend via an email service module (convention from `get-migrated`)
- Calendar: `react-day-picker` (convention from `get-migrated`)
- Tests: jest (unit), `@playwright/test` (e2e), user acceptance testing
- Deployment: Vercel

## 4. Phases

### Phase 1 — Foundation and data model
- Add Prisma models: `User`, `Event`, `Guest`, `Invitation`, and a separate `Rsvp` model linked to events and guests.
- Create migrations and verify the database connection.
- Set up environment variables (database, Resend, app secrets).

### Phase 2 — User accounts
- Register/login (basic auth for now), session handling.
- Protect event, guest, invitation, and RSVP routes.

### Phase 3 — Event creation
- Event form: name, type (marriage/reception), date, time, location.
- Event CRUD for the logged-in user.

### Phase 4 — Guest list management
- Guest CRUD: name, contact info (email/phone), event assignment.
- Track RSVPs per guest/event via the `Rsvp` model.

### Phase 5 — Invitations and RSVP tracking
- Create one invitation per event (invitation granularity is per event).
- Send invitations via the email service (Resend).
- Guest responds yes/no/maybe via the `Rsvp` model; update event-level counts (attending/declined/maybe).

### Phase 6 — Event calendar
- Calendar view of upcoming events (`react-day-picker`) with navigation between months.

### Phase 7 — Testing
- Unit tests (jest) for lib/services and actions.
- Integration tests for the invitation/RSVP flow.
- User acceptance testing against the spec checklist.

### Phase 8 — Deployment
- Deploy to Vercel; verify production build, env vars, and email sending in production.

### Phase 9 — Post-launch
- Notifications (event reminders, RSVP updates).
- Analytics (event attendance, guest behavior).
- Security hardening and regular updates; help center / support ticket system.

## 5. Suggested Milestones

- M1: Data model and migrations
- M2: Auth and user accounts
- M3: Events
- M4: Guests + RSVP tracking
- M5: Invitations + email sending + calendar
- M6: Testing + deployment

## 6. Resolved Decisions

- Auth: basic authentication for now (Supabase Auth can replace it later).
- RSVP storage: separate `Rsvp` model linked to events and guests.
- Invitation granularity: per event (one invitation per event).

## 7. Working Rules

- Never commit directly to the `main` branch; create a new branch for changes.
- The new app is separate from `get-migrated`; do not modify `get-migrated`.
