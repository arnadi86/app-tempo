
// ===================================
// APP TEMPO
// FILE: pengaturan.js
// ===================================

import { mintaIzinNotifikasi } from "./pengingat.js";


// ===================================
// TAMPILKAN STATUS NOTIFIKASI
// ===================================

export function renderPengaturan() {

  const status = document.getElementById("statusPengingat");
  const tombol = document.getElementById("btnPengingat");

  if (!status || !tombol) return;

  if (!("Notification" in window)) {

    status.textContent = "Notifikasi tidak didukung perangkat ini.";
    tombol.textContent = "Tidak Tersedia";
    tombol.disabled = true;

    return;
  }

  tombol.disabled = false;

  if (Notification.permission === "granted") {

    status.textContent = "Notifikasi sudah diizinkan.";
    tombol.textContent = "Notifikasi Aktif";

  } else if (Notification.permission === "denied") {

    status.textContent = "Notifikasi diblokir. Ubah izin melalui pengaturan browser.";
    tombol.textContent = "Izin Diblokir";

  } else {

    status.textContent = "Notifikasi belum diizinkan.";
    tombol.textContent = "Aktifkan Notifikasi";

  }

}


// ===================================
// INISIALISASI PENGATURAN
// ===================================

export function inisialisasiPengaturan() {

  const tombol = document.getElementById("btnPengingat");

  if (!tombol) return;

  tombol.addEventListener("click", async function() {

    if (
      "Notification" in window &&
      Notification.permission === "denied"
    ) {
      return;
    }

    tombol.disabled = true;
    tombol.textContent = "Memproses...";

    await mintaIzinNotifikasi();

    renderPengaturan();

  });

  renderPengaturan();

}
