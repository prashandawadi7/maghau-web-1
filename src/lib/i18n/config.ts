import en from "./translations/en.json";

export const locales = ["en", "ne"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ne: "नेपाली",
};

/**
 * en.json is the reference shape every other locale must match. Deriving
 * the key-path type from it means adding a new key to en.json without
 * its Nepali counterpart shows up as a TypeScript error at the call site
 * using `t()`, not as a silently-blank string in production.
 */
export type TranslationDictionary = typeof en;
