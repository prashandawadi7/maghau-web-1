import { BottomNav } from "@/components/dashboard/BottomNav";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { AddressProvider } from "@/context/AddressContext";
import { CartProvider } from "@/context/CartContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { NotificationsProvider } from "@/context/NotificationsContext";
import { OrdersProvider } from "@/context/OrdersContext";

/**
 * Route group for the customer shopping experience. Grouped under
 * "(shop)" (a parenthesized segment, invisible in the URL) so /dashboard,
 * /product/[slug], /search, /cart, /favorites, /orders, and /account all
 * share this shell without it leaking into the marketing site's layout.
 */
export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <FavoritesProvider>
        <AddressProvider>
          <NotificationsProvider>
            <OrdersProvider>
              <div className="min-h-screen bg-white pb-20 lg:pb-0">
                <DashboardHeader />
                <div id="main-content">{children}</div>
                <BottomNav />
              </div>
            </OrdersProvider>
          </NotificationsProvider>
        </AddressProvider>
      </FavoritesProvider>
    </CartProvider>
  );
}
