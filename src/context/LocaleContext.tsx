"use client";

import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";
import { resolveTranslation, type TranslationKey } from "@/lib/i18n/translate";
import en from "@/lib/i18n/translations/en.json";
import ne from "@/lib/i18n/translations/ne.json";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const dictionaries = { en, ne } as const;

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const STORAGE_KEY = "maghau:locale";

/**
 * Sitewide language state. English and Nepali dictionaries are both
 * bundled (they're small JSON files, not worth a network round-trip),
 * so switching languages is instant with no loading state — this can
 * move to per-locale route segments (app/[locale]/...) with on-demand
 * loading later if the dictionaries grow much larger.
 *
 * Only a portion of the site's copy has been migrated into the
 * dictionaries so far (nav, footer, cart, orders, account, hero) — this
 * provider and the `t()` it exposes are the intended pattern for
 * migrating the rest incrementally, not a claim that every string is
 * already translated.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && locales.includes(stored as Locale)) {
        setLocaleState(stored as Locale);
      }
    } catch {
      // ignore — default locale already applied
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // non-fatal — the choice just won't persist across visits
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey) => resolveTranslation(dictionaries[locale], key),
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}
