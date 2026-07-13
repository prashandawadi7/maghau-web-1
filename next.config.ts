import type { NextConfig } from "next";

/**
 * Content-Security-Policy, built as an array so each directive's
 * reasoning is visible instead of one dense string. Notes on the
 * looser bits:
 *  - 'unsafe-inline' on script-src is required because Next.js injects
 *    small inline bootstrap scripts and our analytics snippets
 *    (components/analytics/*) are inline <Script> tags. Tightening this
 *    to a nonce-based policy is the natural next step once analytics
 *    scripts are finalized — flagged here rather than silently shipped
 *    as "done."
 *  - connect-src includes Supabase's domain pattern and the analytics
 *    endpoints those scripts call out to.
 */
const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net https://www.clarity.ms",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://www.clarity.ms",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
];

const securityHeaders = [
  { key: "Content-Security-Policy", value: cspDirectives.join("; ") },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self)",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  // Produces optimized, minimal output — good default for containerized deploys later.
  reactStrictMode: true,

  images: {
    // Remote patterns will be added here once we wire up a CDN / CMS for
    // product & marketing images (e.g. Cloudinary, S3, or a headless CMS).
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
  },

  // Keeps type errors and lint errors from silently passing in CI builds.
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },

  async headers() {
    return [
      {
        // Applies to every route, including static assets — cheap and
        // there's no route here that should be framed or MIME-sniffed.
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
