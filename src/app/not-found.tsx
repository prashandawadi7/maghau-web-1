import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { SearchX } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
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

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
        <SearchX size={28} className="text-brand-600" />
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-sm text-ink-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/dashboard">Go to Dashboard</Button>
        <Button href="/" variant="secondary">
          Back to Home
        </Button>
      </div>
    </div>
  );
}
