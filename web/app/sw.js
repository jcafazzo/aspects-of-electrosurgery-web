const version = 'aes-phone-1';
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version);
  const files = await (await fetch('offline.json')).json();
  await cache.addAll(files);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith('aes-phone-') && key !== version) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range') || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const hit = await cache.match(request);
    if (hit) return hit;
    const result = await fetch(request);
    if (result.status === 200) await cache.put(request, result.clone());
    return result;
  })());
});
