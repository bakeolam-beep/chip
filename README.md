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