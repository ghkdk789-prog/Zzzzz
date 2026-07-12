const CACHE = 'razbitaya-dusha-memory-v4';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './content/overview.html',
  './content/canon.html',
  './content/characters.html',
  './content/relationships.html',
  './content/scenes.html',
  './content/timeline.html',
  './content/duels-overview.html',
  './content/duels-full.html',
  './content/audit-full.html',
  './content/questions.html',
  './content/narveyr-full.html',
  './content/changelog.html',
  './content/archive.html',
  './content/legacy-map-full.html'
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
