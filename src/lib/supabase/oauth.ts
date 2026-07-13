"use client";

import { createClient } from "@/lib/supabase/client";
import { siteConfig } from "@/config/site";

/**
 * Triggers Supabase's OAuth redirect flow. This has to run client-side
 * (unlike the other auth actions) because it performs a full-page
 * redirect to Google's consent screen — there's no server-side
 * equivalent. The callback is handled by src/app/auth/callback/route.ts,
 * which exchanges the returned code for a session.
 */
export async function signInWithGoogle(redirectTo?: string) {
  const supabase = createClient();
  const callbackUrl = new URL("/auth/callback", siteConfig.url);
  if (redirectTo) callbackUrl.searchParams.set("next", redirectTo);

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: callbackUrl.toString(),
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  });

  if (error) {
    throw new Error("Couldn't start Google sign-in. Please try again.");
  }
}
