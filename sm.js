// Có mạng thì lấy bản mới nhất, mất mạng hoặc chậm quá 4 giây thì dùng bản đã lưu
const KHO = "money-in-excel";
self.addEventListener("install", (e) => e.waitUntil(caches.open(KHO).then((c) => c.add("./")).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith((async () => {
    const kho = await caches.open(KHO), cu = await kho.match("./");
    const moi = fetch("./", { cache: "no-cache" }).then((r) => { if (r.ok) kho.put("./", r.clone()); return r.ok || !cu ? r : cu; });
    if (!cu) return moi;
    return Promise.race([moi.catch(() => cu), new Promise((x) => setTimeout(() => x(cu), 4000))]);
  })());
});
