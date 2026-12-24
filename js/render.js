
 // ===================================
 // APP TEMPO
 // FILE: render.js
 // ===================================

import {
  formatTanggalSingkat,
  formatJam,
  duaDigit,
  selisihHari
} from "./utility.js";

import { hitungMundur } from "./countdown.js";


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
// WAKTU TARGET AGENDA
// ===================================

function waktuTarget(agenda) {

  if (agenda.waktu) {
    return `${agenda.tanggal}T${agenda.waktu}:00`;
  }

  return `${agenda.tanggal}T00:00:00`;

}


// ===================================
// STATUS AGENDA
// ===================================

function statusAgenda(agenda) {

  const sekarang = new Date();

  const tanggalHariIni = formatTanggalDatabaseLokal(sekarang);

  if (agenda.tanggal > tanggalHariIni) {
    return "akan";
  }

  if (agenda.tanggal < tanggalHariIni) {
    return "lewat";
  }

  if (agenda.waktu) {

    const target = new Date(
      `${agenda.tanggal}T${agenda.waktu}:00`
    );

    if (sekarang < target) {
      return "akan";
    }

  }

  return "berlangsung";

}


// ===================================
// FORMAT TANGGAL LOKAL
// ===================================

function formatTanggalDatabaseLokal(tanggal) {

  const tahun = tanggal.getFullYear();

  const bulan = String(tanggal.getMonth() + 1).padStart(2, "0");

  const hari = String(tanggal.getDate()).padStart(2, "0");

  return `${tahun}-${bulan}-${hari}`;

}


// ===================================
// LABEL PENGULANGAN
// ===================================

function labelPengulangan(agenda) {

  const jenis = agenda.pengulangan;

  const label = {
    tidak: "Tidak berulang",
    harian: "Setiap hari",
    mingguan: "Setiap minggu",
    bulanan: "Setiap bulan",
    tahunan: "Setiap tahun"
  };

  if (jenis === "interval") {

    const jumlah = Number(agenda.intervalJumlah) || 1;
    const satuan = agenda.intervalSatuan || "hari";

    return `Setiap ${jumlah} ${satuan}`;

  }

  return label[jenis] || "Tidak berulang";

}


// ===================================
// URUTKAN AGENDA
// ===================================

function urutkanAgenda(daftarAgenda) {

  return [...daftarAgenda].sort(function(a, b) {

    const tanggalA = new Date(waktuTarget(a));
    const tanggalB = new Date(waktuTarget(b));

    return tanggalA - tanggalB;

  });

}


// ===================================
// BUAT KARTU AGENDA
// ===================================

function buatKartuAgenda(agenda) {

  const judul = amankanTeks(agenda.judul);

  const tanggal = formatTanggalSingkat(agenda.tanggal);

  const waktu = agenda.waktu
    ? formatJam(agenda.waktu)
    : "";
    
  const catatan = agenda.catatan ?
  amankanTeks(agenda.catatan) :
  "";

  const pengulangan = labelPengulangan(agenda);

  const status = statusAgenda(agenda);

  let keterangan = "";

  if (status === "akan") {

    const sisaHari = selisihHari(agenda.tanggal);

    keterangan = sisaHari > 0
      ? `${sisaHari} hari lagi`
      : "Hari ini";

  } else if (status === "berlangsung") {

    keterangan = "Sedang Berlangsung";

  } else {

    keterangan = "Sudah lewat";

  }

  return `
    <div class="agenda-item" data-id="${Number(agenda.id)}">

      <div class="agenda-item-atas">

        <div class="agenda-item-info">

          <h4>${judul}</h4>

          <p>
            <i class="fa-regular fa-calendar"></i>
            ${tanggal}</p>
          
          ${waktu ? `<p>
            <i class="fa-regular fa-clock"></i>
            ${amankanTeks(waktu)}</p>` : "" }
          
          ${catatan ? `
            <p class="agenda-catatan">
              <i class="fa-regular fa-rectangle-list"></i>
              ${catatan}</p>
          ` : "" }

        </div>

        <div class="agenda-sisa">
          ${keterangan}
        </div>

      </div>

      <div class="agenda-item-bawah">

        <span>${amankanTeks(pengulangan)}</span>

        <div class="agenda-aksi">

          <button
            type="button"
            class="btn-selesai-agenda"
            data-aksi="selesai"
            aria-label="Selesaikan agenda">
            <i class="fa-solid fa-check"></i>
            Selesai
          </button>

          <button
            type="button"
            class="btn-edit-agenda"
            data-aksi="edit"
            aria-label="Edit agenda">
            <i class="fa-solid fa-pen"></i>
          </button>

          <button
            type="button"
            class="btn-hapus-agenda"
            data-aksi="hapus"
            aria-label="Hapus agenda">
            <i class="fa-solid fa-trash-can"></i>
          </button>

        </div>

      </div>

    </div>
  `;

}


// ===================================
// RENDER DAFTAR AGENDA
// ===================================

export function renderAgenda(daftarAgenda) {

  const containerBeranda = document.getElementById("daftarAgendaBeranda");
  const containerAgenda = document.getElementById("daftarAgenda");

  const agendaAktif = urutkanAgenda(
    daftarAgenda.filter(function(agenda) {
      return agenda.status === "aktif";
    })
  );

  const tampilanKosong = `
    <div class="agenda-kosong">
      <div class="agenda-icon">
        <i class="fa-regular fa-calendar"></i>
      </div>
      <h3>Belum ada agenda</h3>
      <p>Agenda pentingmu akan ditampilkan di sini.</p>
    </div>
  `;

  if (containerBeranda) {

    const agendaBeranda = agendaAktif.slice(0, 5);

    containerBeranda.innerHTML = agendaBeranda.length
      ? agendaBeranda.map(buatKartuAgenda).join("")
      : tampilanKosong;

  }

  if (containerAgenda) {

    containerAgenda.innerHTML = agendaAktif.length
      ? agendaAktif.map(buatKartuAgenda).join("")
      : tampilanKosong;

  }

}


// ===================================
// PILIH AGENDA COUNTDOWN TERDEKAT
// ===================================

export function agendaCountdownTerdekat(daftarAgenda) {

  const agendaAktif = daftarAgenda.filter(function(agenda) {

    if (agenda.status !== "aktif") return false;

    const status = statusAgenda(agenda);

    return status !== "lewat";

  });

  const hasil = urutkanAgenda(agendaAktif);

  return hasil.length > 0 ? hasil[0] : null;

}


// ===================================
// RENDER COUNTDOWN UTAMA
// ===================================

export function renderCountdown(agenda) {

  const container = document.getElementById("countdownUtama");

  if (!container) return;

  if (!agenda) {

    container.innerHTML = `
      <div class="countdown-kosong">
        <div class="countdown-icon">
          <i class="fa-solid fa-hourglass-end"></i>
        </div>
        <h3>Belum ada hitung mundur</h3>
        <p>Tambahkan agenda penting untuk mulai menghitung waktu.</p>
      </div>
    `;

    return;

  }

  const status = statusAgenda(agenda);

  if (status === "berlangsung") {

    container.innerHTML = `
      <div class="countdown-isi">

        <p class="countdown-label">AGENDA TERDEKAT</p>

        <h3>${amankanTeks(agenda.judul)}</h3>

        <p class="countdown-tanggal">
          ${formatTanggalSingkat(agenda.tanggal)}
          ${agenda.waktu ? " • " + amankanTeks(formatJam(agenda.waktu)) : ""}
        </p>

        <h3>Sedang Berlangsung</h3>

      </div>
    `;

    return;

  }

  const data = hitungMundur(
    agenda.tanggal,
    agenda.waktu || "00:00"
  );

  if (!data) {

    container.innerHTML = `
      <div class="countdown-kosong">
        <h3>Data waktu tidak valid</h3>
      </div>
    `;

    return;

  }

  container.innerHTML = `
    <div class="countdown-isi">

      <p class="countdown-label">AGENDA TERDEKAT</p>

      <h3>${amankanTeks(agenda.judul)}</h3>

      <p class="countdown-tanggal">
        ${formatTanggalSingkat(agenda.tanggal)}
        ${agenda.waktu ? " • " + amankanTeks(formatJam(agenda.waktu)) : ""}
      </p>

      <div class="countdown-angka">

        <div>
          <strong>${data.hari}</strong>
          <small>Hari</small>
        </div>

        <div>
          <strong>${duaDigit(data.jam)}</strong>
          <small>Jam</small>
        </div>

        <div>
          <strong>${duaDigit(data.menit)}</strong>
          <small>Menit</small>
        </div>

        <div>
          <strong>${duaDigit(data.detik)}</strong>
          <small>Detik</small>
        </div>

      </div>

    </div>
  `;

}
