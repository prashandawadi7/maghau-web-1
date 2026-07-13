# Environment Configuration

Every environment variable MAGHAU uses, what it's for, and how to set it up for
local development vs. production. The canonical, always-up-to-date list of variable
*names* lives in [`.env.example`](../.env.example) — this doc explains the *why* and
*how* behind each one.

## Quick start (development)

```bash
cp .env.example .env.local
npm install
npm run dev
```

`.env.local` is gitignored — it's where your real local values go. `.env.example`
stays committed with empty/placeholder values as documentation.

**The app runs with zero configuration.** Every integration below (Supabase,
analytics) is written to no-op gracefully when its env var is unset — see
`src/lib/env.ts` and each integration's own file. You only need to fill in what
you're actively working on.

---

## Variable reference

### Site

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site URL, used in metadata, sitemap, canonical tags, and auth redirect URLs. Defaults to `http://localhost:3000` if unset. Set to `https://maghau.com.np` in Production. |

### Supabase (authentication + database)

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | For auth/DB features | Your Supabase project URL (Project Settings -> API). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For auth/DB features | Supabase's public anon key — safe to expose client-side; Row-Level Security policies (see `supabase/migrations/`) are what actually enforce access control, not this key. |

**Without these set:** auth pages (`/login`, `/signup`, etc.) will error if
submitted, but the rest of the app — dashboard, cart, orders, everything built
against placeholder data — works normally. Middleware (`src/middleware.ts`)
explicitly skips session logic when these are unset, so an unconfigured Supabase
project never takes down the whole site.

**Setup:** create a project at supabase.com, then run the migration in
`supabase/migrations/0001_init_auth_schema.sql` (via the SQL editor or
`supabase db push`) to set up the `profiles` table, roles, and RLS policies before
testing auth flows.

### Analytics (all optional)

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) Pixel ID. |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console's HTML-tag verification code (not a script — rendered as a `<meta>` tag via `metadata.verification.google`). |

Each of these is read by its own component under `src/components/analytics/` and
renders nothing at all if unset — safe to leave blank until you have real IDs.

### Operations

| Variable | Description |
|---|---|
| `MAINTENANCE_MODE` | `"true"` routes all traffic to `/maintenance` via middleware. Deliberately **not** prefixed `NEXT_PUBLIC_` — it must only be readable server-side, never exposed to or toggleable from the browser. |

### Reserved (not yet used)

`NEXT_PUBLIC_API_BASE_URL` and `RESEND_API_KEY` are placeholders for the future
backend API and transactional email — see [`FUTURE_INTEGRATIONS.md`](./FUTURE_INTEGRATIONS.md).

---

## Development environment

1. Node.js 20+ (check with `node --version`).
2. `cp .env.example .env.local`, fill in whatever you're working on (often nothing,
   for pure UI work).
3. `npm install`
4. `npm run dev` — runs on `http://localhost:3000` with Turbopack.
5. Optional: `npm run type-check` and `npm run lint` before committing — these are
   also enforced in CI (see `.github/workflows/ci.yml`).

## Production environment

Environment variables are set in the Vercel dashboard (Project -> Settings ->
Environment Variables), scoped per environment (Production / Preview / Development).
They are **not** read from any committed file in production.

Minimum for a real production launch:

```
NEXT_PUBLIC_SITE_URL=https://maghau.com.np
NEXT_PUBLIC_SUPABASE_URL=<your production Supabase URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your production anon key>
```

Add analytics/verification IDs as they become available — none of them block
launch. See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the full deploy walkthrough.

### Startup validation

`src/instrumentation.ts` runs `validateEnv()` (`src/lib/env.ts`) once when the
server boots, using Zod to check that any *set* variable is well-formed (e.g. a
valid URL) — not that every variable is present, since most are genuinely
optional at this stage. A malformed value fails the boot with a clear message
naming the exact variable, rather than a cryptic error deep inside Supabase or
next/font later.

## Troubleshooting

- **"Invalid environment variables" on startup** — check the console output right
  above the error; it names the specific variable and what's wrong with it
  (usually a malformed URL).
- **Auth pages error when submitted** — `NEXT_PUBLIC_SUPABASE_URL`/`_ANON_KEY`
  aren't set, or the `profiles` table migration hasn't been run yet.
- **Site works locally but analytics scripts don't fire** — expected if the
  relevant `NEXT_PUBLIC_*` analytics var isn't set; these are opt-in by design.
- **Changed an env var on Vercel but nothing changed** — env var changes require
  a redeploy to take effect (they're inlined at build time for `NEXT_PUBLIC_*`
  vars, and Edge Middleware picks up server-only vars on redeploy too).
