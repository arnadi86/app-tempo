// ===================================
// APP TEMPO
// FILE: utility.js
// ===================================


// ===================================
// FORMAT TANGGAL INDONESIA
// ===================================

export function formatTanggal(tanggal) {

  if (!tanggal) return "-";

  const nilai = new Date(tanggal + "T00:00:00");

  if (isNaN(nilai.getTime())) return "-";

  return nilai.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

}


// ===================================
// FORMAT TANGGAL SINGKAT
// ===================================

export function formatTanggalSingkat(tanggal) {

  if (!tanggal) return "-";

  const nilai = new Date(tanggal + "T00:00:00");

  if (isNaN(nilai.getTime())) return "-";

  return nilai.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

}


// ===================================
// FORMAT JAM
// ===================================

export function formatJam(jam) {

  if (!jam) return "";

  return jam.replace(":", ".");

}


// ===================================
// FORMAT ANGKA DUA DIGIT
// ===================================

export function duaDigit(angka) {

  return String(angka).padStart(2, "0");

}


// ===================================
// BUAT TANGGAL LOKAL YYYY-MM-DD
// ===================================

export function tanggalHariIni() {

  const sekarang = new Date();

  const tahun = sekarang.getFullYear();

  const bulan = duaDigit(sekarang.getMonth() + 1);

  const tanggal = duaDigit(sekarang.getDate());

  return `${tahun}-${bulan}-${tanggal}`;

}


// ===================================
// HITUNG SELISIH HARI
// ===================================

export function selisihHari(tanggal) {

  if (!tanggal) return 0;

  const [tahun, bulan, hari] = tanggal.split("-").map(Number);

  const target = Date.UTC(tahun, bulan - 1, hari);

  const sekarang = new Date();

  const hariIni = Date.UTC(
    sekarang.getFullYear(),
    sekarang.getMonth(),
    sekarang.getDate()
  );

  return Math.round((target - hariIni) / 86400000);

}


// ===================================
// FORMAT RUPIAH
// ===================================

export function formatRupiah(nominal) {

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(nominal) || 0);

}
