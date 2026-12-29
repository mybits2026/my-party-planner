# my-party-planner

Personal wedding reception planner (single event: the wedding reception), with guest list management and RSVP tracking (yes/no/maybe).

## Features

- Reception details: name, date, time, location (editable via form + server action `saveEvent`)
- Guest list: add/edit/delete guests, set RSVP per guest
- Event-level counts: total / attending / declined / maybe

## Tech stack

- Next.js (App Router) + TypeScript + Tailwind CSS 4
- Prisma 7 (client generated into `src/generated/prisma`) with a PostgreSQL driver adapter (`@prisma/adapter-pg`)
- Database: Supabase Postgres (no auth; personal use only)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

`.env` is gitignored (see `.gitignore`). Fill in the connection strings for your target database.

For the Supabase Postgres instance (host `db.vwnzgayneuylizwtmntg.supabase.co`, port `5432`, database `postgres`, user `postgres`):

```env
DATABASE_URL="postgres://postgres:***@db.vwnzgayneuylizwtmntg.supabase.co:5432/postgres?sslmode=require"
DIRECT_URL="postgres://postgres:***@db.vwnzgayneuylizwtmntg.supabase.co:5432/postgres?sslmode=require"
```

Replace `***` with the Supabase database password.

Alternatively, for a local Docker Postgres (from repo memory):

```env
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres"
DIRECT_URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres"
```

### 3. Push the database schema

```bash
npx prisma db push
```

There are no migration files; `db push` is the source of truth for the schema (`Event`, `Guest`). It reads the datasource URL from `DIRECT_URL` (see `prisma.config.ts`).

### 4. Run the dev server

```bash
npm run dev
```

## Deployment (Vercel)

The Vercel project (team `getmigratedteam`, project `my-party-planner`) must have the same two environment variables set (Vercel dashboard → project → Settings → Environment Variables), since `.env` is not used there:

- `DATABASE_URL` — Supabase connection string (same as in `.env`)
- `DIRECT_URL` — same string

Note: the Vercel dashboard also shows a Prisma Postgres integration (host `db.prisma.io`) — that is a separate database; use the Supabase DB for this app.

## Notes

- The homepage is `force-dynamic` and queries the database on every request, so the DB must be reachable (valid `DATABASE_URL`) or the page returns HTTP 500.
- `prisma.config.ts` reads the datasource URL from `DIRECT_URL`.
