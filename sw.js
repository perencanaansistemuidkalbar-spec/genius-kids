/* Selalu mencoba versi terbaru dulu; salinan tersimpan dipakai hanya saat offline. */
const C = "gk", F = ["./", "css/style.css", "manifest.webmanifest", "icon-192.png", ...["generator", "content", "subjects", "store", "ui", "app", "explore", "buddy", "parent", "main"].map(n => `js/${n}.js`), ...["matematika", "bindo", "pancasila", "ipas", "inggris", "lain", "umum"].map(n => `data/${n}.js`)];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  if (new URL(r.url).origin !== location.origin) return e.respondWith(caches.open(C).then(async c => (await c.match(r)) || fetch(r).then(x => { c.put(r, x.clone()); return x; })));
  e.respondWith(fetch(r.url, { cache: "no-cache" }).then(x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put(r.url.split(/[?#]/)[0], y)); } return x; }).catch(async () => (await caches.match(r.url.split(/[?#]/)[0])) || (r.mode === "navigate" ? caches.match("./") : Response.error())));
});
