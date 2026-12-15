/* Offline support. Voice recordings are saved the first time they play, so a replayed tour works offline too. Pages: fresh from the network when online, saved copy when offline.
   Images, styles and scripts: saved copy first (they rarely change), refreshed in the background.
   Bump VERSION to throw away all saved copies. */
const VERSION = 'v2';
const PAGES = `pages-${VERSION}`, FILES = `files-${VERSION}`;
const START = ['/', '/about/', '/work/file-share/', '/work/bandwidth-auction/', '/work/svastha/', '/work/hobbyme/', '/404.html'];

self.addEventListener('install', e => {
  // each page is saved on its own, so one missing page never stops offline support from installing
  e.waitUntil(caches.open(PAGES).then(c => Promise.all(START.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => !k.endsWith(VERSION)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const sameSite = url.origin === location.origin, fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameSite && !fonts) return;

  if (req.mode === 'navigate' || (sameSite && req.headers.get('accept')?.includes('text/html'))) {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); if (res.ok) caches.open(PAGES).then(c => c.put(req, copy)); return res; })
      .catch(async () => (await caches.match(req, { ignoreSearch: true })) || (await caches.match(url.pathname.replace(/\/?$/, '/'))) || caches.match('/404.html')));
    return;
  }
  e.respondWith(caches.open(FILES).then(async c => {
    const hit = await c.match(req);
    const fresh = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || fresh;
  }));
});
