"use client";

import { Container } from "@/components/ui/Container";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useOrders } from "@/context/OrdersContext";
import {
  Bell,
  ChevronRight,
  Heart,
  Receipt,
  Settings,
  ShoppingCart,
  UserCircle,
} from "lucide-react";
import Link from "next/link";

/**
 * A hub, not a full profile/settings implementation — those (address
 * book, wallet, language, etc.) haven't been built yet. Rather than
 * fake a settings UI with no backing data, this links out to the parts
 * of the account experience that are real (orders, cart, favorites,
 * notifications) and is upfront about what's still coming.
 */
export default function AccountPage() {
  const { itemCount } = useCart();
  const { orders } = useOrders();
  const { favoriteIds } = useFavorites();

  const links = [
    { href: "/orders", label: "Your Orders", icon: Receipt, count: orders.length },
    { href: "/cart", label: "Your Cart", icon: ShoppingCart, count: itemCount },
    { href: "/favorites", label: "Favorites", icon: Heart, count: favoriteIds.size },
    { href: "/notifications", label: "Notifications", icon: Bell },
  ];

  return (
    <main>
      <Container className="py-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50">
            <UserCircle size={24} className="text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-ink sm:text-2xl">Your Account</h1>
            <p className="text-sm text-ink-muted">Manage your orders and preferences</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3.5 rounded-2xl border border-border p-4 transition-colors hover:border-brand-600 hover:bg-brand-50/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50">
                  <Icon size={18} className="text-brand-600" />
                </div>
                <span className="flex-1 text-sm font-medium text-ink">{link.label}</span>
                {typeof link.count === "number" && link.count > 0 && (
                  <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white">
                    {link.count}
                  </span>
                )}
                <ChevronRight size={16} className="shrink-0 text-ink-muted" />
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex items-center gap-3.5 rounded-2xl border border-dashed border-border p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-border/50">
            <Settings size={18} className="text-ink-muted" />
          </div>
          <div>
            <p className="text-sm font-medium text-ink">Profile, addresses & settings</p>
            <p className="text-xs text-ink-muted">
              Editable profile, saved addresses, wallet, and language settings are coming
              soon.
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}
