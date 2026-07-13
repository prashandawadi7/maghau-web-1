"use client";

import { useLocale } from "@/context/LocaleContext";
import { localeLabels, locales } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe } from "lucide-react";
import { useState } from "react";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Change language"
        className="flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-sm text-ink-muted transition-colors hover:border-brand-600 hover:text-ink"
      >
        <Globe size={15} />
        {localeLabels[locale]}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} aria-hidden />
            <motion.ul
              role="listbox"
              aria-label="Select language"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full right-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-border bg-white py-1.5 shadow-lg"
            >
              {locales.map((code) => (
                <li key={code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={locale === code}
                    onClick={() => {
                      setLocale(code);
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center justify-between px-3.5 py-2 text-left text-sm text-ink hover:bg-brand-50"
                  >
                    {localeLabels[code]}
                    {locale === code && <Check size={14} className="text-brand-600" />}
                  </button>
                </li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
