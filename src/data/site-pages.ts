export interface SitePageEntry {
  title: string;
  description: string;
  href: string;
}

/**
 * Every navigable, non-dynamic page worth surfacing in search. Dynamic
 * content (products, categories) is indexed separately in
 * lib/search-index.ts from their own data sources — this file is only
 * for static route entries.
 */
export const sitePages: SitePageEntry[] = [
  { title: "Home", description: "MAGHAU quick-commerce, starting from Bharatpur", href: "/" },
  { title: "Dashboard", description: "Browse groceries and daily essentials", href: "/dashboard" },
  { title: "Your Cart", description: "Review items before checkout", href: "/cart" },
  { title: "Your Orders", description: "Track and manage your orders", href: "/orders" },
  { title: "Favorites", description: "Products you've saved", href: "/favorites" },
  { title: "Notifications", description: "Order and account updates", href: "/notifications" },
  { title: "Your Account", description: "Profile, addresses, wallet, and settings", href: "/account" },
  { title: "Become a Rider", description: "Apply to deliver for MAGHAU", href: "/rider" },
  { title: "Partner With Us", description: "Register your store on MAGHAU", href: "/partner" },
];
