// Giúp app mở được khi mất mạng. Có mạng thì lấy bản mới nhất, mạng chậm quá 4 giây thì mở bản đã lưu, bản mới dùng cho lần sau.
const KHO = 'mie-2', DOI = 4000;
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
  const khoa = r.mode === 'navigate' ? './' : r;
  // Tải trọn vẹn và cất xong mới tính là có bản mới, để không mở trang tải dở
  const moi = fetch(r, { cache: 'no-cache' }).then(async (p) => {
    if (p.ok) { const b = p.clone(); await p.clone().arrayBuffer(); await caches.open(KHO).then((c) => c.put(khoa, b)).catch(() => {}); }
    return p;
  });
  const cu = () => caches.match(khoa);
  // Trang trả lỗi (ví dụ app đã dời sang địa chỉ khác) thì vẫn mở bản đã lưu, để sổ trong máy không bị kẹt
  const dung = moi.then(async (p) => (p.ok || r.mode !== 'navigate' ? p : (await cu()) || p), cu);
  e.waitUntil(moi.catch(() => {}));
  e.respondWith(Promise.race([
    dung,
    new Promise((xong) => setTimeout(() => cu().then((p) => { if (p) xong(p); }), DOI))
  ]));
});
