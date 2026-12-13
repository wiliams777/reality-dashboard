const CACHE = "reality-praha-v2";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c =>
  c.addAll(["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"]))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // cache: "no-cache" = vždy ověřit u serveru (GitHub Pages jinak dovolí 10 min starou verzi → staré heslo)
  const pozadavek = new URL(e.request.url).origin === location.origin ? fetch(e.request.url, {cache: "no-cache"}) : fetch(e.request);
  e.respondWith(pozadavek.then(r => {
    const kopie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, kopie)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
