// منصات دكتور علي فتحي — فتح فوري من الكاش وتحديث في الخلفية، وعمل دون إنترنت بعد أول زيارة.
// Stale-while-revalidate: a returning visitor opens instantly from cache while
// the newest page downloads quietly in the background for the next open.
// A versioned link (?v=..) always goes to the network first, so an explicit
// fresh check never shows the old copy.
const CACHE = 'dr-ali-platforms-v75';
const CORE = [
  '/',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/assets/portrait-507beed5.svg',
  '/assets/portrait-fc84d1e4.svg',
  '/assets/lesson-visuals.js?v=74',
  '/assets/dr-smooth.js?v=74'
];

self.addEventListener('install', e => {
  // Precache only the light essentials. The eight platform pages are large;
  // downloading all of them on first visit competed with the page the
  // visitor actually opened and made everything feel slow. Each platform
  // is cached when it is first visited instead.
  e.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(CORE.map(url =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function cacheable(req, res) {
  if (!res || !res.ok) return false;
  const type = res.headers.get('content-type') || '';
  return req.mode === 'navigate' || /text\/html|manifest|image\/|javascript/.test(type);
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // Media streams straight from the network (range requests, seeking).
  if (e.request.headers.has('range') || /\.(mp4|mp3|m4a|ogg|wav|webm)$/i.test(url.pathname)) return;

  const versioned = url.searchParams.has('v');
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = versioned ? null : await cache.match(e.request, { ignoreSearch: true });
    const isPage = e.request.mode === 'navigate' || /\.html$|\/$/.test(url.pathname);
    if (hit && !isPage) return hit; // shared assets: cache-first, no network competition
    const network = fetch(e.request, { cache: versioned ? 'no-store' : 'no-cache' })
      .then(res => {
        if (cacheable(e.request, res)) cache.put(e.request, res.clone()).catch(() => null);
        return res;
      });
    if (hit) {
      // Instant open; refresh the stored page copy in the background.
      e.waitUntil(network.catch(() => null));
      return hit;
    }
    try {
      return await network;
    } catch (err) {
      const fallback = await cache.match(e.request, { ignoreSearch: true });
      if (fallback) return fallback;
      if (e.request.mode === 'navigate') {
        const home = await cache.match('/', { ignoreSearch: true });
        if (home) return home;
      }
      throw err;
    }
  })());
});
