import { siteConfig } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Consistent centered-card shell for every auth screen (login, signup,
 * forgot/reset password, verify email) — logo, heading, and card chrome
 * live here once instead of being copy-pasted across five pages.
 */
export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-50/30 px-4 py-12">
      <Link href="/" className="mb-8 flex items-center gap-2">
        <Image
          src="/brand/maghau-logo-mark.png"
          alt={`${siteConfig.name} logo`}
          width={36}
          height={43}
          className="h-9 w-auto"
          priority
        />
        <span className="text-lg font-semibold tracking-tight text-ink">
          {siteConfig.name}
        </span>
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-sm">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>}
        </div>

        {children}
      </div>

      {footer && <div className="mt-6 text-center text-sm text-ink-muted">{footer}</div>}
    </div>
  );
}
