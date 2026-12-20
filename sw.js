/* Arya'nın Matematik Macerası: çevrimdışı çalışma için service worker.
   Uygulama dosyalarını değiştirince CACHE_VERSION'ı ve index.html'deki
   styles.css?v= numarasını birlikte artırın; açık sayfalar bir sonraki
   açılışta yeni sürümü alır. */
const CACHE_VERSION = 'arya-math-v7';
const APP_FILES = [
    './',
    'index.html',
    'styles.css?v=7',
    'manifest.webmanifest',
    'fonts/quicksand-latin-wght-normal.woff2',
    'fonts/quicksand-latin-ext-wght-normal.woff2',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/icon-maskable-512.png',
    'icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            // cache: 'reload' → tarayıcının HTTP önbelleğindeki eski kopyayı değil, sunucudaki güncel dosyayı al
            .then((cache) => cache.addAll(APP_FILES.map((url) => new Request(url, { cache: 'reload' }))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

    // Sayfanın kendisi: önce internet (güncel sürüm), yoksa önbellek
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req)
                .then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_VERSION).then((c) => c.put('index.html', copy));
                    return res;
                })
                .catch(() => caches.match('index.html'))
        );
        return;
    }

    // Diğer dosyalar: önce önbellek, yoksa internet
    event.respondWith(
        caches.match(req).then((cached) => cached || fetch(req).then((res) => {
            if (res.ok) {
                const copy = res.clone();
                caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
            }
            return res;
        }))
    );
});
