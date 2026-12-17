const CACHE_NAME = 'ipdiag-v4';
const ASSETS = [
  './',
  './index.html',
  './app.js',
  './site.webmanifest',
  './ipdiag.svg',
  './ipdiag-180.png',
  './ipdiag-192.png',
  './ipdiag-512.png'
];

// Chờ mạng tối đa bao nhiêu mili-giây trước khi dùng bản đã lưu (chỉ áp dụng khi đã có bản lưu).
// Wi-Fi yếu / treo -> app vẫn mở nhanh bằng bản cache. Muốn luôn chờ mạng thì đặt 0.
const NETWORK_TIMEOUT_MS = 3000;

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

// Chiến lược Network-First (chỉ cho file của chính app):
// 1. Có mạng -> Tải bản mới nhất từ server về dùng ngay & cập nhật đè vào cache
// 2. Mất mạng / mạng quá chậm -> Dùng bản đã lưu trong cache
//
// KHÔNG can thiệp vào: request không phải GET, request sang domain khác
// (Cloudflare của bài test mạng) và URL có tham số bắt đầu bằng "_" (_t, _dl, _up...)
// để số liệu Ping / Down / Up không bị lệch và cache không bị đầy rác.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== self.location.origin) return;
  for (const key of url.searchParams.keys()) {
    if (key.startsWith('_')) return;
  }

  e.respondWith(networkFirst(e, req));
});

async function networkFirst(e, req) {
  const cache = await caches.open(CACHE_NAME);
  let cached = await cache.match(req, { ignoreSearch: true });
  if (!cached && req.mode === 'navigate') {
    cached = await cache.match('./index.html');
  }

  // cache: 'no-cache' = luôn hỏi lại server xem có bản mới không (host như GitHub Pages hay giữ bản cũ ~10 phút)
  const network = fetch(req, { cache: 'no-cache' }).then((res) => {
    if (res && res.ok) {
      cache.put(req, res.clone()).catch(() => {});
    }
    return res;
  });
  // Giữ service worker sống cho tới khi cập nhật cache xong (kể cả khi đã trả bản cũ)
  e.waitUntil(network.catch(() => {}));

  if (!cached) return network; // Chưa có bản lưu -> bắt buộc chờ mạng

  const fallbackOnError = network.catch(() => cached);
  if (!NETWORK_TIMEOUT_MS) return fallbackOnError;

  const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), NETWORK_TIMEOUT_MS));
  return Promise.race([fallbackOnError, timeout]);
}