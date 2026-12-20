/* Guarda la web para que abra sin internet.
   Si agregas archivos nuevos, súmalos a la lista. */
const CACHE = "najary-v3";
const ARCHIVOS = [
  "./",
  "css/base.css",
  "css/historia.css",
  "css/juego.css",
  "css/libro.css",
  "css/login.css",
  "fotos/foto1.jpg",
  "fotos/foto2.jpg",
  "fotos/foto3.jpg",
  "fotos/foto4.jpg",
  "fotos/foto5.jpg",
  "fotos/foto6.jpg",
  "fotos/foto7.jpg",
  "fotos/foto8.jpg",
  "fotos/login.jpg",
  "fotos/rompecabezas.jpg",
  "fuentes/caveat-latin-500-normal.woff2",
  "iconos/icono-180.png",
  "iconos/icono-192.png",
  "iconos/icono-512.png",
  "index.html",
  "js/app.js",
  "js/calendario.js",
  "js/config.js",
  "js/historia.js",
  "js/juego.js",
  "js/login.js",
  "js/rompecabezas.js",
  "login.html",
  "manifest.webmanifest"
];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", ev => {
  ev.waitUntil(caches.keys()
    .then(n => Promise.all(n.filter(x => x.startsWith("najary-") && x !== CACHE).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});
// Primero internet (para ver tus cambios); sin conexión, la copia guardada
self.addEventListener("fetch", ev => {
  if (ev.request.method !== "GET" || new URL(ev.request.url).origin !== location.origin) return;
  ev.respondWith(fetch(ev.request).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(ev.request, copia)); }
    return r;
  }).catch(() => caches.match(ev.request, { ignoreSearch: true })));
});
