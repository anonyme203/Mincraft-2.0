// v31 : nettoie les anciennes copies et récupère toujours la dernière version du jeu
const V = 'cubelands-v31', CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(() => self.clients.matchAll({ type: 'window' })).then(cs => cs.forEach(c => { try { c.navigate(c.url); } catch (e) {} }))); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  if (r.mode === 'navigate') { // page : toujours le réseau d'abord, cache seulement hors ligne
    e.respondWith(fetch(r, { cache: 'no-store' }).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put('index.html', cp)); } return res; }).catch(() => caches.match('index.html')));
    return; }
  e.respondWith(fetch(r).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r)));
});
