# Deployment Guide

How to deploy MAGHAU to production on Vercel with the custom domain
`maghau.com.np`.

## 1. Prerequisites

- A [Vercel](https://vercel.com) account, with the project's GitHub repo connected
- A Supabase project (once auth/database features are wired up — see [ENVIRONMENT.md](./ENVIRONMENT.md))
- Ownership of the `maghau.com.np` domain, with access to its DNS settings

## 2. Import the project into Vercel

1. **Add New Project** in the Vercel dashboard → import the `maghau-web` GitHub repo.
2. Vercel auto-detects Next.js — the defaults it infers match [`vercel.json`](../vercel.json) in this repo (build command `npm run build`, install command `npm ci`). No manual override needed.
3. Add environment variables (Project → Settings → Environment Variables) before the first deploy — see the full list in [ENVIRONMENT.md](./ENVIRONMENT.md). At minimum, set `NEXT_PUBLIC_SITE_URL` to `https://maghau.com.np` for Production, and to the Vercel-provided preview URL pattern for Preview deployments.
4. Deploy. Vercel builds on every push to `main` (Production) and every PR (Preview).

## 3. Connect the custom domain

1. Project → Settings → Domains → **Add** → enter `maghau.com.np` (and `www.maghau.com.np` if you want the `www` variant redirected).
2. Vercel shows the DNS records to add. Typically:
   - `A` record for the apex domain (`maghau.com.np`) → Vercel's IP, **or**
   - `CNAME` for `www.maghau.com.np` → `cname.vercel-dns.com`
   Follow whichever Vercel displays for your exact setup — apex-domain handling varies by registrar.
3. Add these records at your domain registrar's DNS panel.
4. Wait for DNS propagation (usually minutes, can take up to 24–48 hours). Vercel auto-provisions and renews an SSL certificate via Let's Encrypt once the domain resolves — **HTTPS is automatic**, no manual certificate management needed.
5. Set `NEXT_PUBLIC_SITE_URL=https://maghau.com.np` in Production environment variables once the domain is live, and redeploy so metadata/sitemap/OG tags pick it up.

## 4. Build settings reference

| Setting | Value |
|---|---|
| Framework Preset | Next.js |
| Build Command | `npm run build` |
| Install Command | `npm ci` |
| Output Directory | (default — Vercel handles Next.js output automatically) |
| Node.js Version | 20.x |

## 5. Production optimizations already in place

- **Security headers & CSP** — set in [`next.config.ts`](../next.config.ts), applied to every route automatically on Vercel.
- **Image optimization** — `next/image` is used throughout; Vercel's Image Optimization API handles resizing/format conversion at the edge with no extra config.
- **Static generation** — the marketing homepage, product pages (`generateStaticParams`), and category pages are statically generated at build time where possible; Vercel serves these from its CDN.
- **Sitemap & robots.txt** — generated dynamically at `/sitemap.xml` and `/robots.txt` (see [`src/app/sitemap.ts`](../src/app/sitemap.ts) and [`robots.ts`](../src/app/robots.ts)), revalidated hourly.
- **Analytics** — inert until you set the relevant env vars (see [ENVIRONMENT.md](./ENVIRONMENT.md)); no extra Vercel configuration needed beyond that.

## 6. SEO verification after launch

1. **Google Search Console**: add the `maghau.com.np` property, verify via the HTML tag method — set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the code Google gives you and redeploy (this is wired into `metadata.verification.google` in [`src/app/layout.tsx`](../src/app/layout.tsx)).
2. Submit `https://maghau.com.np/sitemap.xml` in Search Console once verified.
3. Confirm `https://maghau.com.np/robots.txt` resolves and correctly references the sitemap.
4. Spot-check social share previews (Open Graph/Twitter Card) using Facebook's Sharing Debugger and Twitter's Card Validator — the dynamic OG image at [`src/app/opengraph-image.tsx`](../src/app/opengraph-image.tsx) should render automatically.

## 7. Maintenance mode

To take the site down for planned maintenance without a code change:

1. In Vercel: Project → Settings → Environment Variables → set `MAINTENANCE_MODE=true` for Production.
2. Redeploy (or use Vercel's "Redeploy" button — no rebuild of code needed, just the env var picking up on the next deploy/restart, since middleware reads it at request time... note: env var changes on Vercel require a redeploy to take effect for Edge Middleware).
3. All traffic will be rewritten to the branded `/maintenance` page (see [`src/middleware.ts`](../src/middleware.ts)) except that page itself.
4. Set it back to `false` and redeploy when maintenance is complete.

## 8. Rollback

Vercel keeps every deployment. If a release has an issue, go to the Deployments tab and **Promote to Production** on the last known-good deployment — this is instant and doesn't require a new build.
