const V = 'mypath-v24';
const CORE = ['./', 'index.html', 'styles.css?v=24', 'app.js?v=24', 'manifest.webmanifest', 'icons/logo.svg', 'icons/logo-mark.svg', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// شبكة أولاً: عشان أي تحديث يوصل للجهاز فوراً، والكاش بس لما ما في إنترنت
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(fetch(e.request).then(res => {
    if (same && res && res.status === 200) {
      const copy = res.clone();
      caches.open(V).then(c => c.put(e.request, copy)).catch(() => {});
    }
    return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))));
});
