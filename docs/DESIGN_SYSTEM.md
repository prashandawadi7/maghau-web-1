# MAGHAU Design System

This is the canonical reference for MAGHAU's brand identity and design system.
Every surface — this website, the customer app, rider app, and admin
dashboard — should derive from this document rather than reinventing tokens
or patterns locally.

**Rule zero:** the logo and brand colors below are locked. Do not redesign,
recolor, re-proportion, or reinterpret them without an explicit request.

---

## Logo

- Master files live in [`public/brand/`](../public/brand/):
  - `maghau-logo-source.png` — original client-supplied file (mockup, kept for reference)
  - `maghau-logo-mark.png` — the mark isolated on a transparent background (use this for UI)
  - `maghau-icon-512.png`, `maghau-icon-192.png`, `apple-touch-icon.png`, `favicon.ico` — padded square variants for icon slots
- Always render the mark exactly as extracted: same shape, color, spacing, and proportions. Never redraw, recolor, skew, or reflow it.
- Minimum clear space around the mark: roughly half the mark's own height on each side.
- Do not place the mark on backgrounds that reduce contrast (e.g., mid-tone greens). White or very light neutral backgrounds only, unless a reversed/white version is produced later.
- **Still needed from the client:** a true vector or clean transparent master (SVG/AI/EPS) for pixel-perfect results at very small sizes and in non-web contexts (print, social templates). Flag this again if it becomes relevant (app store icon, print collateral).

## Color

Defined as CSS variables in [`src/app/globals.css`](../src/app/globals.css) — always reference the token, never hardcode a hex value in a component.

| Token | Hex | Use |
|---|---|---|
| `--color-brand-600` | `#16A34A` | Primary brand green — CTAs, active states, icons, links |
| `--color-brand-50`…`900` | tint/shade ramp | Backgrounds, hover states, subtle accents |
| `--color-surface` | `#FFFFFF` | Page/card background |
| `--color-ink` | `#1F2937` | Primary text |
| `--color-ink-muted` | `#6B7280` | Secondary/supporting text |
| `--color-border` | `#E5E7EB` | Dividers, card borders |

Do not introduce new brand colors (accents, secondary palettes) without explicit approval — extend the existing green ramp first.

**One deliberate, scoped exception:** the site `Footer` and the homepage `InvestorSection` use `--color-ink` (`#1F2937`) as a background instead of white. This is an intentional, contained pattern (matching Stripe/Linear/Vercel-style dark footers) using an *existing* token, not a new color — not a sign the "white background" rule was abandoned elsewhere. Every other surface stays on `--color-surface`.

## Typography

- **Typeface:** Inter, loaded via `next/font` in `src/app/layout.tsx` (no runtime Google Fonts request, no layout shift).
- **Scale:** stick to Tailwind's default type scale (`text-sm` → `text-6xl`); don't introduce arbitrary font sizes.
- **Weights:** `font-medium` for UI labels/buttons, `font-semibold` for headings, `font-normal` for body copy.
- Headings use `tracking-tight`; body copy uses default tracking.

## Spacing & Layout

- All page content sits inside the shared `<Container>` component (`max-w-7xl`, responsive horizontal padding) — don't hand-roll width/padding per section.
- Section vertical rhythm: `py-24` mobile, `py-32` on `sm:` and up. Keep new sections consistent with this unless there's a specific reason to break it.
- Card/element radius: `rounded-xl`/`rounded-2xl` for cards, `rounded-full` for buttons and pills — consistent rounding is part of the "premium, minimal" feel.
- Mobile-first: build the small-screen layout first, then add `sm:`/`lg:` overrides — never the reverse.

## Motion

- Framer Motion only, using the shared variants in [`src/animations/variants.ts`](../src/animations/variants.ts) (`fadeUp`, `fadeIn`, `staggerContainer`, `scaleIn`) so timing/easing stays consistent instead of every component inventing its own.
- Scroll reveals use `whileInView` with `once: true` — animate in, then leave it alone. No looping or ambient motion on content.
- Respect `prefers-reduced-motion` as this system grows — worth revisiting once we have more complex animated sequences than the current fade/stagger patterns.

## Accessibility baseline

- Visible focus states on all interactive elements (`focus-visible:ring-2 focus-visible:ring-brand-600`) — already baked into `<Button>`.
- Sufficient color contrast: body text uses `--color-ink` (#1F2937) on white, which passes AA; don't set body copy in `--color-ink-muted` at small sizes.
- All icons paired with text labels or `aria-label`s (see `Footer`'s social icons, `Navbar`'s mobile toggle).
- Semantic HTML first (`<nav>`, `<header>`, `<footer>`, `<button>`) before reaching for `<div>` + ARIA.

## Reusable components

Before building a new UI pattern, check `src/components/ui/` first:

| Component | Purpose |
|---|---|
| `Button` | All CTAs — `primary` / `secondary` / `ghost` variants, renders `<Link>` or `<button>` automatically based on `href` |
| `Container` | Page max-width + padding wrapper |
| `SectionHeading` | Eyebrow + title + description pattern used atop every section |
| `AccordionItem` | Controlled expand/collapse row (used by FAQ) |

Extend these rather than creating one-off styled elements with duplicated logic.

---

**When in doubt:** favor the existing token/pattern over inventing a new one. If a new pattern is genuinely needed, add it here so the next page (or app) inherits it too.
