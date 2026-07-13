# MAGHAU — Website

Nepal's quick-commerce platform, starting from Bharatpur, Chitwan. This repo is
the **customer-facing website**: marketing site, product catalog, cart, order
tracking, and account experience. The Flutter Customer App, Flutter Rider App,
Admin Dashboard, and standalone backend API are separate future projects — see
[`docs/FUTURE_INTEGRATIONS.md`](./docs/FUTURE_INTEGRATIONS.md) for how this
codebase is shaped to connect to them.

> **Before you treat this as launch-ready:** significant parts of the shopping
> flow (checkout, payment, the real product catalog, merchant/rider onboarding)
> are currently UI-complete but running on placeholder data. Read
> [`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) before announcing a
> real launch.

## Tech Stack

- **Next.js 15** (App Router, Turbopack dev server)
- **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS-first `@theme` config — see `src/app/globals.css`)
- **Framer Motion** for animation
- **Supabase** (auth + Postgres) — optional until configured, see below
- **React Hook Form + Zod** for forms/validation
- **Lucide React** for icons
- **ESLint 9** (flat config) + **Prettier** (with Tailwind class sorting)

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app runs with **zero
required configuration** — every optional integration (Supabase, analytics)
degrades gracefully when its env vars aren't set. See
[`docs/ENVIRONMENT.md`](./docs/ENVIRONMENT.md) for the full variable reference.

## Project Structure

```
maghau-web/
├── .github/workflows/       # CI (type-check, lint, build) on every push/PR
├── docs/                    # Architecture, deployment, and planning docs
├── public/
│   ├── brand/                 # Official logo assets — see brand/README.md
│   └── sw.js                   # Minimal offline-fallback service worker
├── supabase/migrations/     # Postgres schema (profiles, roles, RLS policies)
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/                # login, signup, forgot/reset password, verify email
│   │   ├── (shop)/                # dashboard, product, search, cart, orders,
│   │   │                          # favorites, notifications, account, checkout
│   │   │                          # — share one header/bottom-nav shell (layout.tsx)
│   │   ├── auth/callback/         # OAuth + email-link session exchange
│   │   ├── legal/                  # terms / privacy / refund (placeholder)
│   │   ├── partner/, rider/        # merchant/rider landing + registration (placeholder)
│   │   ├── maintenance/, offline/  # branded fallback pages
│   │   ├── sitemap.ts, robots.ts   # dynamic SEO routes
│   │   └── layout.tsx              # root layout: fonts, providers, analytics, JSON-LD
│   ├── components/
│   │   ├── ui/                     # Design-system primitives (Button, Input, Skeleton...)
│   │   ├── layout/, sections/       # Marketing site chrome and page sections
│   │   ├── dashboard/, product/     # Shopping experience components
│   │   ├── orders/, notifications/  # Order tracking + notification center
│   │   ├── auth/                     # Auth form pieces (AuthCard, GoogleButton...)
│   │   ├── search/                    # Global Cmd+K search palette
│   │   ├── seo/, analytics/           # JSON-LD renderer, analytics scripts
│   │   └── shared/                     # Cross-cutting (illustrations, ComingSoonPage)
│   ├── context/                  # Cart, Favorites, Orders, Addresses, Locale, Search
│   ├── hooks/                     # useAuth, useRecentSearches, useDialogA11y...
│   ├── lib/                        # Framework-agnostic logic: pricing, order-status,
│   │                                # seo, rate-limit, env validation, Supabase clients
│   ├── data/                        # Placeholder content — shaped like future DB tables
│   ├── schemas/                      # Zod validation schemas
│   ├── types/                         # Shared TypeScript types
│   └── middleware.ts                   # Auth gating + maintenance mode
└── docs/DESIGN_SYSTEM.md          # Canonical brand/design reference for every surface
```

Full architectural reasoning lives in [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md)
(brand/UI rules) and [`docs/FUTURE_INTEGRATIONS.md`](./docs/FUTURE_INTEGRATIONS.md)
(how this connects to future apps).

## Development

```bash
npm run dev           # Start dev server (Turbopack, localhost:3000)
npm run type-check    # TypeScript, no emit
npm run lint           # ESLint
npm run lint:fix       # ESLint with autofix
npm run format          # Prettier, writes changes
npm run format:check     # Prettier, check only
```

Run `type-check` and `lint` before pushing — both are enforced in CI (see
`.github/workflows/ci.yml`) and will fail the build if broken.

### Working with Supabase locally

Auth pages (`/login`, `/signup`, etc.) need a real Supabase project to function.
Everything else (dashboard, cart, search, order tracking) works against
placeholder data with no backend at all. To enable auth:

1. Create a project at [supabase.com](https://supabase.com).
2. Run `supabase/migrations/0001_init_auth_schema.sql` against it (SQL editor,
   or `supabase db push` with the CLI).
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in
   `.env.local`.

## Build

```bash
npm run build
npm run start   # serve the production build locally, for a final check
```

`next build` also runs type-checking and linting as part of the build itself
(see `next.config.ts`'s `typescript`/`eslint` blocks — both set to fail the
build on error, not just warn).

## Deployment

Full walkthrough in [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md): deploying to
Vercel, connecting the `maghau.com.np` custom domain, HTTPS (automatic via
Vercel), and post-deploy SEO verification. Pre-flight checklist:
[`docs/DEPLOYMENT_CHECKLIST.md`](./docs/DEPLOYMENT_CHECKLIST.md).

## Environment Variables

Full reference: [`docs/ENVIRONMENT.md`](./docs/ENVIRONMENT.md). Quick summary —
copy `.env.example` to `.env.local` and fill in only what you need:

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Metadata, sitemap, canonical URLs (defaults to localhost) |
| `NEXT_PUBLIC_SUPABASE_URL` / `_ANON_KEY` | Auth pages and any Supabase-backed feature |
| `NEXT_PUBLIC_GA_ID`, `_META_PIXEL_ID`, `_CLARITY_ID` | Analytics (each optional, inert until set) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification |
| `MAINTENANCE_MODE` | Route all traffic to `/maintenance` when `"true"` |

## Troubleshooting

- **`npm install` fails / dependency errors** — confirm Node.js 20+
  (`node --version`); delete `node_modules` and `package-lock.json` and
  reinstall if a lockfile drifted.
- **Auth pages error when submitted** — Supabase env vars aren't set, or the
  migration hasn't been run. Everything else in the app works without them.
- **"Invalid environment variables" at startup** — `src/lib/env.ts` validates
  env var *shape* (e.g. valid URLs) at boot via `src/instrumentation.ts`; the
  console error names the exact variable and problem.
- **Styles look wrong / Tailwind classes not applying** — check
  `src/app/globals.css`'s `@theme` block wasn't edited incorrectly; this is
  Tailwind v4's CSS-first config, not a `tailwind.config.ts` file.
- **A page 404s that you expect to exist** — some routes (`/checkout`,
  `/partner/register`, `/rider/register`) are intentional "coming soon"
  placeholders, not bugs — see
  [`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) for the full list of
  what's real vs. placeholder.
- **Middleware seems to do nothing** — by design, when Supabase env vars are
  unset, `src/middleware.ts` skips all auth/session logic entirely rather than
  crashing the whole app on every request.

## Documentation Index

- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — brand identity, tokens, component rules
- [`docs/ENVIRONMENT.md`](./docs/ENVIRONMENT.md) — every env var, dev vs. production setup
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) — Vercel + custom domain walkthrough
- [`docs/DEPLOYMENT_CHECKLIST.md`](./docs/DEPLOYMENT_CHECKLIST.md) — pre-deploy technical checklist
- [`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) — product readiness, what's real vs. placeholder
- [`docs/NEXT_PHASE.md`](./docs/NEXT_PHASE.md) — recommended development roadmap
- [`docs/FUTURE_INTEGRATIONS.md`](./docs/FUTURE_INTEGRATIONS.md) — how future apps plug in
