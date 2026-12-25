# KhmerWay — Road Safety Companion

Full-stack road safety web app built for Cambodia with **React (Vite)**, **Node.js + Express**, **PostgreSQL (Cloud SQL via Drizzle ORM)**, and **Firebase Authentication**.

## Project Structure

```text
.
├── server.ts                  # Express entrypoint + Vite dev middleware (port 3000)
├── src/
│   ├── App.tsx                # Application shell, views & modal flows
│   ├── main.tsx               # React root entrypoint
│   ├── index.css              # Tailwind CSS v4 styles
│   ├── assets/constants.ts    # Categories, routes, destinations & seed fallback
│   ├── components/            # Reusable UI (Brand, Icon, SafetyMap)
│   ├── hooks/                 # React hooks (useAuth)
│   ├── services/              # Typed frontend API client
│   ├── types/                 # Shared TypeScript interfaces
│   ├── lib/                   # Firebase client & admin initialization
│   ├── middleware/            # Express auth verification middleware
│   ├── db/                    # Drizzle PostgreSQL schema, pool, queries & config
│   └── server/
│       ├── config/            # Runtime & admin config
│       ├── controllers/       # Express route handlers
│       ├── models/            # Input validation & URL sanitization
│       ├── routes/            # REST API routes (/api/*)
│       └── services/          # DTO mapping & business logic
├── db/
│   ├── schema/                # Schema documentation
│   ├── migrations/            # Drizzle migration output & docs
│   └── seeds/seed.sql         # Idempotent sample road hazards
├── .github/workflows/ci.yml   # Typecheck & build workflow
├── docs/architecture.md       # Architecture & API documentation
├── .env.example               # Required environment variables
└── package.json
```

## Scripts
- `npm run dev` — Run Express + Vite middleware on `0.0.0.0:3000`
- `npm run build` — Build frontend bundle to `dist/`
- `npm run lint` — Run TypeScript type checks (`tsc --noEmit`)
- `npm start` — Start production Express server serving `dist/` and `/api/*`
