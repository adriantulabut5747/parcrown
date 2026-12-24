// Keeps what was downloaded on the phone. Files carry their fingerprint in the address, so a kept one is always the right one.
const V = 'parcrown-a147ae3', SHELL = ["assets/js/main-YDASQRHM.js","assets/css/s-ab60782.css","assets/js/c-SOFVV2IX.js","assets/js/c-WHEQLVKT.js","assets/js/c-LVWUAVQX.js","assets/js/c-ZLG3W2SV.js","assets/js/c-242ARLRZ.js","assets/js/c-KRTJGCOI.js","assets/js/c-Z5HYY5E7.js"], KEEP = 'parcrown-files';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('parcrown-') && k !== KEEP) await caches.delete(k); await self.clients.claim(); })()); });
const same = (u) => u.origin === location.origin && u.pathname.includes('/assets/');
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (same(u) && !e.request.headers.has('range')) { e.respondWith((async () => { const c = await caches.open(KEEP), hit = await c.match(e.request.url); if (hit) return hit; const r = await fetch(e.request); if (r.ok && r.status === 200) { const q = r.clone(); e.waitUntil((async () => { for (const k of await c.keys()) { const o = new URL(k.url); if (o.pathname === u.pathname && o.search !== u.search) await c.delete(k); } await c.put(e.request.url, q); })()); } return r; })()); return; }
  if (e.request.mode === 'navigate' && u.origin === location.origin) e.respondWith((async () => { const c = await caches.open(KEEP); try { const r = await fetch(e.request, { cache: 'no-cache' }); if (r.ok) c.put('page', r.clone()); return r; } catch (x) { return (await c.match('page')) || Response.error(); } })());
});
