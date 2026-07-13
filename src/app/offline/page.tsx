import Link from "next/link";
import { siteConfig } from "@/config/site";
import { WifiOff } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "You're Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <Image
        src="/brand/maghau-logo-mark.png"
        alt={`${siteConfig.name} logo`}
        width={36}
        height={43}
        className="mb-8 h-9 w-auto"
      />

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
        <WifiOff size={28} className="text-brand-600" />
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        You&apos;re offline
      </h1>
      <p className="mt-3 max-w-sm text-sm text-ink-muted">
        Check your internet connection. Anything already loaded — like your cart — is
        still saved on this device.
      </p>

      {/* Plain anchor, not next/link — a real reload is what actually
          retries the network request here. */}
      <Link
  href="/"
  className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-brand-600 px-6 text-sm font-medium text-white transition-colors hover:bg-brand-700"
>
  Try Again
</Link>
    </div>
  );
}
