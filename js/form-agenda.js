// ===================================
 // APP TEMPO
 // FILE: form-agenda.js
 // ===================================


// ===================================
// INISIALISASI PILIHAN JENIS AGENDA
// ===================================

export function inisialisasiPilihanAgenda() {

  const pilihanJenis = document.querySelectorAll(
    'input[name="jenisAgenda"]'
  );

  const pengaturanPengulangan = document.getElementById(
    "pengaturanPengulangan"
  );

  const jenisPengulangan = document.getElementById(
    "jenisPengulangan"
  );

  const pengaturanInterval = document.getElementById(
    "pengaturanInterval"
  );

  if (
    !pilihanJenis.length ||
    !pengaturanPengulangan ||
    !jenisPengulangan ||
    !pengaturanInterval
  ) {
    return;
  }


  // Tampilkan atau sembunyikan pengulangan
  function perbaruiJenisAgenda() {

    const pilihan = document.querySelector(
      'input[name="jenisAgenda"]:checked'
    );

    const berulang = pilihan?.value === "berulang";

    pengaturanPengulangan.hidden = !berulang;

    if (!berulang) {
      pengaturanInterval.hidden = true;
    } else {
      perbaruiJenisPengulangan();
    }

  }


  // Tampilkan atau sembunyikan interval khusus
  function perbaruiJenisPengulangan() {

    const gunakanInterval =
      jenisPengulangan.value === "interval";

    pengaturanInterval.hidden = !gunakanInterval;

  }


  // Event pilihan jenis agenda
  pilihanJenis.forEach(function(pilihan) {

    pilihan.addEventListener("change", perbaruiJenisAgenda);

  });


  // Event pilihan pengulangan
  jenisPengulangan.addEventListener(
    "change",
    perbaruiJenisPengulangan
  );


  // Atur tampilan awal
  perbaruiJenisAgenda();

}
