// ===================================
// APP TEMPO
// FILE: countdown.js
// ===================================

import { duaDigit } from "./utility.js";


// ===================================
// HITUNG MUNDUR
// ===================================

export function hitungMundur(tanggal, waktu = "00:00") {

  if (!tanggal) return null;

  // Validasi format waktu
  if (!/^\d{2}:\d{2}$/.test(waktu)) {
    waktu = "00:00";
  }

  const target = new Date(`${tanggal}T${waktu}:00`);

  // Pastikan tanggal valid
  if (isNaN(target.getTime())) {
    return null;
  }

  const sekarang = new Date();

  const selisih = target.getTime() - sekarang.getTime();

  // Agenda sudah lewat
  if (selisih <= 0) {

    return {
      lewat: true,
      hari: 0,
      jam: 0,
      menit: 0,
      detik: 0
    };

  }

  const totalDetik = Math.floor(selisih / 1000);

  const hari = Math.floor(totalDetik / 86400);

  const jam = Math.floor((totalDetik % 86400) / 3600);

  const menit = Math.floor((totalDetik % 3600) / 60);

  const detik = totalDetik % 60;

  return {
    lewat: false,
    hari,
    jam,
    menit,
    detik
  };

}


// ===================================
// FORMAT HITUNG MUNDUR
// ===================================

export function formatHitungMundur(data) {

  if (!data) return "-";

  if (data.lewat) {
    return "Waktu telah tiba";
  }

  return (
    `${data.hari} hari ` +
    `${duaDigit(data.jam)}:${duaDigit(data.menit)}:${duaDigit(data.detik)}`
  );

}


// ===================================
// JALANKAN INTERVAL COUNTDOWN
// ===================================

export function jalankanCountdown(callback) {

  callback();

  return setInterval(function() {
    callback();
  }, 1000);

}
