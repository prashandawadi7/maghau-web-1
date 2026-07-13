import { createClient } from "@/lib/supabase/server";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Single callback endpoint for every flow that hands control back to us
 * via a redirect: Google OAuth, "verify your email" links, and "reset
 * your password" links. Supabase appends a `code` param in each case;
 * exchanging it here creates a real server-side session (cookie-based),
 * which is why this must be a Route Handler and not a Client Component.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/account";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // Missing/invalid code, or exchange failed — send them to login with
  // a hint rather than a broken silent redirect.
  return NextResponse.redirect(`${origin}/login?error=auth-callback-failed`);
}
