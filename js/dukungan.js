
// ===================================
// APP TEMPO
// FILE: dukungan.js
// ===================================

export function inisialisasiDukungan() {

  const menu = document.getElementById("menuDukungan");
  const halaman = document.getElementById("halamanDukungan");
  const tombolDukung = document.getElementById("btnDukungSaweria");

  if (!menu || !halaman || !tombolDukung) return;

  // BUKA HALAMAN DUKUNGAN
  menu.addEventListener("click", function() {

    const dropdown = document.getElementById("dropdownMenu");

    if (dropdown) {
      dropdown.classList.remove("aktif");
    }

    // Sembunyikan halaman lain
    document.querySelectorAll(
      ".bagian-sapaan, .bagian-countdown, .bagian-agenda-beranda"
    ).forEach(function(elemen) {
      elemen.hidden = true;
    });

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

    // Nonaktifkan navigasi bawah
    document.querySelectorAll(".nav-item").forEach(function(item) {
      item.classList.remove("aktif");
    });

    // Sembunyikan tombol tambah agenda
    const tombolTambah = document.getElementById("btnTambahAgenda");
    if (tombolTambah) tombolTambah.hidden = true;

    // Tampilkan halaman dukungan
    halaman.hidden = false;

  });

  // TOMBOL MENUJU SAWERIA
  tombolDukung.addEventListener("click", function() {

    window.open(
      "https://saweria.co/siapdan",
      "_blank"
    );

  });

}
