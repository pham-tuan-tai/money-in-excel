// Giúp app mở được khi mất mạng. Có mạng thì luôn lấy bản mới nhất.
const KHO = 'mie-2';
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(KHO).then((c) => c.add('./')));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ds) => Promise.all(ds.filter((k) => k !== KHO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r, { cache: 'no-cache' })
      .then((p) => {
        if (p.ok) { const b = p.clone(); caches.open(KHO).then((c) => c.put(r.mode === 'navigate' ? './' : r, b)); }
        return p;
      })
      .catch(() => caches.match(r.mode === 'navigate' ? './' : r))
  );
});
