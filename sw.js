const CACHE = 'razbitaya-dusha-memory-v5';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './robots.txt',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './assets/characters/main-four-working.webp',
  './assets/maps/house-generations-working-map.webp',
  './content/overview.html',
  './content/canon.html',
  './content/characters.html',
  './content/relationships.html',
  './content/scenes.html',
  './content/timeline.html',
  './content/duels-overview.html',
  './content/questions.html',
  './content/changelog.html',
  './content/archive.html'
];

const NETWORK_ONLY = [
  '/content/audit-full.html',
  '/content/duels-full.html',
  '/content/narveyr-full.html',
  '/content/legacy-map-full.html'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const networkOnly = url.origin === self.location.origin && NETWORK_ONLY.some(path => url.pathname.endsWith(path));
  if (networkOnly) {
    event.respondWith(fetch(event.request));
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then(hit => hit || caches.match('./index.html')))
  );
});
