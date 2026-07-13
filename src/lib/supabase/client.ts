import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client for use inside Client Components ("use client").
 * Reads the public anon key — safe to expose in the browser bundle;
 * row-level security (RLS) policies in Postgres are what actually
 * enforce data access, not this key.
 *
 * Create a fresh client per call rather than a module-level singleton —
 * this is the pattern @supabase/ssr recommends so auth state stays in
 * sync with cookies across Next.js's mixed server/client rendering.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
