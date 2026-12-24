// ===================================
 // APP TEMPO
 // FILE: app.js
 // ===================================

import { alertCustom } from './alert-custom.js';

import { bukaDatabaseTempo } from "./database.js";

import { simpanAgenda } from "./simpan-agenda.js";

import { bukaFormEditAgenda } from "./edit-agenda.js";

import { updateAgenda } from "./update-agenda.js";

import { hapusDataAgenda } from "./hapus-agenda.js";

import { selesaikanAgenda } from "./selesaikan-agenda.js";

import { renderRiwayat } from "./render-riwayat.js";

import {
  inisialisasiPilihanAgenda
} from "./form-agenda.js";

import {
  ambilSemuaAgenda,
  ubahAgenda
} from "./agenda.js";

import {
  perbaruiTanggalPengulangan
} from "./pengulangan.js";

import {
  periksaPengingat
} from "./pengingat.js";

import {
  renderAgenda,
  agendaCountdownTerdekat,
  renderCountdown
} from "./render.js";

import {
  bukaModal,
  tutupModal,
  inisialisasiModal
} from "./modal.js";


// ===================================
// VARIABEL APLIKASI
// ===================================

let daftarAgenda = [];

let prosesMuatAgenda = null;

let tanggalTerakhir = "";


// ===================================
// FORMAT TANGGAL HARI INI
// ===================================

function kunciTanggalHariIni() {

  const sekarang = new Date();

  const tahun = sekarang.getFullYear();

  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");

  const tanggal = String(sekarang.getDate()).padStart(2, "0");

  return `${tahun}-${bulan}-${tanggal}`;

}


// ===================================
// TAMPILKAN TANGGAL HARI INI
// ===================================

function tampilkanTanggalHariIni() {

  const elemenTanggal = document.getElementById("tanggalHariIni");

  if (!elemenTanggal) return;

  const sekarang = new Date();

  elemenTanggal.textContent = sekarang.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

}


// ===================================
// MEMUAT DATA AGENDA
// ===================================

async function muatAgenda() {

  if (prosesMuatAgenda) {
    return prosesMuatAgenda;
  }

  prosesMuatAgenda = (async function() {

    daftarAgenda = await ambilSemuaAgenda();

    // Perbarui agenda berulang yang sudah lewat
    for (const agenda of daftarAgenda) {

      const tanggalLama = agenda.tanggal;

      const hasil = perbaruiTanggalPengulangan(agenda);

      if (hasil && hasil.tanggal !== tanggalLama) {
        await ubahAgenda(hasil);
      }

    }

    // Ambil ulang data setelah pembaruan
    daftarAgenda = await ambilSemuaAgenda();

    // Tampilkan agenda
    renderAgenda(daftarAgenda);

    // Perbarui countdown
    perbaruiCountdown();

    // Periksa pengingat
    await periksaPengingat(daftarAgenda);

  })();

  try {

    await prosesMuatAgenda;

  } finally {

    prosesMuatAgenda = null;

  }

}


// ===================================
// PERBARUI COUNTDOWN
// ===================================

function perbaruiCountdown() {

  const agendaTerdekat = agendaCountdownTerdekat(daftarAgenda);

  renderCountdown(agendaTerdekat);

}


// ===================================
// PERIKSA PERGANTIAN TANGGAL
// ===================================

async function periksaPergantianTanggal() {

  const tanggalSekarang = kunciTanggalHariIni();

  if (tanggalSekarang === tanggalTerakhir) return;

  tanggalTerakhir = tanggalSekarang;

  tampilkanTanggalHariIni();

  try {

    await muatAgenda();

  } catch (error) {

    console.error("Gagal memperbarui agenda:", error);

  }

}


// ===================================
// NAVIGASI BAWAH
// ===================================

function inisialisasiNavigasi() {

  const tombolNavigasi = document.querySelectorAll(".nav-item");

  const sapaan = document.querySelector(".bagian-sapaan");
  const countdown = document.querySelector(".bagian-countdown");

  const agendaBeranda = document.querySelector(".bagian-agenda-beranda");
  const halamanAgenda = document.getElementById("halamanAgenda");

  const halamanRiwayat = document.getElementById("halamanRiwayat");

  const tombolTambah = document.getElementById("btnTambahAgenda");
  const tombolLihatSemua = document.getElementById("btnLihatSemua");


  // ===================================
  // NAVIGASI BAWAH
  // ===================================

  tombolNavigasi.forEach(function(tombol) {

    tombol.addEventListener("click", async function() {

      tombolNavigasi.forEach(function(item) {
        item.classList.remove("aktif");
      });

      tombol.classList.add("aktif");

      const id = tombol.id;


      // ===================================
      // HALAMAN BERANDA
      // ===================================

      if (id === "navBeranda") {

        sapaan.hidden = false;
        countdown.hidden = false;

        agendaBeranda.hidden = false;
        halamanAgenda.hidden = true;
        halamanRiwayat.hidden = true;

        tombolTambah.hidden = false;

      }


      // ===================================
      // HALAMAN AGENDA
      // ===================================

      else if (id === "navAgenda") {

        sapaan.hidden = true;
        countdown.hidden = true;

        agendaBeranda.hidden = true;
        halamanAgenda.hidden = false;
        halamanRiwayat.hidden = true;

        tombolTambah.hidden = false;

      }


      // ===================================
      // HALAMAN RIWAYAT
      // ===================================

      else if (id === "navRiwayat") {

        sapaan.hidden = true;
        countdown.hidden = true;

        agendaBeranda.hidden = true;
        halamanAgenda.hidden = true;
        halamanRiwayat.hidden = false;

        tombolTambah.hidden = true;

        await renderRiwayat();

      }

    });

  });


  // ===================================
  // TOMBOL LIHAT SEMUA
  // ===================================

  if (tombolLihatSemua) {

    tombolLihatSemua.addEventListener("click", function() {

      document.getElementById("navAgenda").click();

    });

  }

}


// ===================================
// TOMBOL MENU
// ===================================

function inisialisasiMenu() {

  const btnMenu = document.getElementById("btnMenu");

  if (!btnMenu) return;

  btnMenu.addEventListener("click", function() {

    alertCustom("Buka menu")
    
  });

}


// ===================================
// TOMBOL TAMBAH AGENDA
// ===================================

function inisialisasiTombolTambah() {
  
  const tombol = document.getElementById("btnTambahAgenda");
  
  if (!tombol) return;
  
  tombol.addEventListener("click", function() {
    
    const form = document.getElementById("formAgenda");
    const judulModal = document.getElementById("judulModalAgenda");
    const pengaturanPengulangan = document.getElementById("pengaturanPengulangan");
    const pengaturanInterval = document.getElementById("pengaturanInterval");
    
    // Reset formulir
    form.reset();
    
    // Atur kembali judul modal
    judulModal.textContent = "Tambah Agenda";
    
    // Sembunyikan pengaturan pengulangan
    pengaturanPengulangan.hidden = true;
    pengaturanInterval.hidden = true;
    
    // Buka modal
    bukaModal("modalAgenda");
    
  });
  
}


// ===================================
// SERVICE WORKER
// ===================================

function daftarkanServiceWorker() {

  if (!("serviceWorker" in navigator)) return;

  navigator.serviceWorker.register("./sw.js")
    .then(function() {
      console.log("Service Worker APP TEMPO aktif.");
    })
    .catch(function(error) {
      console.error("Service Worker gagal:", error);
    });

}


// ===================================
// APLIKASI KEMBALI AKTIF
// ===================================

function inisialisasiPemantauanAplikasi() {

  document.addEventListener("visibilitychange", function() {

    if (document.visibilityState !== "visible") return;

    tampilkanTanggalHariIni();

    tanggalTerakhir = kunciTanggalHariIni();

    muatAgenda().catch(function(error) {
      console.error("Gagal memuat ulang agenda:", error);
    });

  });

}


function inisialisasiFormAgenda() {

  const form = document.getElementById("formAgenda");

  if (!form) return;

  form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const tombolSimpan = form.querySelector(
      ".btn-simpan-agenda"
    );

    const sedangEdit = Boolean(form.dataset.editId);

    tombolSimpan.disabled = true;
    tombolSimpan.textContent = "Menyimpan...";

    try {

      let berhasil;

      if (sedangEdit) {

        // Perbarui agenda
        berhasil = await updateAgenda(form);

      } else {

        // Tambahkan agenda baru
        berhasil = await simpanAgenda(form);

      }

      if (!berhasil) {

        alertCustom({
          judul: "Proses Gagal",
          pesan: sedangEdit
            ? "Agenda gagal diperbarui."
            : "Agenda gagal disimpan.",
          tipe: "gagal",
          tombolLanjut: "Coba lagi"
        });

        return;

      }

      // Bersihkan formulir
      form.reset();
      delete form.dataset.editId;

      // Kembalikan judul dan tombol
      document.getElementById("judulModalAgenda").textContent =
        "Tambah Agenda";

      tombolSimpan.textContent = "Simpan Agenda";

      // Tutup modal
      tutupModal("modalAgenda");

      // Muat ulang daftar agenda
      await muatAgenda();

      alertCustom({
        judul: "Proses Berhasil",
        pesan: sedangEdit
          ? "Agenda berhasil diperbarui."
          : "Agenda berhasil disimpan.",
        tipe: "sukses"
      });

    } catch (error) {

      alertCustom({
        judul: "Proses Gagal",
        pesan: "Terjadi kesalahan saat menyimpan agenda.",
        tipe: "gagal"
      });

    } finally {

      tombolSimpan.disabled = false;

      if (form.dataset.editId) {
        tombolSimpan.textContent = "Simpan Perubahan";
      } else {
        tombolSimpan.textContent = "Simpan Agenda";
      }

    }

  });

}

function inisialisasiTombolAksiAgenda() {

  const containerBeranda = document.getElementById("daftarAgendaBeranda");
  const containerAgenda = document.getElementById("daftarAgenda");

  const semuaContainer = [
    containerBeranda,
    containerAgenda
  ].filter(Boolean);


  semuaContainer.forEach(function(container) {

    container.addEventListener("click", async function(event) {

      const tombol = event.target.closest("[data-aksi]");

      if (!tombol) return;

      const kartu = tombol.closest(".agenda-item");

      if (!kartu) return;

      const id = Number(kartu.dataset.id);

      if (!id) return;

      const aksi = tombol.dataset.aksi;


      // EDIT AGENDA
      if (aksi === "edit") {

        await bukaFormEditAgenda(id);

      }


      // HAPUS AGENDA
      else if (aksi === "hapus") {

        const konfirmasi = await alertCustom({
          judul: "Hapus Agenda",
          pesan: "Apakah kamu yakin ingin menghapus agenda ini?",
          tipe: "hapus",
          jumlahTombol: 2,
          tombolLanjut: "Ya, hapus"
        });

        if (!konfirmasi) return;

        const berhasil = await hapusDataAgenda(id);

        if (!berhasil) {
          alertCustom({
            judul: "Proses Gagal",
            pesan: "Agenda gagal dihapus",
            tipe: "gagal",
            tombolLanjut: "Coba lagi"
          });
          return;
        }

        await muatAgenda();

        alertCustom({
          judul: "Berhasil",
          pesan: "Agenda berhasil dihapus",
          tipe: "berhasil"
        });

      }


      // SELESAIKAN AGENDA
      else if (aksi === "selesai") {

        const konfirmasi = await alertCustom({
          judul: "Tandai Agenda",
          pesan: "Tandai agenda ini sebagai selesai?",
          tipe: "konfirmasi",
          jumlahTombol: 2,
          tombolBatal: "Nanti",
          tombolLanjut: "Tandai"
        });

        if (!konfirmasi) return;

        try {

          await selesaikanAgenda(id);

          await muatAgenda();

          alertCustom({
            judul: "Berhasil",
            pesan: "Agenda berhasil diselesaikan dan disimpan ke riwayat.",
            tipe: "berhasil"
          });

        } catch (error) {

          alertCustom({
            judul: "Proses Gagal",
            pesan: "Agenda gagal diselesaikan.",
            tipe: "gagal",
            tombolLanjut: "Coba lagi"
          });

        }

      }

    });

  });

}

// ===================================
// INISIALISASI APLIKASI
// ===================================

document.addEventListener("DOMContentLoaded", async function() {

  try {

    // Buka database
    await bukaDatabaseTempo();

    // Tampilkan tanggal
    tampilkanTanggalHariIni();

    tanggalTerakhir = kunciTanggalHariIni();

    // Inisialisasi komponen
    inisialisasiNavigasi();
    inisialisasiMenu();
    inisialisasiTombolTambah();
    inisialisasiModal();
    inisialisasiPilihanAgenda();
    inisialisasiFormAgenda();
    inisialisasiTombolAksiAgenda();
    inisialisasiPemantauanAplikasi();

    // Muat agenda
    await muatAgenda();

    // Perbarui countdown setiap detik
    setInterval(function() {
      perbaruiCountdown();
    }, 1000);

    // Periksa pergantian tanggal
    setInterval(function() {
      periksaPergantianTanggal();
    }, 30000);

    // Daftarkan Service Worker
    daftarkanServiceWorker();

    console.log("APP TEMPO berhasil dijalankan.");

  } catch (error) {

    console.error("Gagal menjalankan APP TEMPO:", error);

    alertCustom({
      judul: "Gagal Memulai",
      pesan: "Terjadi kesalahan saat membuka APP TEMPO. Periksa kembali database dan modul aplikasi.",
      tipe: "gagal",
      tombolLanjut: "Coba lagi"
    });

  }

});
