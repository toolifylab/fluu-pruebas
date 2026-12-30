// Fluu: service worker. Permite instalar la app y recibir notificaciones aunque Fluu esté cerrada.
// No guarda copias de la página: siempre usa la red, así nunca ves una versión vieja.
try {
  var cfg = JSON.parse(new URL(self.location.href).searchParams.get('c') || 'null');
  if (cfg && cfg.messagingSenderId) {
    importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');
    firebase.initializeApp(cfg);
    firebase.messaging();   // muestra solas las notificaciones que llegan con la app cerrada
  }
} catch (e) {}
self.addEventListener('install', function() { self.skipWaiting(); });
self.addEventListener('activate', function(e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function() {});
