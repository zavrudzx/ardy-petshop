/* =========================================================
   Service Worker — Ardy Petshop PWA
   Memenuhi syarat instalasi PWA & caching aset utama
   ========================================================= */
const CACHE_NAME = "ardy-petshop-pwa-v6";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/icons.js",
  "./js/data.js",
  "./js/app.js",
  "./assets/favicon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_ASSETS) {
        try {
          await cache.add(url);
        } catch (err) {
          // Abaikan jika salah satu aset opsional gagal agar instalasi tetap sukses
        }
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Navigasi halaman & kode aplikasi: Network-first agar pembaruan GitHub Pages langsung terlihat,
  // namun tetap bisa dibuka saat offline dari cache
  const isAppShell =
    req.mode === "navigate" ||
    url.origin === self.location.origin &&
    /\.(html|css|js|json)$/i.test(url.pathname);

  if (isAppShell) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Gambar (foto karyawan/ikon) & font: Cache-first dengan pembaruan di latar belakang
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => new Response("", { status: 408, statusText: "Offline" }));
    })
  );
});
