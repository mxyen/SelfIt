const CACHE_NAME = "vestir-ocasion-v1";

const PRECACHE_ASSETS = [
  "/",
  "/ocasiones",
  "/ocasiones/entrevista",
  "/ocasiones/evento-formal",
  "/ocasiones/salida-casual",
  "/ocasiones/graduacion",
  "/ocasiones/presentacion-escolar",
  "/offline.html",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/images/outfits/entrevista_formal.webp",
  "/images/outfits/entrevista_casual.webp",
  "/images/outfits/evento_traje.webp",
  "/images/outfits/evento_vestido.webp",
  "/images/outfits/salida_jeans.webp",
  "/images/outfits/salida_comida.webp",
  "/images/outfits/graduacion_noche.webp",
  "/images/outfits/graduacion_dia.webp",
  "/images/outfits/presentacion_formal.webp",
  "/images/outfits/presentacion_casual.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Cache-first for outfit images and icons
  if (
    url.origin === self.location.origin &&
    (url.pathname.startsWith("/images/outfits/") ||
      url.pathname.startsWith("/icons/") ||
      url.pathname.startsWith("/_next/static/"))
  ) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            return response;
          })
      )
    );
    return;
  }

  // Network-first with cache and offline fallback for navigation & pages
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200 && url.origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          const offlineFallback = await caches.match("/offline.html");
          if (offlineFallback) return offlineFallback;
        }
        return Response.error();
      })
  );
});
