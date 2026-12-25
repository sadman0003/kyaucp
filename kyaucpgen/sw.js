/* Built by vite.config.ts. One cache per deployment; old ones are deleted on activate. */
const CACHE = 'kyau-43f1a86c0c';
const FILES = ["assets/index-Bq86Xhie.js","assets/docx-BIox0eTI.js","assets/export-C7uEwUXK.js","assets/html2canvas-4y913F8d.js","assets/index.es-CzH2j6pG.js","assets/purify.es-tjoRqKlB.js","assets/index-Baluziek.css","index.html","manifest.webmanifest","icons/favicon.png","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('kyau-') && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

// A new version waits until the user presses "Update", so a page never mixes two builds.
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request.mode === 'navigate' ? 'index.html' : request, { ignoreSearch: true, ignoreVary: true });
    return hit ?? fetch(request);
  })());
});
