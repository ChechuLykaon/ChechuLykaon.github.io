/* Service worker mínimo de ChechuLykaon YT: requisito para que Chrome
   ofrezca instalar la app. Red primero, sin servir contenido viejo:
   solo cachea la portada como respaldo sin conexión. */
var CACHE = 'chechulykaon-yt-v1';

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(['./', 'index.html', 'icon-192.png']); })
      .catch(function () {})
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).catch(function () {
      return caches.match(e.request).then(function (r) {
        return r || caches.match('index.html');
      });
    })
  );
});
