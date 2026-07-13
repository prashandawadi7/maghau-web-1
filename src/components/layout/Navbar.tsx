"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SearchTrigger } from "@/components/search/SearchTrigger";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { siteConfig } from "@/config/site";
import { navLinks } from "@/data/nav-links";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Sticky nav that gains a blurred background + border only after the user
 * scrolls past the hero — keeps the hero visually open while still giving
 * wayfinding once content starts scrolling underneath it.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        isScrolled
          ? "border-b border-border bg-white/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container>
        <nav className="flex items-center justify-between py-4" aria-label="Main navigation">
          <Link href="#home" className="flex items-center gap-2">
            <Image
              src="/brand/maghau-logo-mark.png"
              alt={`${siteConfig.name} logo`}
              width={36}
              height={43}
              className="h-9 w-auto"
              priority
            />
            <span className="text-lg font-semibold tracking-tight text-ink">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  {link.translationKey ? t(link.translationKey) : link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <SearchTrigger className="flex h-9 w-40 items-center gap-2 rounded-full border border-border px-3 text-sm text-ink-muted transition-colors hover:border-brand-600 hover:text-ink xl:w-48" />
            <LanguageSwitcher />
            <Button href="#download" size="md">
              {t("nav.downloadApp")}
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav-menu"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink-muted hover:bg-brand-50 hover:text-ink"
                >
                  {link.translationKey ? t(link.translationKey) : link.label}
                </Link>
              ))}
              <div className="mt-2 flex items-center justify-between px-3">
                <span className="text-sm text-ink-muted">Language</span>
                <LanguageSwitcher />
              </div>
              <Button href="#download" className="mt-3 w-full">
                {t("nav.downloadApp")}
              </Button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
