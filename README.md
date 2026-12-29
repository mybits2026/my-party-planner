# my-party-planner

Personal wedding reception planner (single event: the wedding reception), with guest list management and RSVP tracking (yes/no/maybe).

## Features

- Reception details: name, date, time, location (editable via form + server action `saveEvent`)
- Guest list: add/edit/delete guests, set RSVP per guest
- Event-level counts: total / attending / declined / maybe

## Tech stack

- Next.js (App Router) + TypeScript + Tailwind CSS 4
- Prisma 7 (client generated into `src/generated/prisma`) with a PostgreSQL driver adapter (`@prisma/adapter-pg`)
- Database: PostgreSQL (Supabase for the Vercel deployment; a shared local Docker Postgres for local dev)

## Local development (shared local Postgres)

This app and the get-migrated app share the same local Postgres instance (Docker, port `54322`).

### 1. Start the local Postgres (one instance, shared)

```bash
docker run -d --name local-postgres -p 54322:5432 -e POSTGRES_PASSWORD=postgres -e POSTGRES_USER=postgres postgres:16-alpine
```

If the shared local Postgres is already running (for example, because the get-migrated app uses it), skip this step.

### 2. Configure `.env`

`.env` is gitignored. For local development, use the shared local Postgres:

```env
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres"
DIRECT_URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres"
```

### 3. Install dependencies

```bash
npm install
```

### 4. Push the database schema

```bash
npx prisma db push
```

There are no migration files; `db push` is the source of truth for the schema (`Event`, `Guest`). It reads the datasource URL from `DIRECT_URL` (see `prisma.config.ts`).

### 5. Run the dev server

```bash
npm run dev
```

## Deployment on Vercel

`.env` is local-only. In the Vercel project (team `getmigratedteam`, project `my-party-planner`) set the same two environment variables to the Supabase connection strings:

```env
DATABASE_URL="postgres://postgres:***@db.vwnzgayneuylizwtmntg.supabase.co:5432/postgres?sslmode=require"
DIRECT_URL="postgres://postgres:***@db.vwnzgayneuylizwtmntg.supabase.co:5432/postgres?sslmode=require"
```

Replace `***` with the Supabase database password.

Note: the Vercel dashboard also shows a Prisma Postgres integration (host `db.prisma.io`) — that is a separate database; use the Supabase DB for this app.

## Notes

- The homepage is `force-dynamic` and queries the database on every request, so the DB must be reachable (valid `DATABASE_URL`) or the page returns HTTP 500.
- `prisma.config.ts` reads the datasource URL from `DIRECT_URL`.
