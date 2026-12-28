# my-party-planner — Wedding Invitation System Development Plan

Plan to develop the wedding invitation system described in `wedding_invitation_system.md`, as a new standalone app named `my-party-planner`.

## 1. Purpose and References

- Spec: `wedding_invitation_system.md` (features and considerations)
- Prior plan: `plan.md` (earlier plan for a Nimtto.com-style reception invitation system)
- App: `my-party-planner` (new standalone app, located inside the `my-party-planner` folder; `get-migrated/` is a separate app and will not be touched)
- Stack conventions are taken from the separate `get-migrated/` app (Next.js App Router, React 19, TypeScript, Tailwind CSS v4, `@base-ui/react` + shadcn-style UI, Prisma + PostgreSQL, jest + Playwright)

## 2. Feature Scope (from the spec, personal use only)

- Single event: the wedding reception, with date, time, location
- Guest list management: guest details (name, contact info)
- RSVP tracking: guest responses (yes/no/maybe) per guest, event-level counts (attending/declined/maybe)

## 3. Tech Stack (same conventions as `get-migrated`, new standalone app)

- Frontend: Next.js (App Router), React 19, TypeScript, Tailwind CSS v4
- UI primitives: `@base-ui/react` plus shadcn-style components (conventions from `get-migrated`)
- Data: Prisma with PostgreSQL (Supabase Postgres); schema defined in the new app
- Auth: none for now (personal use only; Supabase Auth can be added later)
- Email: not used for now (no invitation sending; Resend can be added later)
- Calendar: not needed for now (single event)
- Tests: jest (unit), `@playwright/test` (e2e)
- Deployment: none for now (personal use; Vercel can be added later)

## 4. Phases

### Phase 1 — Setup project structure
- Follow the `get-migrated` conventions: routing/layouts in `src/app`, feature UI in `src/features/*`, shared UI primitives in `src/components/ui`, `@/*` path alias.
- Install dependencies and generate the Prisma client.

### Phase 2 — Data model
- Prisma models: `Event` (wedding reception: date, time, location) and `Guest` (name, contact info).
- RSVP: per-guest response (yes/no/maybe) and event-level counts (attending/declined/maybe).

### Phase 3 — Event and guest management (single-user, no auth)
- Event form: the wedding reception (date, time, location).
- Guest CRUD: name, contact info.

### Phase 4 — RSVP tracking
- Guest responses (yes/no/maybe); update event-level counts.

### Phase 5 — Testing
- Unit tests (jest) for lib/services and actions.
- Integration tests for the guest/RSVP flow.
- User acceptance testing against the spec checklist.

## 5. Suggested Milestones

- M1: Project setup and data model
- M2: Events and guests
- M3: RSVP tracking and counts
- M4: Testing

## 6. Out of Scope for Now

- User accounts and authentication
- Sending invitations to guests (email)
- Deployment to Vercel
- Multi-event support, calendar view, notifications, analytics, help center

## 7. Resolved Decisions

- Auth: none for now (personal use only).
- Data: Prisma + PostgreSQL (Supabase Postgres).
- Event scope: single wedding reception event.
- RSVP storage: per-guest response with event-level counts.

## 8. Working Rules

- Never commit directly to the `main` branch; create a new branch for changes.
- The new app is separate from `get-migrated`; do not modify `get-migrated`.
