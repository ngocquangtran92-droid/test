const CACHE_NAME = 'ipdiag-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './site.webmanifest',
  './ipdiag.svg',
  './ipdiag-180.png',
  './ipdiag-192.png'
];

// 1. Cài đặt và lưu toàn bộ file vào bộ nhớ máy
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

// 2. Xóa bộ nhớ cũ nếu bạn nâng cấp phiên bản mới
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) =>
      Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});

// 3. Chặn yêu cầu mạng: Ưu tiên lấy từ bộ nhớ máy trước (chạy Offline)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});