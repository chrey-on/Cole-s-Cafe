const CACHE_NAME = 'coles-cafe-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/cafe-bg.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/dog-golden.png',
  './assets/dog-pom.png',
  './assets/dog-bully.png',
  './assets/dish-cinnamon.png',
  './assets/dish-bread.png',
  './assets/dish-brownie.png',
  './assets/dish-graham.png',
  './assets/dish-flan.png',
  './assets/dish-buko.png',
  './assets/dish-tiramisu.png',
  './assets/dish-matcha.png',
  './assets/dish-chocolate.png',
  './assets/dish-icecream.png',
  './assets/dish-fruitbowl.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
