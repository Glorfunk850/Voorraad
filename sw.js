// Laat de tool installeren en zonder internet openen. Online wordt altijd eerst de nieuwste versie gehaald.
const NAAM = 'voorraad2-bestanden';
const BESTANDEN = ['./', 'manifest.webmanifest', 'icoon-192.png', 'icoon-512.png', 'icoon-vol.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(NAAM).then((c) => c.addAll(BESTANDEN))); });
// Enkel eigen opslag: op hetzelfde adres kunnen nog andere pagina's staan, met een eigen opslag.
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(NAAM), sleutel = e.request.mode === 'navigate' ? './' : e.request;
    const net = fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) c.put(sleutel, r.clone()); return r.ok ? r : null; }).catch(() => null);
    const snel = await Promise.race([net, new Promise((ok) => setTimeout(() => ok(null), 4000))]);
    return snel || (await c.match(sleutel, { ignoreSearch: true })) || (await net) || Response.error();
  })());
});
