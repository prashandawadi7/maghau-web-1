# Launch Checklist

This is a **product** checklist, distinct from [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)'s
technical one. Read this before treating the site as ready for real customers —
several features are UI-complete but running on placeholder data, not a live backend.

## What's real and launch-ready today

- [x] Marketing homepage, brand identity, responsive layout
- [x] Product browsing, search, categories (placeholder catalog — see below)
- [x] Cart, favorites, order history/tracking UI (client-side state, not yet backed
      by a database)
- [x] Auth pages (login/signup/password reset) — **functional once Supabase is
      configured** (see [ENVIRONMENT.md](./ENVIRONMENT.md))
- [x] SEO infrastructure (sitemap, robots.txt, structured data, OG images)
- [x] Security headers, rate-limiting on auth actions, error/offline/maintenance
      pages
- [x] i18n architecture (English/Nepali) — a subset of copy is translated as a
      working example, not the full site yet

## What must happen before this is a *real* launch (not just a live URL)

- [ ] **Real product catalog** — `src/data/products.ts` is placeholder data (~20
      items). Replace with a real `products` table and real inventory before
      accepting real orders.
- [ ] **Real checkout & payment** — the `/checkout` route is currently a "coming
      soon" placeholder (see `docs/FUTURE_INTEGRATIONS.md`). No payment provider
      is integrated. **Do not announce the ability to actually order and pay
      until this exists.**
- [ ] **Real order backend** — orders currently live in the browser's
      localStorage (see `src/lib/orders.ts`), seeded with fictional sample
      orders. There is no real order pipeline to a store or rider yet.
- [ ] **Merchant & rider onboarding** — `/partner` and `/rider` are placeholder
      pages; the actual multi-step application forms aren't built. If you need
      to onboard real merchants/riders before the full website relaunch, that
      needs a separate short-term plan (even a Google Form would unblock this).
- [ ] **Legal pages** — Terms of Service, Privacy Policy, and Refund Policy
      (`/legal/*`) are placeholders. These need real legal review before
      accepting real customers, especially anything involving payment.
- [ ] **Supabase production project** — provisioned, migrated, and tested (not
      just the local/dev instance).
- [ ] **Real contact details** — `src/config/site.ts` and the Footer contain
      placeholder phone/email (`+977 1XX-XXXXXX`, `hello@maghau.com`) — confirm
      these are real, monitored channels before launch.
- [ ] **Social accounts** — `siteConfig.links` (Facebook/Instagram/LinkedIn) are
      currently empty; either create the accounts or the Footer's social icons
      should stay inert.

## Recommended launch sequencing

Given the above, a realistic path is a **soft/limited launch** rather than a
big-bang one:

1. **Phase A — content & credibility site** (ready now): deploy as-is as a
   marketing + "coming soon" presence, with real contact info and legal
   pages, to start building an audience and taking merchant/rider interest
   (even manually, e.g. via the email/phone in the Footer) before the app is
   transactional.
2. **Phase B — real catalog + checkout**: connect Supabase, build real payment
   integration, replace placeholder product/order data. This is the point at
   which "add to cart" becomes a real purchase.
3. **Phase C — merchant/rider onboarding**: build the actual application flows,
   start onboarding real partner stores and riders.

See [`NEXT_PHASE.md`](./NEXT_PHASE.md) for the detailed development plan behind
this sequencing.
