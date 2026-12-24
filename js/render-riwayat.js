
// ===================================
// APP TEMPO
// FILE: render-riwayat.js
// ===================================

import { ambilSemuaRiwayat } from "./riwayat-agenda.js";

import { formatTanggalSingkat } from "./utility.js";


// ===================================
// AMANKAN TEKS HTML
// ===================================

function amankanTeks(teks) {

  return String(teks ?? "").replace(/[&<>"']/g, function(karakter) {

    const karakterHTML = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return karakterHTML[karakter];

  });

}


// ===================================
// FORMAT TANGGAL PENYELESAIAN
// ===================================

function formatWaktuSelesai(tanggal) {

  if (!tanggal) return "-";

  const waktu = new Date(tanggal);

  if (isNaN(waktu.getTime())) return "-";

  return waktu.toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

}


// ===================================
// RENDER RIWAYAT
// ===================================

export async function renderRiwayat() {

  const container = document.getElementById("daftarRiwayat");

  if (!container) return;

  const daftarRiwayat = await ambilSemuaRiwayat();

  if (!daftarRiwayat || daftarRiwayat.length === 0) {

    container.innerHTML = `
      <div class="agenda-kosong">
        <div class="agenda-icon">
          <i class="fa-regular fa-clock"></i>
        </div>
        <h3>Belum ada riwayat</h3>
        <p>Agenda yang diselesaikan akan muncul di sini.</p>
      </div>
    `;

    return;

  }

  container.innerHTML = daftarRiwayat.map(function(agenda) {

    return `
      <div class="agenda-item">

        <div class="agenda-item-atas">

          <div class="agenda-item-info">

            <h4>${amankanTeks(agenda.judul)}</h4>

            <p>
              <i class="fa-regular fa-calendar"></i>
              ${formatTanggalSingkat(agenda.tanggal)}
            </p>

            <p>
              <i class="fa-solid fa-check"></i>
              Selesai: ${formatWaktuSelesai(agenda.diselesaikan)}
            </p>

          </div>

          <div class="agenda-sisa">
            Selesai
          </div>

        </div>

        ${agenda.catatan ? `
          <div class="riwayat-catatan">
            ${amankanTeks(agenda.catatan)}
          </div>
        ` : ""}

      </div>
    `;

  }).join("");

}