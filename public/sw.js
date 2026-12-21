// Minimal service worker so Chrome treats the site as installable.
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // Network-first: do not cache. Presence of a fetch handler is what
  // some browsers require before firing beforeinstallprompt.
});
