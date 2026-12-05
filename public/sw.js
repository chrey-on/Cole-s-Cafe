const CACHE_NAME = 'coles-cafe-v4';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/cafe-bg.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/cole-1.jpg',
  './assets/cole-2.jpg',
  './assets/cole-3.jpg',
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
  './assets/dish-fruitbowl.png',
  './assets/dish-ensaymada.png',
  './assets/dish-croissant.png',
  './assets/dish-pandesal.png',
  './assets/dish-garlicbread.png',
  './assets/dish-bananabread.png',
  './assets/dish-muffin.png',
  './assets/dish-donut.png',
  './assets/dish-waffle.png',
  './assets/dish-pancake.png',
  './assets/dish-swissroll.png',
  './assets/dish-halohalo.png',
  './assets/dish-maja.png',
  './assets/dish-ube.png',
  './assets/dish-turon.png',
  './assets/dish-taho.png',
  './assets/dish-cassava.png',
  './assets/dish-bibingka.png',
  './assets/dish-lavacake.png',
  './assets/dish-cheesecake.png',
  './assets/dish-crepe.png',
  './assets/dish-mousse.png',
  './assets/dish-bananasplit.png',
  './assets/dish-fondue.png',
  './assets/dish-matchasundae.png',
  './assets/dish-icedmatcha.png',
  './assets/dish-boba.png',
  './assets/dish-mangoshake.png',
  './assets/dish-lycheetea.png',
  './assets/dish-milkshake.png',
  './assets/dish-macchiato.png',
  './assets/dish-honeydewsago.png',
  './assets/dish-applepie.png'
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

  // Network-first for HTML navigations so phones always pick up the newest build immediately when online
  if (event.request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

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
