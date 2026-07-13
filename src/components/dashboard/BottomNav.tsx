"use client";

import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Heart, Home, Receipt, Search, ShoppingCart, UserCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/search", label: "Search", icon: Search },
  { href: "/cart", label: "Cart", icon: ShoppingCart },
  { href: "/orders", label: "Orders", icon: Receipt },
  { href: "/favorites", label: "Saved", icon: Heart },
  { href: "/account", label: "Account", icon: UserCircle },
] as const;

/**
 * Footer navigation for the customer app shell, mobile only (hidden at
 * lg: and up, where DashboardHeader already covers everything). Fixed
 * to the viewport bottom — pages using it must add bottom padding so
 * content doesn't sit underneath.
 */
export function BottomNav() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur-sm lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {items.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[10px] sm:px-3 sm:text-[11px]",
                isActive ? "text-brand-600" : "text-ink-muted",
              )}
            >
              <Icon size={20} strokeWidth={isActive ? 2.25 : 1.75} />
              {item.href === "/cart" && itemCount > 0 && (
                <span className="absolute top-0 right-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-brand-600 px-0.5 text-[9px] font-semibold text-white">
                  {itemCount}
                </span>
              )}
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
