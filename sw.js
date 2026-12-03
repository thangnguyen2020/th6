/* Cho phép app mở được cả khi không có mạng. Khi sửa nội dung, tăng số phiên bản bên dưới. */
const CACHE = "bong-tin6-v5";
const FILES = ["./", "index.html", "css/style.css", "js/data.js", "js/lessons.js", "js/lessons2.js", "js/games.js", "js/games2.js", "js/app.js", "img/bong.png",
  "img/apple-touch-icon.png", "img/icon-192.png", "img/icon-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
/* Ưu tiên mạng (để luôn có bản mới), mất mạng thì dùng bản đã lưu */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
