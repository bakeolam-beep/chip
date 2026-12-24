# CHIP — Community Health Intelligence Platform

A monorepo for the Community Health Intelligence Platform, supporting three interfaces:

- **CHW Mobile** — Community Health Worker field app (Ionic React + Capacitor)
- **Case & Referral Ops** — Operational dashboard (Next.js)
- **Programme Management** — Administrative API (NestJS)

## Stack

- **Language**: TypeScript (strict mode)
- **Package Manager**: pnpm 9.15.0
- **Mobile**: Ionic React + Capacitor
- **Dashboard**: Next.js (App Router)
- **API**: NestJS
- **Database**: PostgreSQL 16 + PostGIS 3.4

## Getting Started

```bash
pnpm install
```

See [docs/](docs/) for architecture, API, database, product, clinical governance, and security documentation.

## Workspace Packages

- @chip/mobile — CHW mobile app (Ionic React + Capacitor). Placeholder.
- @chip/dashboard — Case & Referral Ops and Programme Management (Next.js). Placeholder.
- @chip/api — NestJS API. Placeholder.
- @chip/contracts — Shared TypeScript types.
- @chip/domain — Business logic and sync semantics. Placeholder.
- @chip/validation — Zod schemas.
- @chip/design-tokens — Design tokens and Tailwind config from UI mockups.
- @chip/api-client — Typed API client. Placeholder.
- @chip/utilities — Shared helpers.

## Database migrations

Database migrations are stored in `infrastructure/database/migrations/` as raw `.sql` files and applied via:

```bash
pnpm --filter @chip/api db:migrate
```

Migrations are idempotent and tracked in a `_migrations` table, so running them twice is safe. The migration runner is `apps/api/src/scripts/migrate.ts`.

- `0001_extensions.sql` — enables `uuid-ossp` and `postgis` extensions.
- `0002_identity_tenancy.sql` — creates enums (`org_type`, `org_status`, `programme_status`, `user_role`, `user_status`) and tables (`organisations`, `programmes`, `lgas`, `wards`, `communities`, `users`, `user_assignments`) with indexes.

## Auth (Milestone 1, in progress)

The API exposes authentication endpoints under `/auth`:

- `POST /auth/login` — validates email/password against the `users` table and returns a JWT `access_token`.
- `GET /auth/me` — requires a valid Bearer JWT (verified by `JwtGuard`) and returns the current user's identity (`JwtUser`).

Configuration:

- `JWT_SECRET` — required signing secret (see `.env.example`).
- `JWT_EXPIRES_IN` — token expiry, defaults to `1h`.

Validation is handled by `ZodValidationPipe` plus zod schemas in `@chip/validation` (`loginSchema` / `loginRequestSchema`). Auth types live in `@chip/contracts` (`Login`, `LoginResponse`, `MeResponse`, `UserAssignment`, `Lga`, `Ward`, `Community`).

Scoped endpoints (WP-6) are not part of this milestone.