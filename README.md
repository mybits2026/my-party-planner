# my-party-planner

Personal wedding reception planner (single event: the wedding reception), with guest list management and RSVP tracking (yes/no/maybe).

## Features

- Reception details: name, date, time, location (editable via form + server action `saveEvent`)
- Guest list: add/edit/delete guests, set RSVP per guest
- Event-level counts: total / attending / declined / maybe

## Shareable invitation page

`public/wedding-invitation.html` contains a self-contained wedding invitation page (crimson/gold ornate theme, palace-doors opening ceremony, hero with couple names/AD-BS dates/countdown, "Our Story", "Program Schedule", RSVP & Wishes form, live Guest Blessings wall, host dashboard modal). It is served by the app at [`/invitation`](http://localhost:3000/invitation) via a rewrite in `next.config.ts`. Friends/family can open the page, fill in the RSVP form (name, number of guests, ceremonies, meal preference, blessing), and see their blessing appear in the Guest Blessings wall (stored in localStorage per visitor). The homepage links to it ("Shareable invitation page").

## Tech Stack

- Next.js (App Router) + TypeScript + Tailwind CSS 4
- Prisma 7 (client generated into `src/generated/prisma`) with a PostgreSQL driver adapter (`@prisma/adapter-pg`)
- Database: Supabase Postgres (no auth; personal use only)

## Local development

This project uses Next.js and Supabase for local development. Follow these steps to get your environment set up.

### Prerequisites

1. **Node.js**: Make sure you have Node.js (which includes npm) installed.
2. **Docker**: You must have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
3. **Supabase CLI**: Install the command-line interface:
   - macOS / Linux (Homebrew): `brew install supabase/tap/supabase`
   - Windows (Scoop): `scoop bucket add supabase` then `scoop install supabase`

### Step-by-Step Guide

**1. Start the Supabase Services**

```bash
supabase start
```

**2. Configure Your Environment File**

Copy the example file:

```bash
cp .env.example .env
```

The `.env.example` contains the local connection strings (Supabase local stack on `127.0.0.1:54322`).

**3. Install Dependencies**

```bash
npm install
```

**4. Run Database Migrations**

```bash
npx prisma migrate dev
```

**5. Run the Application**

```bash
npm run dev
```

You can now view your local instance of the application by opening **http://localhost:3000** in your web browser.

## Deployment on Vercel

`.env` is local-only. In the Vercel project (team `getmigratedteam`, project `my-party-planner`) set the same two environment variables to the Supabase pooler connection strings:

```env
DATABASE_URL="postgresql://postgres.***@aws-1-ap-northeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.***@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres"
```

Replace `***` with the Supabase database password.

The build command applies pending migrations (`prisma migrate deploy`) automatically, so preview and prod get the schema without manual steps.

Note: the Vercel dashboard also shows a Prisma Postgres integration (host `db.prisma.io`) — that is a separate database; use the Supabase DB for this app.

## Notes

- The homepage is `force-dynamic` and queries the database on every request, so the DB must be reachable (valid `DATABASE_URL`) or the page returns HTTP 500.
- `prisma.config.ts` reads the datasource URL from `DIRECT_URL`.
