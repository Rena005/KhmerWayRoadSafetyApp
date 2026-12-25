# Migrations

Schema migrations are managed with **Drizzle Kit** configured in `src/db/drizzle.config.ts` and output to `db/migrations/`.

## Apply Schema Changes
- AI Studio Cloud SQL uses `npx drizzle-kit push --config=src/db/drizzle.config.ts --force` (automatically invoked via the Cloud SQL `UpdateSchema` action).
- Verify applied tables via `information_schema.columns`.
