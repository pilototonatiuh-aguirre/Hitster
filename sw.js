// Red primero: tus cambios se ven al recargar; la caché solo se usa sin internet.
const CACHE = 'linea-v1';
const FILES = ['./', 'index.html', 'config.js', 'css/styles.css', 'js/app.js', 'js/engine.js', 'js/data.js', 'js/platforms.js', 'data/canciones.json'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req)));
});
