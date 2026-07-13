"use client";

import { LocationSelector } from "@/components/dashboard/LocationSelector";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { useNotifications } from "@/context/NotificationsContext";
import { Bell, Heart, ShoppingCart, UserCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/**
 * The dashboard's own header — separate from the marketing site's
 * <Navbar>. The marketing site sells the idea of MAGHAU; this header is
 * the actual shopping toolbar (location, search, cart), so it earns its
 * own component rather than overloading Navbar with conditional logic.
 */
export function DashboardHeader() {
  const { itemCount } = useCart();
  const { unreadCount } = useNotifications();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-sm">
      <Container>
        <div className="flex items-center gap-4 py-3">
          <Link href="/dashboard" className="hidden shrink-0 items-center gap-2 lg:flex">
            <Image
              src="/brand/maghau-logo-mark.png"
              alt={`${siteConfig.name} logo`}
              width={32}
              height={38}
              className="h-8 w-auto"
              priority
            />
          </Link>

          <div className="hidden shrink-0 lg:block">
            <LocationSelector />
          </div>

          <div className="flex-1">
            <SearchBar variant="header" />
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Link
              href="/notifications"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink-muted hover:bg-brand-50 hover:text-brand-600"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-semibold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            <Link
              href="/favorites"
              aria-label="Favorites"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-ink-muted hover:bg-brand-50 hover:text-brand-600 sm:flex"
            >
              <Heart size={20} />
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink-muted hover:bg-brand-50 hover:text-brand-600"
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-semibold text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink-muted hover:bg-brand-50 hover:text-brand-600"
            >
              <UserCircle size={22} />
            </Link>
          </div>
        </div>

        {/* Mobile-only location row */}
        <div className="pb-3 lg:hidden">
          <LocationSelector />
        </div>
      </Container>
    </header>
  );
}
