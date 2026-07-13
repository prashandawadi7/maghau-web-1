import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ComingSoonPageProps {
  icon: LucideIcon;
  title: string;
  description: string;
  primaryAction?: { label: string; href: string };
}

/**
 * Used for routes that are linked from navigation but whose full feature
 * hasn't been built yet (e.g. merchant/rider application forms, account
 * settings). Exists so those links resolve to an honest, on-brand page
 * instead of a 404 — this is a placeholder for real business features,
 * not a feature itself.
 */
export function ComingSoonPage({ icon: Icon, title, description, primaryAction }: ComingSoonPageProps) {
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
        <Icon size={28} className="text-brand-600" />
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-sm text-ink-muted">{description}</p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {primaryAction && <Button href={primaryAction.href}>{primaryAction.label}</Button>}
        <Button href="/dashboard" variant="secondary">
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
