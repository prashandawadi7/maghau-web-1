"use client";

import { useEffect } from "react";

/**
 * Registers public/sw.js so navigations get a branded /offline fallback
 * instead of the browser's default error page when the network drops.
 * Silently no-ops in unsupported browsers/environments — this is a
 * progressive enhancement, not a requirement for the app to function.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return; // avoid caching during local dev

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Registration failures shouldn't be user-visible — offline support
      // degrading gracefully to "no offline page" is acceptable.
    });
  }, []);

  return null;
}
