
// ===================================
// APP TEMPO
// FILE: bagikan.js
// ===================================

import { alertCustom } from "./alert-custom.js";

export function inisialisasiBagikan() {

  const tombol = document.getElementById("menuBagikan");

  if (!tombol) return;

  tombol.addEventListener("click", async function() {

    const dropdown = document.getElementById("dropdownMenu");

    if (dropdown) {
      dropdown.classList.remove("aktif");
    }

    const dataBagikan = {
      title: "APP TEMPO",
      text: "APP TEMPO - Setiap Waktu Punya Tujuan.\n\nAplikasi untuk mengelola agenda dan menghitung mundur tanggal penting.",
      url: window.location.href
    };

    try {

      if (navigator.share) {

        await navigator.share(dataBagikan);

      } else if (navigator.clipboard) {

        await navigator.clipboard.writeText(
          dataBagikan.text + "\n\n" + dataBagikan.url
        );

        alertCustom("Tautan APP TEMPO berhasil disalin.");

      } else {

        alertCustom("Fitur berbagi tidak tersedia di perangkat ini.");

      }

    } catch (error) {

      if (error.name !== "AbortError") {
        alertCustom("Tidak dapat membagikan aplikasi.");
      }

    }

  });

}
