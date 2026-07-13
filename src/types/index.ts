/**
 * Shared, cross-cutting types live here (e.g. NavItem, SEOProps).
 * Domain-specific types (e.g. Product, Rider, Order) will get their own
 * files here once the backend/API contracts exist — keep this barrel
 * for genuinely global shapes only.
 */

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  /** Optional dot-path into the translation dictionary (see lib/i18n) — falls back to `label` when absent or untranslated. */
  translationKey?: import("@/lib/i18n/translate").TranslationKey;
};

/**
 * The four MAGHAU user roles. Every account has exactly one row in
 * `profiles` with one of these roles — see supabase/migrations for the
 * schema and docs/AUTH_SETUP.md for how each role gets provisioned.
 * Role-specific dashboards are NOT built yet; this type exists so the
 * auth layer, middleware, and database agree on the same vocabulary
 * from day one.
 */
export type UserRole = "customer" | "rider" | "merchant" | "admin";

export interface Profile {
  id: string; // matches auth.users.id
  full_name: string | null;
  email: string;
  phone: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

