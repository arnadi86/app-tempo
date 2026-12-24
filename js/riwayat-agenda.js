
 // ===================================
 // APP TEMPO
 // FILE: riwayat.js
 // ===================================

import { dbTempo } from "./database.js";


// ===================================
// SIMPAN RIWAYAT AGENDA
// ===================================

export function tambahRiwayat(data) {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["riwayat"],
      "readwrite"
    );

    const store = transaksi.objectStore("riwayat");

    const request = store.add(data);

    request.onsuccess = function() {
      resolve(request.result);
    };

    request.onerror = function() {
      reject(request.error);
    };

  });

}


// ===================================
// AMBIL SEMUA RIWAYAT
// ===================================

export function ambilSemuaRiwayat() {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["riwayat"],
      "readonly"
    );

    const store = transaksi.objectStore("riwayat");

    const request = store.getAll();

    request.onsuccess = function() {

      const hasil = request.result || [];

      hasil.sort(function(a, b) {

        return new Date(b.diselesaikan) -
               new Date(a.diselesaikan);

      });

      resolve(hasil);

    };

    request.onerror = function() {
      reject(request.error);
    };

  });

}


// ===================================
// AMBIL DETAIL RIWAYAT
// ===================================

export function ambilRiwayat(id) {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["riwayat"],
      "readonly"
    );

    const store = transaksi.objectStore("riwayat");

    const request = store.get(Number(id));

    request.onsuccess = function() {
      resolve(request.result || null);
    };

    request.onerror = function() {
      reject(request.error);
    };

  });

}


// ===================================
// HAPUS RIWAYAT
// ===================================

export function hapusRiwayat(id) {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["riwayat"],
      "readwrite"
    );

    const store = transaksi.objectStore("riwayat");

    const request = store.delete(Number(id));

    request.onsuccess = function() {
      resolve(true);
    };

    request.onerror = function() {
      reject(request.error);
    };

  });

}
