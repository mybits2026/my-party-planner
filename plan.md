## Plan to Create a Personal Wedding Reception Invitation Tool

### 1. Core Features (personal use only)
- **Single Event**: Only the wedding reception, with details like date, time, location. No marriage/reception event types and no multi-event support.
- **Guest List Management**: Manage guest details (names, contact info).
- **RSVP Tracking**: Track guest responses (yes/no/maybe) and event-level counts (attending/declined/maybe).

### 2. Tech Stack
- **Frontend**: Use Next.js, TypeScript, Tailwind, React 19, `@base-ui/react`, Radix/Shadcn primitives.
- **Backend**: Use Supabase for database (no authentication; personal use only).

### 3. Development Steps
- **Setup Project Structure**: Initialize the project with Next.js and set up the required dependencies.
- **Create Data Models**: Define the data model for the reception event and guests.
- **Guest List and RSVP Management**: Develop guest management and RSVP tracking.
- **Testing**: Conduct unit tests, integration tests, and user acceptance testing.

### 4. Out of Scope for Now
- User accounts and authentication.
- Sending invitations to guests (email).
- Deployment to Vercel.
- Multi-event support, monitoring, analytics, help center.

We will expand the system later (accounts, invitations, deployment, multi-event support).

By following this plan, you can build a simple personal tool for the wedding reception. If you need further assistance with any specific part of the plan, feel free to ask!
