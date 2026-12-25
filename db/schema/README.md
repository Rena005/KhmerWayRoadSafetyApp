# PostgreSQL Schema

The canonical Drizzle ORM schema lives at `src/db/schema.ts` and is pushed to Cloud SQL for PostgreSQL via `src/db/drizzle.config.ts`.

## Tables
- `users`: Registered accounts synced from Firebase Authentication (`uid` unique key, `email`, `display_name`, `location`, `role`)
- `hazards`: Community road safety reports (`code` unique key, `title`, `location`, `category`, `severity`, `confirmations`, `status`, `x`, `y`, `description`, `notes`, `observed_at`, `accessible`, `evidence_json`, `reporter_id`)
- `hazard_confirmations`: Unique `(hazard_id, user_id)` join table preventing duplicate confirmations per user
- `hazard_comments`: Threaded updates attached to road reports
- `saved_places`: Per-user bookmarked locations
- `user_preferences`: Per-user notification toggles
