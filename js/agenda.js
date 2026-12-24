// ===================================
// APP TEMPO
// FILE: agenda.js
// ===================================

import { dbTempo } from "./database.js";


// ===================================
// TAMBAH AGENDA
// ===================================

export function tambahAgenda(data) {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["agenda"],
      "readwrite"
    );

    const store = transaksi.objectStore("agenda");

    const request = store.add(data);

    let hasil;

    request.onsuccess = function() {
      hasil = request.result;
    };

    transaksi.oncomplete = function() {
      resolve(hasil);
    };

    transaksi.onerror = function() {
      reject(transaksi.error);
    };

    transaksi.onabort = function() {
      reject(transaksi.error || new Error("Transaksi dibatalkan."));
    };

  });

}


// ===================================
// AMBIL SEMUA AGENDA
// ===================================

export function ambilSemuaAgenda() {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["agenda"],
      "readonly"
    );

    const store = transaksi.objectStore("agenda");

    const request = store.getAll();

    let hasil;

    request.onsuccess = function() {
      hasil = request.result;
    };

    transaksi.oncomplete = function() {
      resolve(hasil || []);
    };

    transaksi.onerror = function() {
      reject(transaksi.error);
    };

    transaksi.onabort = function() {
      reject(transaksi.error || new Error("Transaksi dibatalkan."));
    };

  });

}


// ===================================
// AMBIL SATU AGENDA
// ===================================

export function ambilAgenda(id) {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["agenda"],
      "readonly"
    );

    const store = transaksi.objectStore("agenda");

    const request = store.get(Number(id));

    let hasil;

    request.onsuccess = function() {
      hasil = request.result;
    };

    transaksi.oncomplete = function() {
      resolve(hasil);
    };

    transaksi.onerror = function() {
      reject(transaksi.error);
    };

    transaksi.onabort = function() {
      reject(transaksi.error || new Error("Transaksi dibatalkan."));
    };

  });

}


// ===================================
// UBAH AGENDA
// ===================================

export function ubahAgenda(data) {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["agenda"],
      "readwrite"
    );

    const store = transaksi.objectStore("agenda");

    const request = store.put(data);

    let hasil;

    request.onsuccess = function() {
      hasil = request.result;
    };

    transaksi.oncomplete = function() {
      resolve(hasil);
    };

    transaksi.onerror = function() {
      reject(transaksi.error);
    };

    transaksi.onabort = function() {
      reject(transaksi.error || new Error("Transaksi dibatalkan."));
    };

  });

}


// ===================================
// HAPUS AGENDA
// ===================================

export function hapusAgenda(id) {

  return new Promise(function(resolve, reject) {

    const transaksi = dbTempo.transaction(
      ["agenda"],
      "readwrite"
    );

    const store = transaksi.objectStore("agenda");

    store.delete(Number(id));

    transaksi.oncomplete = function() {
      resolve(true);
    };

    transaksi.onerror = function() {
      reject(transaksi.error);
    };

    transaksi.onabort = function() {
      reject(transaksi.error || new Error("Transaksi dibatalkan."));
    };

  });

}
