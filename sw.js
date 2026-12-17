// Fluu: service worker mínimo. Permite instalar la app y no guarda copias:
// siempre usa la red, así nunca ves una versión vieja.
self.addEventListener('install', function() { self.skipWaiting(); });
self.addEventListener('activate', function(e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function() {});
