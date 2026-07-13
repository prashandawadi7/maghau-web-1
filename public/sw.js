// MAGHAU service worker — intentionally minimal. Its only job is to
// guarantee a branded /offline page instead of the browser's default
// dinosaur/error screen when the network is unavailable. This is not a
// full offline-first PWA cache strategy (no product data, images, etc.
// are cached) — that's a larger undertaking for once the product API is
// real and cache-invalidation rules are worth designing properly.

const CACHE_NAME = "maghau-shell-v1";
const OFFLINE_URL = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.add(OFFLINE_URL)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Only intercept top-level page navigations — API/data requests should
  // fail normally so the app's own error states can handle them.
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(OFFLINE_URL).then((cached) => cached ?? Response.error()),
    ),
  );
});
