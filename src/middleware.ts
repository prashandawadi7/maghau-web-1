import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Routes that require a signed-in user.
const PROTECTED_PREFIXES = ["/account"];

// Auth pages that a signed-in user shouldn't see again (redirect to account instead).
const AUTH_ONLY_PATHS = ["/login", "/signup", "/forgot-password"];

const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

// Flip via the MAINTENANCE_MODE env var (server-only, not NEXT_PUBLIC_ —
// it should never be readable/toggleable from client code) to route all
// traffic to a single branded maintenance page during planned downtime.
const isMaintenanceMode = process.env.MAINTENANCE_MODE === "true";
const MAINTENANCE_ALLOWED_PATHS = ["/maintenance"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isMaintenanceMode && !MAINTENANCE_ALLOWED_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.rewrite(new URL("/maintenance", request.url));
  }

  // Every route (dashboard, cart, orders, account, ...) passes through
  // this middleware per the matcher below. Without Supabase configured,
  // updateSession() would throw on every single request and take the
  // whole app down — not just gate the auth-only pages. Until real
  // credentials are set, skip session/auth logic entirely so the rest
  // of the app (built against placeholder data) stays browsable.
  if (!isSupabaseConfigured) {
    return NextResponse.next();
  }

  const { supabaseResponse, user } = await updateSession(request);

  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  const isAuthOnly = AUTH_ONLY_PATHS.some((p) => pathname.startsWith(p));

  if (isProtected && !user) {
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (isAuthOnly && user) {
    return NextResponse.redirect(new URL("/account", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static files and images, so the
     * session cookie stays fresh across the whole app without wasting
     * a Supabase call on every asset request.
     */
    "/((?!_next/static|_next/image|favicon.ico|brand/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
