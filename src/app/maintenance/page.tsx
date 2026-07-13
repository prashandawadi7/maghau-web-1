import { siteConfig } from "@/config/site";
import { Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Down for Maintenance",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <Image
        src="/brand/maghau-logo-mark.png"
        alt={`${siteConfig.name} logo`}
        width={40}
        height={48}
        className="mb-8 h-10 w-auto"
      />

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
        <Wrench size={28} className="text-brand-600" />
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        We&apos;ll be right back
      </h1>
      <p className="mt-3 max-w-sm text-sm text-ink-muted">
        MAGHAU is undergoing scheduled maintenance to make deliveries even faster.
        We&apos;ll be back online shortly.
      </p>
    </div>
  );
}
