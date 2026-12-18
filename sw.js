// 离线缓存（R59）：网络优先——联网时总拿最新的，断网时用上次缓存的；缓存里只有加密后的内容，解开要密钥。
// 稿件文件名（e/0.bin…）每次发布会换内容，所以不能「缓存优先」，否则会拿到对不上号的旧稿。
const C = 'dd-panel-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(r)
      .then((res) => { if (res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put(u.pathname, cp)); } return res; })
      .catch(() => caches.match(u.pathname).then((m) => m || Response.error()))
  );
});
