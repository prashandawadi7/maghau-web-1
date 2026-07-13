"use server";

import { loginSchema, signupSchema, forgotPasswordSchema, resetPasswordSchema } from "@/schemas/auth";
import { createClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { siteConfig } from "@/config/site";

export interface ActionResult {
  success: boolean;
  message: string;
}

/** Best-effort caller identifier for rate limiting — falls back to a shared bucket if no IP header is present (e.g. local dev), which is acceptably conservative. */
async function getClientIp(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

/**
 * Server Actions for auth mutations. Running these on the server (rather
 * than calling supabase-js directly from the browser) means:
 *  - The Supabase session cookie is set via Next's server cookie APIs,
 *    which client-side calls can't do reliably across all browsers.
 *  - Input is re-validated server-side even though the form already
 *    validated with the same Zod schema client-side — never trust the
 *    client not to be bypassed.
 *  - Next.js's built-in Server Action protections (origin-checked POST,
 *    encrypted action IDs) give CSRF protection for free, without extra
 *    token plumbing.
 */

export async function loginAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const ip = await getClientIp();
  const rateLimit = checkRateLimit(`login:${ip}`, 5, 300); // 5 attempts / 5 min
  if (!rateLimit.allowed) {
    return {
      success: false,
      message: `Too many login attempts. Try again in ${Math.ceil(rateLimit.resetInSeconds / 60)} minute(s).`,
    };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    // Supabase's message is safe to show directly for these known cases;
    // fall back to a generic message for anything unexpected so we never
    // leak internal error detail to the client.
    const known = ["Invalid login credentials", "Email not confirmed"];
    return {
      success: false,
      message: known.includes(error.message)
        ? error.message
        : "Something went wrong. Please try again.",
    };
  }

  redirect("/account");
}

export async function signupAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const ip = await getClientIp();
  const rateLimit = checkRateLimit(`signup:${ip}`, 3, 600); // 3 attempts / 10 min
  if (!rateLimit.allowed) {
    return {
      success: false,
      message: `Too many signup attempts. Try again in ${Math.ceil(rateLimit.resetInSeconds / 60)} minute(s).`,
    };
  }

  const parsed = signupSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      // Picked up by the handle_new_user() trigger — see
      // supabase/migrations/0001_init_auth_schema.sql
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: `${siteConfig.url}/auth/callback`,
    },
  });

  if (error) {
    const known = ["User already registered"];
    return {
      success: false,
      message: known.includes(error.message)
        ? "An account with this email already exists."
        : "Something went wrong. Please try again.",
    };
  }

  return {
    success: true,
    message: "Check your inbox to verify your email before signing in.",
  };
}

export async function forgotPasswordAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${siteConfig.url}/auth/callback?next=/reset-password`,
  });

  // Always return a generic success message regardless of whether the
  // email exists — this prevents account enumeration (an attacker
  // learning which emails are registered by watching for different
  // responses).
  if (error) {
    return { success: false, message: "Something went wrong. Please try again." };
  }

  return {
    success: true,
    message: "If an account exists for that email, a reset link is on its way.",
  };
}

export async function resetPasswordAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const supabase = await createClient();

  // Requires an active recovery session, established by the
  // /auth/callback route after the user clicks the emailed reset link.
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });

  if (error) {
    return { success: false, message: "This reset link may have expired. Request a new one." };
  }

  return { success: true, message: "Password updated. You can now sign in." };
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function resendVerificationAction(email: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${siteConfig.url}/auth/callback` },
  });

  if (error) {
    return { success: false, message: "Couldn't resend right now. Try again shortly." };
  }
  return { success: true, message: "Verification email resent." };
}
