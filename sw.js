// Guarda la página en el equipo para que abra sin señal. Los datos no pasan por aquí.
const V = 'cg-7b7cb378da', BASE = ['./', 'app.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-180.png'], LETRA = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Semi+Condensed:wght@600;700&display=swap';
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V); await c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })));
  try { const r = await fetch(LETRA), t = await r.clone().text(); await c.put(LETRA, r); await Promise.all([...new Set(t.match(/https:[^)]+\.woff2/g) || [])].map(async u => c.put(u, await fetch(u)))); } catch (x) { /* sin la letra se usa la del equipo */ }
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('cg-') && k !== V) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return;
  const u = new URL(q.url), propio = u.origin === location.origin;
  if (!propio && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  e.respondWith((async () => (await caches.match(q.mode === 'navigate' ? './' : q.url, { cacheName: V, ignoreVary: true })) || fetch(q))());
});
