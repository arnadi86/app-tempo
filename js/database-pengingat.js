
import { dbTempo } from "./database.js";

// ===================================
// SIMPAN STATUS PENGINGAT
// ===================================

export function simpanStatusPengingat(data) {

  return new Promise((resolve, reject) => {

    const transaksi = dbTempo.transaction(
      ["pengingat"],
      "readwrite"
    );

    const store = transaksi.objectStore("pengingat");

    store.put(data);

    transaksi.oncomplete = () => resolve(true);

    transaksi.onerror = () => reject(transaksi.error);

    transaksi.onabort = () => {
      reject(transaksi.error || new Error("Transaksi dibatalkan."));
    };

  });

}


// ===================================
// AMBIL STATUS PENGINGAT
// ===================================

export function ambilStatusPengingat(kunci) {

  return new Promise((resolve, reject) => {

    const transaksi = dbTempo.transaction(
      ["pengingat"],
      "readonly"
    );

    const store = transaksi.objectStore("pengingat");

    const request = store.get(kunci);

    request.onsuccess = () => resolve(request.result || null);

    request.onerror = () => reject(request.error);

  });

}
