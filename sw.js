// Vainqueur IA — Premiers pas : service worker minimal (installation de l'application).
// Aucune mise en cache : l'application se met toujours à jour depuis internet.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { });
