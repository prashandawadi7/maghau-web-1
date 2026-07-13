"use client";

import { siteConfig } from "@/config/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * A brief branded splash on first load — the kind of polish Linear/Vercel
 * use to make even a fast page load feel deliberate rather than a flash
 * of unstyled content. Shown for a minimum duration (so it doesn't just
 * flicker on fast connections) then fades out permanently for the rest
 * of the session — this is not shown again on client-side navigations,
 * only the very first load.
 */
export function AppLoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || document.readyState === "complete") {
      // Already loaded (e.g. fast cache, or mounted late) — skip the
      // splash entirely rather than showing it after the fact.
      setIsVisible(false);
      return;
    }

    // Hide as soon as the page has actually finished loading, with a
    // small floor (not a fixed delay) purely so a near-instant load
    // doesn't flash the splash for a single frame. This must never add
    // guaranteed latency to first paint — a splash that blocks nothing
    // but still adds fixed delay would work against the site's actual
    // performance budget.
    let hasReachedFloor = false;
    let loadHasFired = false;

    const floorTimer = setTimeout(() => {
      hasReachedFloor = true;
      if (loadHasFired) setIsVisible(false);
    }, 250);

    function handleLoad() {
      loadHasFired = true;
      if (hasReachedFloor) setIsVisible(false);
    }
    window.addEventListener("load", handleLoad, { once: true });

    return () => {
      clearTimeout(floorTimer);
      window.removeEventListener("load", handleLoad);
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-white"
          aria-hidden
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-2xl font-bold text-white"
          >
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            >
              M
            </motion.span>
          </motion.div>
          <span className="sr-only">Loading {siteConfig.name}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
