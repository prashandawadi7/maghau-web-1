# Future Integrations

Integration points this codebase is already shaped for, but does **not** build —
the Flutter Customer App, Flutter Rider App, Admin Dashboard, and standalone
backend APIs are separate future projects. This doc exists so whoever builds
them knows exactly where to plug in.

## 1. Shared Supabase backend

All four future apps (this website, Customer App, Rider App, Admin Dashboard) are
expected to share **one Supabase project** — one Postgres database, one auth
system, one set of RLS policies — rather than each having its own backend. This
website already establishes:

- **Schema**: `supabase/migrations/0001_init_auth_schema.sql` — the `profiles`
  table and `user_role` enum (`customer | rider | merchant | admin`). Every future
  app reads/writes against this same schema; new tables (orders, products, stores,
  deliveries) should live in new migration files in the same folder, numbered
  sequentially.
- **Roles**: `src/types/index.ts`'s `UserRole` type is the single source of truth
  for the four roles. The Rider App and Admin Dashboard will gate access based on
  `profiles.role`, same as this site's RLS policies already do.
- **Auth**: Supabase Auth (email/password + Google OAuth today, phone number
  structured for later — see `src/schemas/auth.ts`'s `phoneSchema`) is the shared
  identity provider. A user who signs up here can, in principle, sign into the
  Rider or Admin apps with the same credentials once their role is provisioned.

## 2. Data layer — swap points, not rewrites

Every placeholder data source in this codebase (`src/data/*.ts`) is deliberately
shaped like the real table it will eventually be replaced by:

| Placeholder file | Becomes | Consumed via |
|---|---|---|
| `data/products.ts` | `products` table | `getProductBySlug`, `getProductsByTag`, etc. — same function signatures, swap the implementation from array-filtering to a Supabase query |
| `data/orders.ts` + `lib/orders.ts` | `orders` table + realtime subscriptions | `OrdersContext` — already isolates all read/write behind `getAllOrders`, `cancelOrder`, `rateOrder` |
| `context/CartContext.tsx` | `cart_items` table (or stay client-side) | `useCart()` — the hook's public API doesn't change if the persistence layer moves from localStorage to Supabase |
| `context/AddressContext.tsx` | `addresses` table | Same pattern — CRUD functions, not raw storage calls, are what components use |
| `data/notifications.ts` | `notifications` table + Supabase Realtime | `NotificationsContext` |

**The pattern throughout:** components never touch `localStorage` or the raw
array data directly — they go through a context or a function with a stable
signature. Replacing the backend is a change to *one file per domain*, not a
site-wide refactor.

## 3. Backend API surface (for the Flutter apps)

The Flutter Customer and Rider apps won't reuse this Next.js codebase, but they
need the same data. Two options, either compatible with what's here:

- **Direct Supabase client** (simplest): Flutter apps use `supabase_flutter` and
  talk to the same Postgres database directly, governed by the same RLS policies
  already defined in the migration file. No custom API layer needed for basic
  CRUD.
- **REST/GraphQL API layer** (if business logic needs to be centralized, e.g.
  order-total calculation, coupon validation): the logic already lives in
  framework-agnostic, backend-portable functions —
  `src/lib/pricing.ts` (`calculatePricing`), `src/data/coupons.ts`
  (`validateCoupon`), `src/lib/order-status.ts` (`isCancellable`, status
  transitions). These have no Next.js or React dependency and can be lifted
  directly into a Supabase Edge Function or a separate API service without
  rewriting the business rules.

`NEXT_PUBLIC_API_BASE_URL` is reserved in `.env.example` for whichever direction
is chosen.

## 4. Admin Dashboard

Expected to be a separate Next.js (or other) app, sharing the Supabase project
and the `admin` role. Natural starting points already in this codebase:

- `types/checkout.ts`'s `Order`, `OrderStatus`, and `OrderStatusEvent` types —
  an admin order-management view is the same data shape as this site's
  `/orders` pages, just with write access to advance `status` instead of a
  read-only customer view.
- `lib/order-status.ts`'s `ORDER_STEPS` — the same 7-stage pipeline an admin
  dashboard would move orders through.
- `data/riders.ts`'s `Rider` type — a real admin dashboard would manage this as
  a table (rider roster, assignment), not a static array.
- The `is_admin()` Postgres function already defined in the migration file is
  ready to gate admin-only RLS policies for any new tables.

## 5. Design system portability

`docs/DESIGN_SYSTEM.md` (tokens, spacing, motion rules) is written to apply to
"every surface — this website, the customer app, rider app, and admin
dashboard," not just this repo. The Flutter apps won't use Tailwind, but the
underlying tokens (colors, spacing scale, radius scale in
`src/app/globals.css`'s `@theme` block) translate directly into a Flutter
`ThemeData`/`ColorScheme` — same hex values, same spacing rhythm, so the brand
stays consistent across platforms without re-deriving it.

## 6. What's intentionally not started

To be explicit about scope: no Flutter project, no Admin Dashboard project, and
no standalone backend service exist yet anywhere in or alongside this
repository. This document is a map for building them, not a partial
implementation of them.
