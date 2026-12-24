
// ===================================
// APP TEMPO
// FILE: pengulangan.js
// ===================================


// ===================================
// TAMBAH HARI
// ===================================

function tambahHari(tanggal, jumlah) {

  const hasil = new Date(tanggal + "T00:00:00");

  hasil.setDate(hasil.getDate() + jumlah);

  return formatTanggalDatabase(hasil);

}


// ===================================
// FORMAT TANGGAL DATABASE
// ===================================

function formatTanggalDatabase(tanggal) {

  const tahun = tanggal.getFullYear();

  const bulan = String(
    tanggal.getMonth() + 1
  ).padStart(2, "0");

  const hari = String(
    tanggal.getDate()
  ).padStart(2, "0");

  return `${tahun}-${bulan}-${hari}`;

}


// ===================================
// TAMBAH BULAN
// ===================================

function tambahBulan(tanggal, jumlah) {

  const [tahun, bulan, hari] = tanggal.split("-").map(Number);

  const tanggalBaru = new Date(
    tahun,
    bulan - 1 + jumlah,
    1
  );

  const hariTerakhir = new Date(
    tanggalBaru.getFullYear(),
    tanggalBaru.getMonth() + 1,
    0
  ).getDate();

  tanggalBaru.setDate(
    Math.min(hari, hariTerakhir)
  );

  return formatTanggalDatabase(tanggalBaru);

}


// ===================================
// TAMBAH TAHUN
// ===================================

function tambahTahun(tanggal, jumlah) {

  const [tahun, bulan, hari] = tanggal.split("-").map(Number);

  const tanggalBaru = new Date(
    tahun + jumlah,
    bulan - 1,
    1
  );

  const hariTerakhir = new Date(
    tanggalBaru.getFullYear(),
    tanggalBaru.getMonth() + 1,
    0
  ).getDate();

  tanggalBaru.setDate(
    Math.min(hari, hariTerakhir)
  );

  return formatTanggalDatabase(tanggalBaru);

}


// ===================================
// TANGGAL BERIKUTNYA
// ===================================

export function tanggalBerikutnya(agenda) {

  const tanggal = agenda.tanggal;

  const jenis = agenda.pengulangan;

  switch (jenis) {

    case "harian":
      return tambahHari(tanggal, 1);

    case "mingguan":
      return tambahHari(tanggal, 7);

    case "bulanan":
      return tambahBulan(tanggal, 1);

    case "tahunan":
      return tambahTahun(tanggal, 1);

    case "interval":

      const jumlah = Number(agenda.intervalJumlah) || 1;

      const satuan = agenda.intervalSatuan;

      if (satuan === "hari") {
        return tambahHari(tanggal, jumlah);
      }

      if (satuan === "minggu") {
        return tambahHari(tanggal, jumlah * 7);
      }

      if (satuan === "bulan") {
        return tambahBulan(tanggal, jumlah);
      }

      if (satuan === "tahun") {
        return tambahTahun(tanggal, jumlah);
      }

      return tanggal;

    default:
      return null;

  }

}


// ===================================
// MAJUKAN TANGGAL YANG SUDAH LEWAT
// ===================================

export function perbaruiTanggalPengulangan(agenda) {

  if (!agenda || !agenda.tanggal) return null;

  if (
    !agenda.pengulangan ||
    agenda.pengulangan === "tidak"
  ) {
    return null;
  }

  const sekarang = new Date();

  sekarang.setHours(0, 0, 0, 0);

  let tanggal = agenda.tanggal;

  let jumlahPerubahan = 0;

  while (true) {

    const target = new Date(tanggal + "T00:00:00");

    if (target >= sekarang) break;

    const berikutnya = tanggalBerikutnya({
      ...agenda,
      tanggal
    });

    if (!berikutnya || berikutnya === tanggal) break;

    tanggal = berikutnya;

    jumlahPerubahan++;

    // Pengaman agar proses tidak berjalan tanpa batas
    if (jumlahPerubahan >= 10000) break;

  }

  if (tanggal === agenda.tanggal) return null;

  return {
    ...agenda,
    tanggal
  };

}
