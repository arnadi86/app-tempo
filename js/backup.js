
 // ===================================
 // APP TEMPO
 // FILE: backup.js
 // ===================================

import {
  dbTempo
} from "./database.js";


// ===================================
// AMBIL SEMUA DATA AGENDA
// ===================================

function ambilDataBackup() {

  return new Promise(function(resolve, reject) {

    if (!dbTempo) {
      reject(new Error("Database belum terbuka."));
      return;
    }

    const transaksi = dbTempo.transaction(
      ["agenda"],
      "readonly"
    );

    const store = transaksi.objectStore("agenda");

    const request = store.getAll();

    request.onsuccess = function() {
      resolve(request.result || []);
    };

    request.onerror = function() {
      reject(request.error);
    };

  });

}


// ===================================
// BUAT FILE BACKUP
// ===================================

export async function buatBackup() {

  let url = null;

  try {

    const daftarAgenda = await ambilDataBackup();

    const dataBackup = {

      aplikasi: "APP TEMPO",

      versi: 1,

      tanggalBackup: new Date().toISOString(),

      data: {
        agenda: daftarAgenda
      }

    };

    const isiFile = JSON.stringify(
      dataBackup,
      null,
      2
    );

    const file = new Blob(
      [isiFile],
      {
        type: "application/json"
      }
    );

    url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      `backup-app-tempo-${new Date().toISOString().slice(0, 10)}.json`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    return true;

  } catch (error) {

    console.error("Gagal membuat backup:", error);

    return false;

  } finally {

    if (url) {
      setTimeout(function() {
        URL.revokeObjectURL(url);
      }, 1000);
    }

  }

}


// ===================================
// VALIDASI DATA BACKUP
// ===================================

function validasiBackup(backup) {

  if (
    !backup ||
    backup.aplikasi !== "APP TEMPO" ||
    backup.versi !== 1 ||
    !backup.data ||
    !Array.isArray(backup.data.agenda)
  ) {

    return false;

  }

  return backup.data.agenda.every(function(agenda) {

    return (
      agenda &&
      typeof agenda === "object" &&
      typeof agenda.judul === "string" &&
      typeof agenda.tanggal === "string"
    );

  });

}


// ===================================
// PULIHKAN BACKUP
// ===================================

export async function pulihkanBackup(file) {

  try {

    if (!file) {
      throw new Error("File backup tidak ditemukan.");
    }

    if (!dbTempo) {
      throw new Error("Database belum terbuka.");
    }

    const teks = await file.text();

    const backup = JSON.parse(teks);

    if (!validasiBackup(backup)) {

      throw new Error("Format file backup tidak valid.");

    }

    return await new Promise(function(resolve, reject) {

      const transaksi = dbTempo.transaction(
        ["agenda"],
        "readwrite"
      );

      const store = transaksi.objectStore("agenda");

      // Kosongkan data lama
      store.clear();

      // Masukkan data backup
      backup.data.agenda.forEach(function(agenda) {

        const data = { ...agenda };

        delete data.id;

        store.add(data);

      });

      transaksi.oncomplete = function() {

        resolve(true);

      };

      transaksi.onerror = function() {

        reject(transaksi.error);

      };

      transaksi.onabort = function() {

        reject(transaksi.error);

      };

    });

  } catch (error) {

    console.error("Gagal memulihkan backup:", error);

    return false;

  }

}
