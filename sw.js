// Service worker : garde l'appli disponible hors connexion (au bloc, sans réseau).
// Réseau d'abord pour récupérer les mises à jour, copie enregistrée sinon.
const CACHE = 'registre-shell-v10';
// PDF de l'atlas : réserve à part, gardée d'une version de l'appli à l'autre (les fichiers ne changent pas).
const ATLAS_CACHE = 'registre-atlas';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'fiches.js', 'fiches-trauma.js', 'voies.js', 'classifications.js', 'atlas.js', 'img/squelette.webp', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== ATLAS_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (new URL(request.url).pathname.includes('/atlas/')) {
    // copie d'abord, réseau sinon (puis mise en réserve)
    event.respondWith(caches.open(ATLAS_CACHE).then(cache => cache.match(request).then(hit => hit || fetch(request).then(response => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    }))));
    return;
  }
  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true }).then(hit => hit || caches.match('index.html')))
  );
});
