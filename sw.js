const CACHE_NAME = "tempo-v1.0.26";
const CACHE_PREFIX = "tempo-";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./manifest.json",
  
  // JavaScript Modules
  "./js/app.js",
  "./js/database.js",
  "./js/database-pengingat.js",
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
// BUKA DATABASE APP TEMPO
// ===================================

function bukaDatabaseTempo() {

  return new Promise((resolve, reject) => {

    const request = indexedDB.open("DatabaseTempo", 3);

    request.onupgradeneeded = function(event) {

      const db = event.target.result;

      if (!db.objectStoreNames.contains("agenda")) {

        const store = db.createObjectStore("agenda", {
          keyPath: "id",
          autoIncrement: true
        });

        store.createIndex("tanggal", "tanggal", {
          unique: false
        });

        store.createIndex("status", "status", {
          unique: false
        });

      }

      if (!db.objectStoreNames.contains("riwayat")) {

        const store = db.createObjectStore("riwayat", {
          keyPath: "id",
          autoIncrement: true
        });

        store.createIndex("tanggal", "tanggal", {
          unique: false
        });

        store.createIndex("agendaId", "agendaId", {
          unique: false
        });

      }

      if (!db.objectStoreNames.contains("pengingat")) {

        const store = db.createObjectStore("pengingat", {
          keyPath: "kunci"
        });

        store.createIndex("agendaId", "agendaId", {
          unique: false
        });

        store.createIndex("tanggalAgenda", "tanggalAgenda", {
          unique: false
        });

      }

    };

    request.onsuccess = function() {

      const db = request.result;

      db.onversionchange = function() {
        db.close();
      };

      resolve(db);

    };

    request.onerror = function() {
      reject(request.error);
    };

    request.onblocked = function() {
      console.warn("Pembukaan database dari Service Worker terblokir.");
    };

  });

}


// ===================================
// SIMPAN STATUS PENGINGAT
// ===================================

async function simpanStatusPengingat(data) {

  const db = await bukaDatabaseTempo();

  return new Promise((resolve, reject) => {

    const transaksi = db.transaction(
      ["pengingat"],
      "readwrite"
    );

    const store = transaksi.objectStore("pengingat");

    store.put(data);

    transaksi.oncomplete = function() {
      db.close();
      resolve(true);
    };

    transaksi.onerror = function() {
      db.close();
      reject(transaksi.error);
    };

    transaksi.onabort = function() {
      db.close();
      reject(transaksi.error || new Error("Transaksi dibatalkan."));
    };

  });

}


// ===================================
// AMBIL SEMUA AGENDA AKTIF
// ===================================

async function ambilSemuaAgendaAktif() {

  const db = await bukaDatabaseTempo();

  return new Promise((resolve, reject) => {

    const transaksi = db.transaction(
      ["agenda"],
      "readonly"
    );

    const store = transaksi.objectStore("agenda");

    const request = store.getAll();

    request.onsuccess = function() {

      const daftarAgenda = request.result || [];

      resolve(
        daftarAgenda.filter(agenda =>
          agenda.status === "aktif"
        )
      );

    };

    request.onerror = function() {
      reject(request.error);
    };

    transaksi.oncomplete = function() {
      db.close();
    };

    transaksi.onerror = function() {
      db.close();
      reject(transaksi.error);
    };

  });

}


// ===================================
// CEK STATUS PENGINGAT
// ===================================

async function sudahAdaStatusPengingat(kunci) {

  const db = await bukaDatabaseTempo();

  return new Promise((resolve, reject) => {

    const transaksi = db.transaction(
      ["pengingat"],
      "readonly"
    );

    const store = transaksi.objectStore("pengingat");

    const request = store.get(kunci);

    request.onsuccess = function() {
      resolve(Boolean(request.result));
    };

    request.onerror = function() {
      reject(request.error);
    };

    transaksi.oncomplete = function() {
      db.close();
    };

    transaksi.onerror = function() {
      db.close();
      reject(transaksi.error);
    };

  });

}


// ===================================
// KIRIM NOTIFIKASI LATAR BELAKANG
// ===================================

async function kirimNotifikasiLatarBelakang(
  judul,
  pesan,
  kunciPengingat = null,
  jenisNotifikasi = "pengingat"
) {

  try {

    await self.registration.showNotification(
      judul,
      {
        body: pesan,
        icon: "./icons/icon-192.png",
        badge: "./icons/badge-96.png",
        data: {
          kunciPengingat,
          jenisNotifikasi
        }
      }
    );

    return true;

  } catch (error) {

    console.error(
      "Gagal mengirim notifikasi latar belakang:",
      error
    );

    return false;

  }

}

/*
async function kirimNotifikasiLatarBelakang(
  judul,
  pesan,
  kunciPengingat = null
) {

  try {

    await self.registration.showNotification(
      judul,
      {
        body: pesan,
        icon: "./icons/icon-192.png",
        badge: "./icons/badge-96.png",
        data: {
          kunciPengingat
        }
      }
    );

    return true;

  } catch (error) {

    console.error(
      "Gagal mengirim notifikasi latar belakang:",
      error
    );

    return false;

  }

}
*/


// ===================================
// CATAT PENGIRIMAN PENGINGAT
// ===================================

async function catatPengirimanPengingat(
  kunci,
  agenda,
  jenis,
  hariIni
) {

  await simpanStatusPengingat({

    kunci: kunci,

    agendaId: agenda.id,

    tanggalAgenda: agenda.tanggal,

    jenis: jenis,

    tanggalKirim: hariIni,

    status: "terkirim",

    diklik: false

  });

}


// ===================================
// TANGGAL HARI INI
// ===================================

function tanggalHariIni() {

  const sekarang = new Date();

  const tahun = sekarang.getFullYear();

  const bulan = String(
    sekarang.getMonth() + 1
  ).padStart(2, "0");

  const tanggal = String(
    sekarang.getDate()
  ).padStart(2, "0");

  return `${tahun}-${bulan}-${tanggal}`;

}


// ===================================
// PERIKSA PEMBARUAN APP TEMPO
// ===================================

async function periksaPembaruanLatarBelakang() {

  try {

    // Ambil file Service Worker terbaru dari server
    const url = new URL(
      "./sw.js",
      self.registration.scope
    );

    url.searchParams.set("cekVersi", Date.now());

    const response = await fetch(url.href, {
      method: "GET",
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Gagal mengambil sw.js terbaru.");
    }

    const isiFile = await response.text();

    // Ambil CACHE_NAME dari file terbaru
    const hasil = isiFile.match(
      /const\s+CACHE_NAME\s*=\s*["']([^"']+)["']/
    );

    if (!hasil) {
      throw new Error("CACHE_NAME tidak ditemukan.");
    }

    const versiOnline = hasil[1];

    // ===================================
    // BANDINGKAN NOMOR VERSI
    // ===================================
    
    function pecahVersi(versi) {
      
      const hasil = versi.match(
        /^tempo-v(\d+)\.(\d+)\.(\d+)$/
      );
      
      if (!hasil) return null;
      
      return [
        Number(hasil[1]),
        Number(hasil[2]),
        Number(hasil[3])
      ];
      
    }
    
    const versiLama = pecahVersi(CACHE_NAME);
    const versiBaru = pecahVersi(versiOnline);
    
    if (!versiLama || !versiBaru) return;
    
    const versiLebihBaru =
      versiBaru[0] > versiLama[0] ||
      (
        versiBaru[0] === versiLama[0] &&
        versiBaru[1] > versiLama[1]
      ) ||
      (
        versiBaru[0] === versiLama[0] &&
        versiBaru[1] === versiLama[1] &&
        versiBaru[2] > versiLama[2]
      );
    
    // Hanya lanjut jika versi online lebih tinggi
    if (!versiLebihBaru) return;

    /*
    if (versiOnline === CACHE_NAME) return;
    */

    // Kunci khusus untuk setiap versi pembaruan
    const kunci =
      `tempo-notifikasi-pembaruan-${versiOnline}`;

    // Cegah notifikasi versi yang sama berulang
    if (await sudahAdaStatusPengingat(kunci)) return;

    // Kirim notifikasi pembaruan
    const berhasil = await kirimNotifikasiLatarBelakang(
      "APP TEMPO - Pembaruan Tersedia",
      `Versi terbaru ${versiOnline.replace("tempo-v", "")} tersedia. Ketuk untuk memperbarui aplikasi.`,
      null,
      "pembaruan"
    );
    /*
    const berhasil = await kirimNotifikasiLatarBelakang(
      "APP TEMPO - Pembaruan Tersedia",
      `Versi terbaru ${versiOnline.replace("tempo-v", "")} tersedia. Ketuk untuk memperbarui aplikasi.`,
      null
    );
    */

    // Catat jika notifikasi berhasil dikirim
    if (berhasil) {

      await simpanStatusPengingat({
        kunci: kunci,
        versi: versiOnline,
        status: "terkirim",
        tanggalKirim: tanggalHariIni()
      });

    }

  } catch (error) {

    console.error(
      "Gagal memeriksa pembaruan APP TEMPO:",
      error
    );

  }

}


// ===================================
// PERIKSA PENGINGAT LATAR BELAKANG
// ===================================

async function periksaPengingatLatarBelakang() {

  try {

    const daftarAgenda = await ambilSemuaAgendaAktif();

    const sekarang = new Date();
    sekarang.setHours(0, 0, 0, 0);

    const hariIni = tanggalHariIni();

    for (const agenda of daftarAgenda) {

      if (!Array.isArray(agenda.pengingat)) continue;

      const target = new Date(
        agenda.tanggal + "T00:00:00"
      );

      if (Number.isNaN(target.getTime())) continue;

      const selisih = Math.round(
        (target.getTime() - sekarang.getTime()) /
        (1000 * 60 * 60 * 24)
      );

      // ===================================
      // AGENDA SUDAH TERLEWAT
      // ===================================

      if (selisih < 0) {

        if (!agenda.pengingat.includes(0)) continue;

        const terlambat = Math.abs(selisih);

        const kunci =
          `tempo-pengingat-terlewat-${agenda.id}-${agenda.tanggal}-${hariIni}`;

        if (await sudahAdaStatusPengingat(kunci)) continue;

        const pesan =
          `${agenda.judul} sudah melewati tanggalnya ${terlambat} hari. Segera periksa agenda ini.`;

        const berhasil = await kirimNotifikasiLatarBelakang(
          "APP TEMPO - Agenda Terlewat",
          pesan
        );

        if (berhasil) {
          await catatPengirimanPengingat(
            kunci,
            agenda,
            "terlewat",
            hariIni
          );
        }

        continue;

      }

      // ===================================
      // PENGINGAT SEBELUM HARI H
      // ===================================

      for (const jumlahHari of agenda.pengingat) {

        const hari = Number(jumlahHari);

        if (!Number.isFinite(hari) || hari < 0) continue;

        if (selisih > hari) continue;

        const kunciKlik =
          `tempo-pengingat-klik-${agenda.id}-${agenda.tanggal}-${hari}`;

        if (await sudahAdaStatusPengingat(kunciKlik)) continue;

        const kunciKirim =
          `tempo-pengingat-kirim-${agenda.id}-${agenda.tanggal}-${hari}-${hariIni}`;

        if (await sudahAdaStatusPengingat(kunciKirim)) continue;

        let pesan;

        if (hari === 0) {

          pesan = `Hari ini adalah hari H: ${agenda.judul}.`;

        } else {

          pesan =
            `Pengingat ${hari} hari sebelumnya: ${agenda.judul} akan tiba dalam ${selisih} hari.`;

        }

        const berhasil = await kirimNotifikasiLatarBelakang(
          "APP TEMPO",
          pesan,
          kunciKlik
        );

        if (berhasil) {

          await catatPengirimanPengingat(
            kunciKirim,
            agenda,
            `sebelum-${hari}`,
            hariIni
          );

        }

      }

    }

  } catch (error) {

    console.error(
      "Gagal memeriksa pengingat latar belakang:",
      error
    );

  }

}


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
// PERIODIC BACKGROUND SYNC
// ===================================

self.addEventListener("periodicsync", event => {
  
  if (event.tag === "tempo-pengingat") {
    
    event.waitUntil(
      (async function() {
        
        // Periksa pengingat agenda
        try {
          
          await periksaPengingatLatarBelakang();
          
        } catch (error) {
          
          console.error(
            "Gagal memeriksa pengingat agenda:",
            error
          );
          
        }
        
        // Periksa pembaruan aplikasi
        try {
          
          await periksaPembaruanLatarBelakang();
          
        } catch (error) {
          
          console.error(
            "Gagal memeriksa pembaruan aplikasi:",
            error
          );
          
        }
        
      })()
    );
    
  }
  
});
/*
self.addEventListener("periodicsync", event => {

  if (event.tag === "tempo-pengingat") {

    event.waitUntil(
      (async function() {

        // Periksa pengingat agenda
        await periksaPengingatLatarBelakang();

        // Periksa pembaruan aplikasi
        await periksaPembaruanLatarBelakang();

      })()
    );

  }

});
*/

/*
self.addEventListener("periodicsync", event => {

  if (event.tag === "tempo-pengingat") {

    event.waitUntil(
      periksaPengingatLatarBelakang()
    );

  }

});
*/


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

self.addEventListener("notificationclick", event => {
  
  const data = event.notification.data || {};
  
  event.notification.close();
  
  event.waitUntil((async function() {
    
    // ===================================
    // NOTIFIKASI PEMBARUAN APLIKASI
    // ===================================
    
    if (data.jenisNotifikasi === "pembaruan") {
      
      const url = new URL(
        "./",
        self.registration.scope
      );
      
      url.searchParams.set("buka", "pembaruan");
      
      const daftarClient = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true
      });
      
      for (const client of daftarClient) {
        
        if ("focus" in client) {
          
          await client.navigate(url.href);
          await client.focus();
          
          return;
          
        }
        
      }
      
      await self.clients.openWindow(url.href);
      
      return;
      
    }
    
    
    // ===================================
    // NOTIFIKASI PENGINGAT AGENDA
    // ===================================
    
    // Catat pengingat yang diklik
    if (data.kunciPengingat) {
      
      try {
        
        await simpanStatusPengingat({
          
          kunci: data.kunciPengingat,
          
          status: "diklik",
          
          diklik: true,
          
          tanggalKlik: new Date().toISOString()
          
        });
        
      } catch (error) {
        
        console.error(
          "Gagal mencatat klik pengingat:",
          error
        );
        
      }
      
    }
    
    // Cari aplikasi yang sudah terbuka
    const daftarClient = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });
    
    for (const client of daftarClient) {
      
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
    
    // Jika aplikasi belum terbuka
    const url = new URL("./", self.registration.scope);
    
    url.searchParams.set("buka", "agenda");
    
    if (data.kunciPengingat) {
      
      url.searchParams.set(
        "pengingatDiklik",
        data.kunciPengingat
      );
      
    }
    
    await self.clients.openWindow(url.href);
    
  })());
  
});
/*
self.addEventListener("notificationclick", event => {

  const data = event.notification.data || {};

  event.notification.close();

  event.waitUntil((async function() {

    // Catat pengingat yang diklik
    if (data.kunciPengingat) {

      try {

        await simpanStatusPengingat({

          kunci: data.kunciPengingat,

          status: "diklik",

          diklik: true,

          tanggalKlik: new Date().toISOString()

        });

      } catch (error) {

        console.error(
          "Gagal mencatat klik pengingat:",
          error
        );

      }

    }

    // Cari aplikasi yang sudah terbuka
    const daftarClient = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });

    for (const client of daftarClient) {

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

    // Jika aplikasi belum terbuka
    const url = new URL("./", self.registration.scope);

    url.searchParams.set("buka", "agenda");

    if (data.kunciPengingat) {

      url.searchParams.set(
        "pengingatDiklik",
        data.kunciPengingat
      );

    }

    await self.clients.openWindow(url.href);

  })());

});
*/

