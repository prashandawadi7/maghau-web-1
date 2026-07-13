# Recommended Next Development Phase

A prioritized plan for what to build after this website phase, based on what's
placeholder vs. real today (see [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) for
the full inventory).

## Priority 1 — Make the transaction loop real

Everything else is secondary until a customer can actually place and pay for an
order. In order:

1. **Provision production Supabase** and run the existing migration.
2. **Real product catalog** — replace `src/data/products.ts` with a `products`
   table (schema can mirror the existing `Product` type in
   `src/types/product.ts` almost exactly) and swap the data-access functions
   (`getProductBySlug`, etc.) to query Supabase instead of filtering an array.
3. **Real cart persistence** — move `CartContext` from localStorage to a
   `cart_items` table keyed by user, so a cart survives across devices for
   logged-in users (keep localStorage as a guest-cart fallback).
4. **Checkout + payment** — build the actual `/checkout` flow (address
   selection, delivery slot, payment method). For Nepal, eSewa and Khalti are
   the natural first payment integrations; Cash on Delivery can ship first
   since it needs no payment gateway integration at all.
5. **Real order pipeline** — replace `src/lib/orders.ts`'s localStorage-backed
   store with a real `orders` table + status transitions, ideally with Supabase
   Realtime so order tracking updates live instead of only on page refresh.

## Priority 2 — Onboard supply

Quick-commerce is a two-sided marketplace — customers need something to buy.

1. Build the real merchant registration flow (`/partner/register`) — the
   original spec (business info -> store info -> documents -> review) is
   still valid.
2. Build the real rider registration flow (`/rider/register`) similarly.
3. Build a minimal **Admin Dashboard** (separate app) to approve/reject
   merchant and rider applications — this can be extremely bare-bones at
   first (a table + approve/reject buttons) and still unblock supply growth.

## Priority 3 — Rider & fulfillment operations

Once there are approved riders and a real order pipeline:

1. **Rider App** (Flutter, per the original plan) — order assignment, live
   location updates, delivery confirmation. This is what turns
   `RiderCard`'s placeholder data in this codebase into real information.
2. Real-time order assignment logic (which rider gets which order) — starts
   as simple proximity/availability matching, can get smarter later.

## Priority 4 — Customer mobile app

The website's design system and data model are built to be portable (see
`docs/FUTURE_INTEGRATIONS.md` section 5) — a **Flutter Customer App** consuming
the same Supabase backend is the natural next platform once the web
experience's core loop (browse, cart, checkout, track) is proven out.

## Priority 5 — Growth & polish

Lower urgency than the above, but valuable once the core loop works:

- Full i18n coverage (today's Nepali translation covers nav/footer/cart/orders
  as a working example — extend `src/lib/i18n/translations/*.json` to cover
  every page)
- Real customer reviews (the product detail page's `ReviewsSection` is
  currently an honest empty state, not fake reviews — wire it to a real
  `reviews` table once there's real order history to attach reviews to)
- Wallet, coupons, and loyalty features beyond the current UI placeholders
- Expand delivery coverage beyond Bharatpur

## What NOT to prioritize yet

- Don't over-invest in analytics/marketing tooling (GA4, Meta Pixel, Clarity)
  beyond flipping on the env vars — they're already wired up and inert until
  needed.
- Don't build a custom CMS for marketing copy until there's a dedicated
  marketing hire who needs it — a developer editing `src/data/*.ts` files is
  fine at this stage.
- Don't build the Admin Dashboard's full feature set upfront — start with just
  enough to approve merchants/riders and view orders; expand based on what
  operations actually needs day to day.
