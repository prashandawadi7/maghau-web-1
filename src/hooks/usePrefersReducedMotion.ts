"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the OS-level `prefers-reduced-motion` setting reactively (it can
 * change without a page reload on some systems). Global CSS in
 * globals.css already shortens transition/animation durations for
 * everyone with this preference; this hook is for the handful of
 * components that need to change *behavior* (skip a decorative
 * animation entirely, disable a parallax effect) rather than just speed
 * it up.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mediaQuery.matches);

    function handleChange(e: MediaQueryListEvent) {
      setPrefersReduced(e.matches);
    }
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReduced;
}
