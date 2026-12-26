// Netz zuerst, sonst die zuletzt geladene Fassung: So läuft das Spiel auch ohne Empfang.
const LAGER = 'riesenwelle';
addEventListener('install', e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(['./', 'icon.png'])).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const kopie = r.clone(); e.waitUntil(caches.open(LAGER).then(c => c.put(e.request, kopie))); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
