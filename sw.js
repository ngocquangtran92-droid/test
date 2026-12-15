const CACHE_NAME = 'ipdiag-v1';
const ASSETS = [
  './',
  './index.html',
  './site.webmanifest',
  './ipdiag.svg',
  './ipdiag-180.png',
  './ipdiag-192.png'
];

// Cài đặt và lưu sẵn các file vào bộ nhớ máy để chạy Offline
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Chiến lược Network-First:
// 1. Có mạng -> Tải bản mới nhất từ server về dùng ngay & cập nhật đè vào cache
// 2. Mất mạng (Offline) -> Tự động móc bản đã lưu trong cache ra chạy
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, resClone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});