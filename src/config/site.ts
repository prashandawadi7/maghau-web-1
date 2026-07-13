/**
 * Single source of truth for site-wide constants: brand name, taglines,
 * social links, and SEO defaults. Pages and layout metadata should read
 * from here instead of hardcoding strings, so a rebrand or copy change
 * happens in one place.
 */
export const siteConfig = {
  name: "MAGHAU",
  tagline: "Nepal's fastest quick-commerce, starting from Bharatpur",
  description:
    "MAGHAU delivers groceries and daily essentials in minutes — built in Nepal, for Nepal.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_NP",
  launchCity: "Bharatpur, Chitwan",
  links: {
    facebook: "",
    instagram: "",
    tiktok: "",
    linkedin: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
