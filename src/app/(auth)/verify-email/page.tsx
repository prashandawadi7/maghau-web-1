"use client";

import { AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/Button";
import { resendVerificationAction } from "@/lib/supabase/actions";
import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleResend() {
    if (!email) {
      setStatus({ success: false, message: "Enter the email you signed up with." });
      return;
    }
    setIsPending(true);
    const result = await resendVerificationAction(email);
    setStatus(result);
    setIsPending(false);
  }

  return (
    <AuthCard
      title="Verify your email"
      subtitle="We sent a verification link to your inbox — click it to activate your account"
    >
      <div className="flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50">
          <MailCheck size={22} className="text-brand-600" />
        </div>

        <p className="mt-4 text-sm text-ink-muted">
          Didn&apos;t get the email? Check your spam folder, or enter your email below to
          resend it.
        </p>

        <label htmlFor="resend-email" className="sr-only">
          Email address
        </label>
        <input
          id="resend-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-4 h-11 w-full rounded-xl border border-border px-4 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
        />

        {status && (
          <p
            role="status"
            className={`mt-3 text-sm ${status.success ? "text-brand-600" : "text-red-600"}`}
          >
            {status.message}
          </p>
        )}

        <Button onClick={handleResend} disabled={isPending} className="mt-5 w-full">
          {isPending ? "Resending..." : "Resend Verification Email"}
        </Button>

        <Link
          href="/login"
          className="mt-6 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          Back to sign in
        </Link>
      </div>
    </AuthCard>
  );
}
