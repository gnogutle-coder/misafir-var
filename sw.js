// Misafir Var! — çevrimdışı çalışma ve bildirim tıklaması
const CACHE = 'misafir-var-v11';
const FILES = ['./', 'index.html', 'app.css', 'app.js', 'bulut.js', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Önce internet: yeni sürüm hemen gelsin; bağlantı yoksa kayıtlı kopya
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(yanit => {
    if (yanit.ok) { const kopya = yanit.clone(); caches.open(CACHE).then(c => c.put(e.request, kopya)); }
    return yanit;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./#liste');
  }));
});
