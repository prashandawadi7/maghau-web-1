"use client";

import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { AlertTriangle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

/**
 * Next.js convention: error.tsx is an automatic React error boundary for
 * everything below the root layout. Must be a Client Component. This is
 * effectively MAGHAU's "500 page" — the root layout itself is covered
 * separately by global-error.tsx, since errors thrown in the layout
 * would otherwise crash past this boundary.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Placeholder for real error reporting (e.g. Sentry). Logged to the
    // console for now so errors aren't silently swallowed in dev/prod.
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <Link href="/" className="mb-8 flex items-center gap-2">
        <Image
          src="/brand/maghau-logo-mark.png"
          alt={`${siteConfig.name} logo`}
          width={36}
          height={43}
          className="h-9 w-auto"
        />
        <span className="text-lg font-semibold tracking-tight text-ink">{siteConfig.name}</span>
      </Link>

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
        <AlertTriangle size={28} className="text-red-500" />
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-sm text-sm text-ink-muted">
        We hit an unexpected error. Try again, or head back to the dashboard.
      </p>
      {error.digest && (
        <p className="mt-2 text-xs text-ink-muted">Reference: {error.digest}</p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Try Again</Button>
        <Button href="/dashboard" variant="secondary">
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
