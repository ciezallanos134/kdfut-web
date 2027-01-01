// guarda el juego en el equipo para que abra sin internet; con internet siempre busca la versión nueva
const N = '442db791cb', V = 'kdfut-' + N, F = ['./', 'index.html', 'juego.js?v=' + N, 'cine3d.js?v=' + N, 'manifest.webmanifest', 'iconos/icono-192.png', 'iconos/icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kdfut-') && x !== V && x !== 'kdfut-musica2').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.searchParams.get('v') === N && /\/(juego|cine3d)\.js$/.test(u.pathname)) { e.respondWith(caches.open(V).then(c => c.match(e.request.url).then(h => h || fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(e.request.url, r.clone())); return r; })))); return; }
  if (/\/(musica|cine|voz)\/|\.woff2$/.test(u.pathname)) { e.respondWith(caches.open('kdfut-musica2').then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.status === 200) e.waitUntil(c.put(e.request, r.clone())); return r; })))); return; }
  e.respondWith(fetch(e.request).then(r => { if (r.ok && !u.searchParams.has('v') && F.some(f => u.pathname.endsWith(f.replace('./', '/')))) { const k = r.clone(); e.waitUntil(caches.open(V).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
