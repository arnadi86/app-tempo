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

import { renderRiwayat } from "./render-riwayat.js";

import { renderTentang } from "./tentang.js";

import { inisialisasiBagikan } from "./bagikan.js";

import { inisialisasiDukungan } from "./dukungan.js";

import { selesaikanAgenda } from "./selesaikan-agenda.js";

import { inisialisasiPilihanAgenda } from "./form-agenda.js";

import { perbaruiTanggalPengulangan } from "./pengulangan.js";

import { simpanStatusPengingat } from "./database-pengingat.js";

import {
  periksaPengingat,
  kirimNotifikasi
} from "./pengingat.js";

import {
  ambilSemuaAgenda,
  ubahAgenda
} from "./agenda.js";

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

import {
  renderPengaturan,
  inisialisasiPengaturan
} from "./pengaturan.js";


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
  const halamanPengaturan = document.getElementById("halamanPengaturan");
  const halamanTentang = document.getElementById("halamanTentang");
  const halamanDukungan = document.getElementById("halamanDukungan");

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

      // Sembunyikan halaman Pengaturan
      halamanPengaturan.hidden = true;
      // Sembunyikan halaman tentang aplikasi
      halamanTentang.hidden = true;
      // Sembunyikan halaman dukungan
      halamanDukungan.hidden = true;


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
// BUKA HALAMAN AGENDA
// ===================================

function bukaHalamanAgenda() {
  
  const tombolAgenda = document.getElementById("navAgenda");
  
  if (tombolAgenda) {
    tombolAgenda.click();
  }
  
}


// ===================================
// TOMBOL MENU
// ===================================

function inisialisasiMenu() {

  const btnMenu = document.getElementById("btnMenu");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const menuPengaturan = document.getElementById("menuPengaturan");
  const halamanPengaturan = document.getElementById("halamanPengaturan");
  const menuTentang = document.getElementById("menuTentang");

  if (!btnMenu || !dropdownMenu) return;

  btnMenu.addEventListener("click", function() {

    dropdownMenu.classList.toggle("aktif");

    const terbuka = dropdownMenu.classList.contains("aktif");

    btnMenu.setAttribute("aria-expanded", terbuka);

  });

  // Tutup menu setelah salah satu pilihan ditekan
  dropdownMenu.addEventListener("click", function(e) {

    if (e.target.closest(".item-menu")) {
      dropdownMenu.classList.remove("aktif");
      btnMenu.setAttribute("aria-expanded", "false");
    }

  });
  
  // menu pengaturan
  if (menuPengaturan) {
  
    menuPengaturan.addEventListener("click", function() {
      
      sembunyikanSemuaHalaman();

      document.getElementById("halamanPengaturan").hidden = false;
      renderPengaturan();
  
    });
  
  }
  
  // menu tentang aplikasi
  if (menuTentang) {
    
    menuTentang.addEventListener("click", function() {
  
      dropdownMenu.classList.remove("aktif");
      btnMenu.setAttribute("aria-expanded", "false");
      
      sembunyikanSemuaHalaman();
      
      document.getElementById("halamanTentang").hidden = false;
      
      renderTentang();
      
    });
  
  }

}


// ==================================
// SEMBUNYIKAN SEMUA HALAMAN
// ==================================
export function sembunyikanSemuaHalaman() {

  // Sembunyikan bagian Beranda
  document.querySelectorAll(
    ".bagian-sapaan, .bagian-countdown, .bagian-agenda-beranda"
  ).forEach(function(elemen) {
    elemen.hidden = true;
  });

  // Sembunyikan semua halaman lainnya
  [
    "halamanAgenda",
    "halamanRiwayat",
    "halamanPengaturan",
    "halamanTentang",
    "halamanDukungan"
  ].forEach(function(id) {

    const elemen = document.getElementById(id);

    if (elemen) elemen.hidden = true;

  });

  // Lepaskan navigasi aktif
  document.querySelectorAll(".nav-item").forEach(function(item) {
    item.classList.remove("aktif");
  });

  // Sembunyikan tombol tambah agenda
  const tombolTambah = document.getElementById("btnTambahAgenda");

  if (tombolTambah) tombolTambah.hidden = true;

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
          tipe: "sukses"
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
            tipe: "sukses"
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
    
    // ===================================
    // BUKA AGENDA DARI NOTIFIKASI
    // ===================================

    const parameterURL = new URLSearchParams(
      window.location.search
    );

    // Simpan status notifikasi yang diketuk
    /*
    const pengingatDiklik = parameterURL.get(
      "pengingatDiklik"
    );

    if (pengingatDiklik) {

      localStorage.setItem(
        pengingatDiklik,
        "1"
      );

    }
    */
    
    const pengingatDiklik = parameterURL.get("pengingatDiklik");

    if (pengingatDiklik) {
      
      await simpanStatusPengingat({
        
        kunci: pengingatDiklik,
        
        status: "diklik",
        
        diklik: true,
        
        tanggalKlik: new Date().toISOString()
        
      });
      
    }

    // Buka halaman Agenda
    if (parameterURL.get("buka") === "agenda") {

      document.getElementById("navAgenda")?.click();

    }

    // Bersihkan parameter URL
    if (pengingatDiklik || parameterURL.has("buka")) {

      window.history.replaceState(
        {},
        "",
        window.location.pathname
      );

    }

    
    inisialisasiMenu();
    inisialisasiTombolTambah();
    inisialisasiModal();
    inisialisasiPilihanAgenda();
    inisialisasiFormAgenda();
    inisialisasiTombolAksiAgenda();
    inisialisasiPemantauanAplikasi();
    inisialisasiBagikan();
    inisialisasiDukungan();
    inisialisasiPengaturan();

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


// ===================================
// SERVICE WORKER APP TEMPO
// ===================================
if ("serviceWorker" in navigator) {

  window.addEventListener("load", async () => {

    try {

      const registrasi = await navigator.serviceWorker.register("./sw.js");

      console.log("Service Worker APP TEMPO berhasil didaftarkan!");

      let modalPembaruanMuncul = false;
      let sudahReload = false;

      // ===================================
      // MENGAMBIL VERSI SERVICE WORKER
      // ===================================

      function ambilVersi(sw) {

        return new Promise(resolve => {

          if (!sw) return resolve(null);

          const kanal = new MessageChannel();

          const batasWaktu = setTimeout(() => {
            kanal.port1.close();
            resolve(null);
          }, 2000);

          kanal.port1.onmessage = event => {

            clearTimeout(batasWaktu);

            resolve(event.data);

            kanal.port1.close();

          };

          sw.postMessage("CEK_VERSI", [kanal.port2]);

        });

      }

      // ===================================
      // MENAWARKAN PEMBARUAN
      // ===================================

      async function tawarkanPembaruan(swBaru) {

        if (modalPembaruanMuncul || !swBaru) return;

        const versiBaru = await ambilVersi(swBaru);

        if (!versiBaru) return;

        const versiDitawarkan =
          localStorage.getItem("tempoVersiDitawarkan");

        const tanggalDitolak =
          localStorage.getItem("tempoTanggalDitolak");

        const hariIni = new Date().toLocaleDateString("en-CA");

        // Versi berbeda berarti pembaruan baru
        const pembaruanBaru = versiDitawarkan !== versiBaru;

        // Jika versi sama dan sudah ditolak hari ini
        // jangan tampilkan kembali
        if (
          !pembaruanBaru &&
          tanggalDitolak === hariIni
        ) {
          return;
        }

        modalPembaruanMuncul = true;

        localStorage.setItem("tempoVersiDitawarkan", versiBaru);

        const konfirmasi = await alertCustom({

          judul: "Pembaruan Tersedia",

          pesan: `Versi terbaru APP TEMPO (${versiBaru.replace("tempo-v", "")}) sudah tersedia. Apakah Anda ingin memperbarui aplikasi sekarang?`,
          
          tipe: "konfirmasi",

          jumlahTombol: 2,

          tombolBatal: "Nanti Saja",

          tombolLanjut: "Perbarui"

        });

        modalPembaruanMuncul = false;

        if (konfirmasi) {

          localStorage.removeItem("tempoTanggalDitolak");

          swBaru.postMessage("AKTIFKAN_UPDATE");

        } else {

          localStorage.setItem("tempoTanggalDitolak", hariIni);

        }

      }

      // ===================================
      // PERIKSA PEMBARUAN YANG MENUNGGU
      // ===================================

      if (registrasi.waiting) {

        await tawarkanPembaruan(registrasi.waiting);

      }

      // ===================================
      // PANTAU SERVICE WORKER BARU
      // ===================================

      registrasi.addEventListener("updatefound", () => {

        const swBaru = registrasi.installing;

        if (!swBaru) return;

        swBaru.addEventListener("statechange", () => {

          console.log("Status Service Worker:", swBaru.state);

          if (
            swBaru.state === "installed" &&
            navigator.serviceWorker.controller
          ) {

            tawarkanPembaruan(swBaru);

          }

        });

      });

      // ===================================
      // PERIKSA PEMBARUAN DARI SERVER
      // ===================================

      try {

        await registrasi.update();

        console.log("Pemeriksaan pembaruan APP TEMPO selesai.");

      } catch (error) {

        console.warn("Pemeriksaan pembaruan tidak berhasil:", error);

      }

      // ===================================
      // PANTAU AKTIVASI VERSI BARU
      // ===================================

      navigator.serviceWorker.addEventListener(
        "controllerchange",
        () => {

          if (sudahReload) return;

          sudahReload = true;

          window.location.reload();

        }
      );

    } catch (error) {

      console.error("Service Worker APP TEMPO gagal:", error);

    }

  });

}


// ===================================
// PESAN DARI SERVICE WORKER
// ===================================

navigator.serviceWorker.addEventListener("message", event => {
/*
  if (event.data?.aksi === "PENGINGAT_DIKLIK") {

    const kunci = event.data.kunciPengingat;

    if (kunci) {
      localStorage.setItem(kunci, "1");
    }

  }
  */
  
  if (event.data?.aksi === "PENGINGAT_DIKLIK") {
  
    const kunci = event.data.kunciPengingat;
  
    if (kunci) {
  
      simpanStatusPengingat({
  
        kunci: kunci,
  
        status: "diklik",
  
        diklik: true,
  
        tanggalKlik: new Date().toISOString()
  
      }).catch(error => {
  
        console.error(
          "Gagal menyimpan status klik pengingat:",
          error
        );
  
      });
  
    }
  
  }


  if (event.data?.aksi === "BUKA_HALAMAN_AGENDA") {

    bukaHalamanAgenda();

  }

});


// ===================================
// DAFTARKAN PENGINGAT BERKALA
// ===================================

async function daftarkanPengingatBerkala() {

  try {

    if (!("serviceWorker" in navigator)) return;

    const registrasi = await navigator.serviceWorker.ready;

    // Periksa dukungan Periodic Background Sync
    if (!("periodicSync" in registrasi)) {

      console.warn(
        "Periodic Background Sync tidak didukung browser."
      );

      return;

    }

    // Periksa izin browser
    const izin = await navigator.permissions.query({
      name: "periodic-background-sync"
    });

    if (izin.state !== "granted") {

      console.log(
        "Izin Periodic Background Sync belum diberikan."
      );

      return;

    }

    // Periksa apakah jadwal sudah terdaftar
    const daftarTag = await registrasi.periodicSync.getTags();
    
    alertCustom({
      judul: "periksa",
  pesan: "Daftar Periodic Sync: " + 
  daftarTag,
  tipe: "info"
});

    if (!daftarTag.includes("tempo-pengingat")) {

      await registrasi.periodicSync.register(
        "tempo-pengingat",
        {
          minInterval: 24 * 60 * 60 * 1000
        }
      );

      console.log(
        "Pengingat berkala APP TEMPO berhasil didaftarkan."
      );

    } else {

      console.log(
        "Pengingat berkala APP TEMPO sudah terdaftar."
      );

    }

  } catch (error) {

    console.warn(
      "Pendaftaran pengingat berkala gagal:",
      error
    );

  }

}


// Jalankan setelah aplikasi dimuat
window.addEventListener("load", function() {

  daftarkanPengingatBerkala();

});



// ===================================
// PEMICU UJI BACKGROUND
// ===================================

async function ujiBackgroundTempo() {
  
  try {
    
    const registrasi = await navigator.serviceWorker.ready;
    
    if (!registrasi.active) {
      
      alertCustom({
        judul: "Uji Background",
        pesan: "Service Worker belum aktif.",
        tipe: "info",
        tombolLanjut: "Tutup"
      });
      
      return;
    }
    
    registrasi.active.postMessage({
      aksi: "UJI_BACKGROUND"
    });
    
    alertCustom({
      judul: "Uji Background",
      pesan: "Perintah pengujian berhasil dikirim ke Service Worker.",
      tipe: "sukses",
      tombolLanjut: "Tutup"
    });
    
  } catch (error) {
    
    console.error("Uji Background gagal:", error);
    
  }
  
}

// ===================================
// EVENT TOMBOL UJI BACKGROUND
// ===================================

document.addEventListener("DOMContentLoaded", function() {
  
  const tombol = document.getElementById("btnUjiBackground");
  
  if (!tombol) return;
  
  tombol.addEventListener("click", ujiBackgroundTempo);
  
});