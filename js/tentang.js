
// ===================================
// APP TEMPO
// FILE: tentang.js
// ===================================


// ===================================
// AMBIL VERSI DARI SERVICE WORKER
// ===================================

export async function ambilVersiAplikasi() {

  if (!("serviceWorker" in navigator)) {
    return null;
  }

  try {

    const registrasi = await navigator.serviceWorker.ready;

    const pekerja =
      navigator.serviceWorker.controller ||
      registrasi.active;

    if (!pekerja) return null;

    return await new Promise(function(resolve) {

      const kanal = new MessageChannel();

      const batasWaktu = setTimeout(function() {
        kanal.port1.close();
        resolve(null);
      }, 3000);

      kanal.port1.onmessage = function(event) {

        clearTimeout(batasWaktu);
        kanal.port1.close();

        const cacheName = event.data;

        const versi = String(cacheName)
          .replace(/^tempo-v/i, "");

        resolve(versi);

      };

      pekerja.postMessage("CEK_VERSI", [kanal.port2]);

    });

  } catch (error) {

    console.error("Gagal mengambil versi aplikasi:", error);

    return null;

  }

}


// ===================================
// TAMPILKAN INFORMASI VERSI
// ===================================

export async function renderTentang() {

  const elemenVersi = document.getElementById("versiAppTempo");

  if (!elemenVersi) return;

  const versi = await ambilVersiAplikasi();

  if (versi) {
    elemenVersi.textContent = versi;
  }

}
