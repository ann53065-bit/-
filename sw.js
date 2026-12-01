/* 煎和鍋貼 PWA Service Worker
 * - 頁面：網路優先（確保看到最新版），離線時改用快取
 * - 圖示、海報等站內檔案：預先快取
 * - CDN（Tailwind、Lucide、Three.js、字型、圖片）：先用快取、背景更新
 * 每次修改網站檔案後，請把 VERSION 加一，舊快取會自動清除。
 */
const VERSION = 'v4';
const CACHE = `jianhe-${VERSION}`;
const PRECACHE = [
  './',
  './index.html',
  './order.html',
  './config.js',
  './manifest.webmanifest',
  './images/hero-poster.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('jianhe-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!url.protocol.startsWith('http')) return;

  // 訂單 API（Google Apps Script）：永遠直接連線，不快取，才能查到最新狀態
  if (/(^|\.)script\.google(usercontent)?\.com$/.test(url.hostname)) return;

  // 頁面導覽與設定檔：網路優先，離線時改用快取（依頁面路徑，忽略 ?no= 等參數）
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('/config.js'))) {
    const key = url.origin + url.pathname;
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
          return res;
        })
        .catch(() => caches.match(key, { ignoreSearch: true })
          .then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // 其他資源：先用快取，背景更新
  event.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(req).then(cached => {
        const network = fetch(req)
          .then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; })
          .catch(() => cached);
        return cached || network;
      })
    )
  );
});
