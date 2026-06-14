# zamproject-backend

Hono + Drizzle ORM backend connected to a Supabase Postgres database.

## Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Hono (with `@hono/node-server`)
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL via Supabase (using `postgres` driver)
- **Config**: dotenv

## Project Structure

```
zamproject-backend/
├── src/
│   ├── db/
│   │   ├── index.ts         # Drizzle + postgres connection
│   │   └── schema.ts        # Table definitions (mirrors Supabase exactly)
│   ├── routes/
│   │   └── index.ts         # Route registrations
│   ├── middleware/
│   │   └── index.ts         # CORS + logger middleware
│   └── index.ts             # Hono app entry point
├── .env                     # Real secrets — never committed
├── .env.example             # Template with empty keys
├── .gitignore
├── drizzle.config.ts        # Drizzle Kit config
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

1. Copy `.env.example` to `.env` and fill in your values:
   ```
   cp .env.example .env
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start in dev mode (auto-restarts on changes):
   ```
   npm run dev
   ```

## Environment Variables

| Variable       | Description                                 |
|----------------|---------------------------------------------|
| `DATABASE_URL` | Supabase Postgres connection string          |
| `PORT`         | Port to run the server on (default: 3000)   |

## Scripts

| Command           | Description                          |
|-------------------|--------------------------------------|
| `npm run dev`     | Start dev server with hot reload     |
| `npm run build`   | Compile TypeScript to `dist/`        |
| `npm run start`   | Run compiled server                  |
| `npm run db:push` | Push schema changes to DB (dev only) |
| `npm run db:studio` | Open Drizzle Studio GUI            |

## Database Tables

All 7 tables in the `public` schema are modelled in `src/db/schema.ts`:

- **badges** — Badge definitions tied to membership tiers
- **members** — Registered members (linked to Supabase Auth users)
- **upgrade_requests** — Tier upgrade requests with approval workflow
- **tier_change_history** — Immutable log of every tier change
- **profit_distributions** — Profit sharing records per member/period
- **notifications** — In-app notifications for members
- **event_bookings** — Event bookings with optional guest passes
