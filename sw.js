const CACHE_NAME = "tempo-v1.0.9";
const CACHE_PREFIX = "tempo-";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./manifest.json",
  
  // JavaScript Modules
  "./js/app.js",
  "./js/database.js",
  "./js/agenda.js",
  "./js/countdown.js",
  "./js/pengulangan.js",
  "./js/pengingat.js",
  "./js/render.js",
  "./js/modal.js",
  "./js/pengaturan.js",
  "./js/tentang.js",
  "./js/bagikan.js",
  "./js/dukungan.js",
  "./js/utility.js",
  "./js/form-agenda.js",
  "./js/simpan-agenda.js",
  "./js/edit-agenda.js",
  "./js/update-agenda.js",
  "./js/hapus-agenda.js",
  "./js/riwayat-agenda.js",
  "./js/selesaikan-agenda.js",
  "./js/render-riwayat.js",
  "./js/alert-custom.js",
  
  // Ikon aplikasi
  "./icons/icon-48.png",
  "./icons/icon-96.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/badge-96.png",
  
  // Preview sosial media
  "./og-tempo.png",
  
  // font awesome
  "./fonts/css/all.min.css",
  "./fonts/webfonts/fa-brands-400.woff2",
  "./fonts/webfonts/fa-regular-400.woff2",
  "./fonts/webfonts/fa-solid-900.woff2",
  "./fonts/webfonts/fa-v4compatibility.woff2"
];

// ===================================
// INSTALL
// ===================================

self.addEventListener("install", event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(FILES_TO_CACHE);
    })()
  );
});

// ===================================
// ACTIVATE
// ===================================

self.addEventListener("activate", event => {

  event.waitUntil(
    (async () => {

      const keys = await caches.keys();

      await Promise.all(

        keys
          .filter(key =>
            key.startsWith(CACHE_PREFIX) &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))

      );

      await self.clients.claim();

    })()
  );

});

// ===================================
// FETCH
// ===================================

self.addEventListener("fetch", event => {

  const request = event.request;
  const url = new URL(request.url);

  // Hanya menangani file dalam folder aplikasi
  if (!url.href.startsWith(self.registration.scope)) return;

  // Jangan menangani selain GET
  if (request.method !== "GET") return;

  // ===================================
  // NETWORK FIRST
  // ===================================

  event.respondWith(
    (async () => {

      try {

        const response = await fetch(
          new Request(request, {
            cache: "no-store"
          })
        );

        if (response.ok) {

          const cache = await caches.open(CACHE_NAME);

          await cache.put(request, response.clone());

          return response;

        }

        const cached = await caches.match(request);

        return cached || response;

      } catch (error) {

        const cached = await caches.match(request);

        if (cached) return cached;

        if (request.mode === "navigate") {

          return caches.match("./index.html");

        }

        return new Response("Anda sedang offline.", {
          status: 503,
          statusText: "Offline"
        });

      }

    })()
  );

});

// ===================================
// AKTIFKAN UPDATE ATAS PERMINTAAN
// ===================================

self.addEventListener("message", event => {

  if (event.data === "CEK_VERSI") {

    event.ports[0]?.postMessage(CACHE_NAME);

  }

  if (event.data === "AKTIFKAN_UPDATE") {

    self.skipWaiting();

  }

});

// ===================================
// KLIK NOTIFIKASI
// ===================================

/*
self.addEventListener("notificationclick", event => {
  
  event.notification.close();
  
  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async clientList => {
      
      for (const client of clientList) {
        
        if ("focus" in client) {
          
          await client.focus();
          
          client.postMessage({
            aksi: "BUKA_HALAMAN_AGENDA"
          });
          
          return;
        }
        
      }
      
      return self.clients.openWindow("./");
      
    })
  );
  
});
*/


self.addEventListener("notificationclick", event => {

  const data = event.notification.data || {};

  event.notification.close();

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async clientList => {

      for (const client of clientList) {

        if ("focus" in client) {

          await client.focus();

          client.postMessage({
            aksi: "PENGINGAT_DIKLIK",
            kunciPengingat: data.kunciPengingat || null
          });

          client.postMessage({
            aksi: "BUKA_HALAMAN_AGENDA"
          });

          return;
        }

      }

      const url = new URL("./", self.registration.scope);

      url.searchParams.set("buka", "agenda");

      if (data.kunciPengingat) {
        url.searchParams.set(
          "pengingatDiklik",
          data.kunciPengingat
        );
      }

      return self.clients.openWindow(url.href);

    })
  );

});
