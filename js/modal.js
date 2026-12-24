// ===================================
// APP TEMPO
// FILE: modal.js
// ===================================


// ===================================
// BUKA MODAL
// ===================================

export function bukaModal(id) {

  const modal = document.getElementById(id);

  if (!modal) return;

  modal.classList.add("aktif");

  document.body.style.overflow = "hidden";

}


// ===================================
// TUTUP MODAL
// ===================================

export function tutupModal(id) {

  const modal = document.getElementById(id);

  if (!modal) return;

  modal.classList.remove("aktif");

  perbaruiScrollHalaman();

}


// ===================================
// TUTUP SEMUA MODAL
// ===================================

export function tutupSemuaModal() {

  const semuaModal = document.querySelectorAll(".modal");

  semuaModal.forEach(function(modal) {

    modal.classList.remove("aktif");

  });

  perbaruiScrollHalaman();

}


// ===================================
// PERBARUI SCROLL HALAMAN
// ===================================

function perbaruiScrollHalaman() {

  const modalAktif = document.querySelector(".modal.aktif");

  document.body.style.overflow = modalAktif
    ? "hidden"
    : "";

}


// ===================================
// INISIALISASI TOMBOL TUTUP
// ===================================

export function inisialisasiModal() {

  const tombolTutup = document.querySelectorAll("[data-tutup-modal]");

  tombolTutup.forEach(function(tombol) {

    tombol.addEventListener("click", function() {

      const modal = tombol.closest(".modal");

      if (modal) {

        tutupModal(modal.id);

      }

    });

  });

}
