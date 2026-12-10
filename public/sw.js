const CACHE_NAME = 'coles-cafe-v8';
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
  './assets/barista-ian.png',
  './assets/barista-nailong.png',
  './assets/dog-golden.png',
  './assets/dog-pom.png',
  './assets/dog-bully.png',
  './assets/voice/01-miss-you.mp3',
  './assets/voice/02-love-you.mp3',
  './assets/voice/03-kain-ka-na.mp3',
  './assets/voice/04-wag-papalipas.mp3',
  './assets/voice/05-love-you-so-much.mp3',
  './assets/voice/06-kiss-mo-ako.mp3',
  './assets/voice/07-tulog-ka-na.mp3',
  './assets/voice/08-good-luck-quiz.mp3',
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
  './assets/dish-applepie.png',
  './assets/dish-adobo.png',
  './assets/dish-sinigang.png',
  './assets/dish-sisig.png',
  './assets/dish-tapsilog.png',
  './assets/dish-pancit.png',
  './assets/dish-arrozcaldo.png',
  './assets/dish-lumpia.png',
  './assets/dish-karekare.png',
  './assets/dish-kwekkwek.png',
  './assets/dish-fishball.png',
  './assets/dish-bbq.png',
  './assets/dish-siomai.png',
  './assets/dish-dirtyicecream.png',
  './assets/dish-bananacue.png',
  './assets/dish-cheesesticks.png',
  './assets/dish-sweetcorn.png'
  /*__BUILD_ASSETS__*/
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

  // Never serve a stale service worker script from cache
  if (url.pathname.endsWith('/sw.js') || url.pathname === '/sw.js') {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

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
        .catch(() =>
          caches
            .match(event.request, { ignoreSearch: true, ignoreVary: true })
            .then((c) => c || caches.match('./index.html', { ignoreSearch: true, ignoreVary: true }))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true, ignoreVary: true }).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached || caches.match(event.request.url, { ignoreSearch: true, ignoreVary: true }));

      return cached || networkFetch;
    })
  );
});
