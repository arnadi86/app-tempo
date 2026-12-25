
// ===================================
// APP TEMPO
// FILE: dukungan.js
// ===================================

import { sembunyikanSemuaHalaman } from './app.js';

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
    
    const btnMenu = document.getElementById("btnMenu");
    
    if (btnMenu) {
      btnMenu.setAttribute("aria-expanded", "false");
    }
    
    sembunyikanSemuaHalaman();
    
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
