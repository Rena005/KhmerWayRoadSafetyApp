# KhmerWay Architecture

KhmerWay runs as a single full-stack Node.js process (`server.ts`) hosting both the Express REST API (`/api/*`) and the React + Vite frontend on port `3000`.

## Stack
- **Frontend**: React 19, Vite 8, Tailwind CSS v4 (`src/App.tsx`, `src/components/`, `src/assets/`, `src/types/`, `src/services/api.ts`, `src/hooks/useAuth.ts`, `src/lib/firebase.ts`)
- **Backend**: Node.js + Express (`server.ts`, `src/server/{config,controllers,models,routes,services}`, `src/middleware/auth.ts`, `src/lib/firebase-admin.ts`)
- **Database**: Cloud SQL for PostgreSQL managed via Drizzle ORM (`src/db/{schema,index,queries,drizzle.config}.ts`, reference SQL in `db/`)
- **Auth**: Firebase Authentication (Google sign-in) verified server-side with `firebase-admin` ID token verification

## API Endpoints
| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | Server liveness check |
| GET | `/api/hazards` | Optional | List all road hazards |
| POST | `/api/hazards` | Required | Submit a new road hazard report |
| POST | `/api/hazards/:id/confirm` | Required | Confirm a hazard (deduplicated per user) |
| PATCH | `/api/hazards/:id/status` | Required | Update status (`Reject` requires admin role) |
| GET | `/api/hazards/:id/comments` | Public | Fetch comments for a report |
| POST | `/api/hazards/:id/comments` | Required | Post a community comment |
| GET | `/api/me` | Required | Sync & fetch profile, preferences, saved places |
| PUT | `/api/me` | Required | Update profile display name, email, location |
| PUT | `/api/me/preferences` | Required | Update notification preferences |
| GET | `/api/saved-places` | Required | List saved places |
| POST | `/api/saved-places` | Required | Add a saved place |
| DELETE | `/api/saved-places/:id` | Required | Delete a saved place |
