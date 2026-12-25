
 // ===================================
 // APP TEMPO
 // FILE: database.js
 // ===================================

const NAMA_DATABASE = "DatabaseTempo";
const VERSI_DATABASE = 3;

export let dbTempo;


// ===================================
// BUKA DATABASE
// ===================================

export function bukaDatabaseTempo() {

  return new Promise(function(resolve, reject) {

    const request = indexedDB.open(
      NAMA_DATABASE,
      VERSI_DATABASE
    );


    // ===================================
    // PEMBARUAN DATABASE
    // ===================================

    request.onupgradeneeded = function(event) {

      const db = event.target.result;

      // Object Store Agenda
      if (!db.objectStoreNames.contains("agenda")) {

        const store = db.createObjectStore("agenda", {
          keyPath: "id",
          autoIncrement: true
        });

        store.createIndex("tanggal", "tanggal", {
          unique: false
        });

        store.createIndex("status", "status", {
          unique: false
        });

      }


      // Object Store Riwayat
      if (!db.objectStoreNames.contains("riwayat")) {

        const storeRiwayat = db.createObjectStore("riwayat", {
          keyPath: "id",
          autoIncrement: true
        });

        storeRiwayat.createIndex("tanggal", "tanggal", {
          unique: false
        });

        storeRiwayat.createIndex("agendaId", "agendaId", {
          unique: false
        });

      }
      
      // Object Store Pengingat
      if (!db.objectStoreNames.contains("pengingat")) {
        
        const storePengingat = db.createObjectStore("pengingat", {
          keyPath: "kunci"
        });
        
        storePengingat.createIndex("agendaId", "agendaId", {
          unique: false
        });
        
        storePengingat.createIndex("tanggalAgenda", "tanggalAgenda", {
          unique: false
        });
        
      }

    };


    // ===================================
    // DATABASE BERHASIL DIBUKA
    // ===================================

    request.onsuccess = function(event) {

      dbTempo = event.target.result;

      dbTempo.onversionchange = function() {

        dbTempo.close();

        dbTempo = null;

        console.warn("Database ditutup untuk pembaruan.");

      };

      dbTempo.onclose = function() {

        console.warn("Koneksi database ditutup.");

      };

      console.log("Database APP TEMPO berhasil dibuka.");

      resolve(dbTempo);

    };


    // ===================================
    // DATABASE GAGAL DIBUKA
    // ===================================

    request.onerror = function() {

      console.error(
        "Gagal membuka database:",
        request.error
      );

      reject(request.error);

    };


    // ===================================
    // DATABASE TERBLOKIR
    // ===================================

    request.onblocked = function() {

      console.warn(
        "Pembukaan database terblokir oleh koneksi lain."
      );

    };

  });

}
