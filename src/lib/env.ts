import { z } from "zod";

/**
 * Validates process.env once at startup (see instrumentation.ts). The
 * goal is a clear, single error message pointing at exactly which env
 * var is missing/malformed — the alternative is a confusing crash three
 * layers deep inside @supabase/ssr or next/font when a value is empty
 * or malformed.
 *
 * Everything here is genuinely optional at this stage of the project
 * (Supabase isn't configured yet, analytics IDs aren't set yet), so
 * this validates *shape* (e.g. "if set, must be a valid URL") rather
 * than *presence* — it should never block `npm run dev` for a fresh
 * clone of the repo.
 */
const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional().or(z.literal("")),
  NEXT_PUBLIC_GA_ID: z.string().optional(),
  NEXT_PUBLIC_META_PIXEL_ID: z.string().optional(),
  NEXT_PUBLIC_CLARITY_ID: z.string().optional(),
  NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: z.string().optional(),
  MAINTENANCE_MODE: z.enum(["true", "false"]).optional(),
});

export function validateEnv() {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    // Fail loudly in the server console at boot — this is the one place
    // a `throw` is the right call, since a malformed env var silently
    // producing wrong behavior later is worse than refusing to start.
    console.error(`\n⚠️  Invalid environment variables:\n${issues}\n`);
    throw new Error("Invalid environment variables. See log above.");
  }

  const partialConfig = [
    result.data.NEXT_PUBLIC_SUPABASE_URL && !result.data.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    !result.data.NEXT_PUBLIC_SUPABASE_URL && result.data.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  ].some(Boolean);

  if (partialConfig) {
    console.warn(
      "⚠️  Only one of NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY is set — Supabase features will stay disabled until both are configured.",
    );
  }
}
