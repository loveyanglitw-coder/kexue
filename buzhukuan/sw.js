// 補助款：離線用的 Service Worker
// 網頁檔：先連網路拿最新版，沒網路時用上次存的；Firebase 程式庫、字型、Excel 工具：用存好的（網址有版本號）
// Firebase 的資料連線（googleapis）不經過這裡，由 Firestore 自己的離線快取處理
const CACHE = 'bzk-v1';
const SHELL = ['./', './index.html', './firebase-config.js', './manifest.json', './icon-192.png', './icon-512.png',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bzk-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const cacheFirst = async req => {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) (await caches.open(CACHE)).put(req, res.clone());
  return res;
};
const networkFirst = async (req, fallback) => {
  try {
    const res = await fetch(req);
    if (res && res.ok) (await caches.open(CACHE)).put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await caches.match(req, { ignoreSearch: true }) || (fallback && await caches.match(fallback));
    if (hit) return hit;
    throw err;
  }
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (['www.gstatic.com', 'fonts.gstatic.com', 'fonts.googleapis.com', 'cdnjs.cloudflare.com'].includes(u.hostname)) {
    e.respondWith(cacheFirst(req));
    return;
  }
  if (u.origin === self.location.origin) {
    e.respondWith(networkFirst(req, req.mode === 'navigate' ? './index.html' : null));
  }
  // 其他（Firebase 登入與資料庫連線等）不攔截
});
