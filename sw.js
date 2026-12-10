self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (!String(event.request.url || '').startsWith('http')) return;
  event.respondWith(fetch(event.request));
});
