// Guarda la app en el móvil para que funcione sin conexión.
// Si cambias cualquier archivo, sube este número o los móviles seguirán con la versión anterior.
const VERSION = 'fitness-10';
const ARCHIVOS = ['./', 'index.html', 'app.js', 'tecnica.js', 'anim.js', 'ejercicios.js', 'estilo.css', 'manifest.webmanifest',
  'oswald.woff2', 'inter.woff2', 'icono-180.png', 'icono-192.png', 'icono-512.png'];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(ARCHIVOS.map(a => new Request(a, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('fitness-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', ev => {
  if (ev.request.method !== 'GET' || !ev.request.url.startsWith(self.registration.scope)) return;
  ev.respondWith(caches.open(VERSION).then(async c =>
    await c.match(ev.request, {ignoreSearch: true}) ||
    (ev.request.mode === 'navigate' && await c.match('index.html')) ||
    fetch(ev.request)));
});
