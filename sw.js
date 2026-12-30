// منصات دكتور علي فتحي — تحديث تلقائي عند وجود إنترنت، وعمل دون إنترنت بعد أول زيارة.
// Network-first for same-origin pages/assets so visitors always get the newest
// version when online; the cache below is the offline fallback.
const CACHE = 'dr-ali-platforms-v52';
const CORE = [
  '/',
  '/arabic/',
  '/psychology/',
  '/islamic/',
  '/quran/',
  '/english/',
  '/computer/',
  '/medical/',
  '/research/',
  '/privacy/',
  '/private/',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', e => {
  // Precache the home page, all eight platforms and the icons so they open
  // offline after the first visit / install. Each item is cached on its own
  // so one failure never blocks the rest, and 'reload' bypasses the HTTP
  // cache so the stored copies are the newest published versions.
  e.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(CORE.map(url =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Drop every older cache version, then take control of open pages.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Cross-origin requests (videos, recitations, pronunciation files, external
  // sources) go straight to the network; they need internet by nature and
  // must never be served stale from this cache.
  if (url.origin !== self.location.origin) return;
  // Media (lesson videos) streams straight from the network: intercepting
  // range requests or forcing no-store would break seeking and re-download
  // the file on every play. Videos need internet by nature.
  if (e.request.headers.has('range') || /\.(mp4|mp3|m4a|ogg|wav|webm)$/i.test(url.pathname)) return;

  e.respondWith(
    // 'no-store' bypasses the browser HTTP cache, so an online visitor
    // always receives the latest published page without manual refresh.
    fetch(e.request, { cache: 'no-store' })
      .then(res => {
        const type = (res && res.headers.get('content-type')) || '';
        if (res && res.ok && (e.request.mode === 'navigate' ||
            /text\/html|manifest|image\/png/.test(type))) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, copy)).catch(() => null);
        }
        return res;
      })
      .catch(() =>
        // Offline: serve the stored copy (ignoring any refresh query string),
        // and fall back to the home page for navigations never visited.
        caches.match(e.request, { ignoreSearch: true }).then(hit =>
          hit || (e.request.mode === 'navigate'
            ? caches.match('/', { ignoreSearch: true })
            : Response.error())
        )
      )
  );
});
