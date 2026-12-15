// Ebusus Agro · Inventario 3D — Service Worker
// Hace la app instalable y acelera la carga. Los datos del inventario
// SIEMPRE se piden en línea a Supabase (nunca se guardan en caché).
const CACHE = 'ebusus-inventario-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const CDN_HOSTS = ['cdn.tailwindcss.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);

    // Base de datos y usuarios: siempre en línea
    if (url.hostname.endsWith('supabase.co') || url.hostname.endsWith('supabase.in')) return;

    // La página: primero internet (para recibir actualizaciones); sin conexión, la última copia
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req)
                .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
                .catch(() => caches.match('./index.html'))
        );
        return;
    }

    // Librerías externas (3D, Excel, estilos, fuentes): copia rápida y se renueva en segundo plano
    if (CDN_HOSTS.includes(url.hostname)) {
        event.respondWith(
            caches.open(CACHE).then(async (c) => {
                const cached = await c.match(req);
                const network = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => cached);
                return cached || network;
            })
        );
        return;
    }

    // Archivos propios (íconos, manifest)
    if (url.origin === self.location.origin) {
        event.respondWith(caches.match(req).then(c => c || fetch(req)));
    }
});
