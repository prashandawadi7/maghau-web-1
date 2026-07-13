# Deployment Checklist

Run through this before every production deploy, and in full before the first
launch.

## Code quality

- [ ] `npm run type-check` passes with no errors
- [ ] `npm run lint` passes with no errors
- [ ] `npm run build` completes successfully
- [ ] No `console.log` statements left in (search: `grep -rn "console.log" src`)
- [ ] No unresolved internal imports (a broken `@/...` import fails the build,
      so a successful build already confirms this)

## Environment

- [ ] All required env vars set in Vercel for **Production** (see
      [ENVIRONMENT.md](./ENVIRONMENT.md))
- [ ] `NEXT_PUBLIC_SITE_URL` set to `https://maghau.com.np` (not localhost)
- [ ] Supabase migration (`supabase/migrations/0001_init_auth_schema.sql`) has
      been run against the production Supabase project, if auth is going live
- [ ] `MAINTENANCE_MODE` is `false` (or unset) unless intentionally launching in
      maintenance mode

## Domain & HTTPS

- [ ] `maghau.com.np` DNS records point to Vercel
- [ ] Domain shows as "Valid Configuration" in Vercel's Domains panel
- [ ] SSL certificate issued (automatic once DNS resolves — confirm the padlock
      in-browser)
- [ ] `www.maghau.com.np` redirects to the apex domain (or vice versa, whichever
      was configured) rather than 404ing

## SEO

- [ ] `https://maghau.com.np/sitemap.xml` loads and lists real URLs
- [ ] `https://maghau.com.np/robots.txt` loads and references the sitemap
- [ ] Google Search Console property added and verified
      (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` set)
- [ ] Sitemap submitted in Search Console
- [ ] Social share preview looks correct (test the homepage URL in Facebook's
      Sharing Debugger / Twitter's Card Validator)

## Functional smoke test (production URL)

- [ ] Homepage loads, hero/nav/footer render correctly
- [ ] `/dashboard` loads, categories and product rails render
- [ ] A product detail page loads (`/product/<any-slug>`)
- [ ] Add to Cart works, cart badge updates, `/cart` shows the item
- [ ] `/search` returns results for a known product name
- [ ] `/orders` loads (seeded with placeholder order history)
- [ ] Cmd+K / Ctrl+K opens global search from any page
- [ ] 404 page renders correctly for a bogus URL
- [ ] Mobile viewport: bottom nav renders, no horizontal scroll on any page
      checked above

## Security

- [ ] Response headers include CSP, X-Frame-Options, HSTS, etc. (check via
      browser devtools Network tab, or `curl -I https://maghau.com.np`)
- [ ] No secrets committed to the repo (double-check `.env.local` is gitignored
      and was never committed)

## Post-deploy

- [ ] Tag the release in git (e.g. `git tag v1.0.0`)
- [ ] Note the deployment in your team's changelog/status channel
- [ ] Monitor Vercel's deployment logs for the first few minutes after traffic
      starts flowing
