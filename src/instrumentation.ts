/**
 * Next.js calls `register()` once, on server startup, before the first
 * request is handled — the standard place to run one-time validation
 * like confirming env vars are well-formed. Guarded to the Node.js
 * runtime since this shouldn't run in the Edge runtime or the browser.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { validateEnv } = await import("@/lib/env");
    validateEnv();
  }
}
