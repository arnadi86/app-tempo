/*
 // ===================================
 // APP TEMPO
 // FILE: pengingat.js
 // ===================================

let sedangMemeriksaPengingat = false;


// ===================================
// MINTA IZIN NOTIFIKASI
// ===================================

export async function mintaIzinNotifikasi() {

  if (!("Notification" in window)) return false;

  if (Notification.permission === "granted") return true;

  if (Notification.permission === "denied") return false;

  try {

    const izin = await Notification.requestPermission();

    return izin === "granted";

  } catch (error) {

    console.error("Gagal meminta izin notifikasi:", error);

    return false;

  }

}


// ===================================
// KIRIM NOTIFIKASI
// ===================================

export async function kirimNotifikasi(
  judul,
  pesan,
  kunciPengingat = null
) {

  if (!("Notification" in window)) return false;

  if (Notification.permission !== "granted") return false;

  const opsi = {

    body: pesan,

    icon: "./icons/icon-192.png",

    badge: "./icons/badge-96.png",

    data: {
      kunciPengingat: kunciPengingat
    }

  };

  try {

    const registrasi =
      await navigator.serviceWorker?.getRegistration();

    if (registrasi) {

      await registrasi.showNotification(judul, opsi);

    } else {

      new Notification(judul, opsi);

    }

    return true;

  } catch (error) {

    console.error("Gagal mengirim notifikasi:", error);

    return false;

  }

}


// ===================================
// FORMAT TANGGAL
// ===================================

function tanggalHariIni() {

  const sekarang = new Date();

  const tahun = sekarang.getFullYear();

  const bulan = String(
    sekarang.getMonth() + 1
  ).padStart(2, "0");

  const hari = String(
    sekarang.getDate()
  ).padStart(2, "0");

  return `${tahun}-${bulan}-${hari}`;

}


// ===================================
// PERIKSA PENGINGAT AGENDA
// ===================================

export async function periksaPengingat(daftarAgenda) {

  if (sedangMemeriksaPengingat) return;

  if (!Array.isArray(daftarAgenda)) return;

  sedangMemeriksaPengingat = true;

  try {

    const sekarang = new Date();

    sekarang.setHours(0, 0, 0, 0);

    const hariIni = tanggalHariIni();

    for (const agenda of daftarAgenda) {

      if (agenda.status !== "aktif") continue;

      if (!Array.isArray(agenda.pengingat)) continue;

      const target = new Date(
        agenda.tanggal + "T00:00:00"
      );

      if (Number.isNaN(target.getTime())) continue;

      const selisih = Math.round(
        (target.getTime() - sekarang.getTime()) /
        (1000 * 60 * 60 * 24)
      );


      // ===================================
      // AGENDA SUDAH MELEWATI HARI H
      // ===================================

      if (selisih < 0) {

        const terlambat = Math.abs(selisih);

        const kunci =
          `tempo-pengingat-terlewat-${agenda.id}-${agenda.tanggal}-${hariIni}`;

        if (!localStorage.getItem(kunci)) {

          const pesan =
            `${agenda.judul} sudah melewati tanggalnya ${terlambat} hari. Segera periksa agenda ini.`;

          const berhasil = await kirimNotifikasi(
            "APP TEMPO - Agenda Terlewat",
            pesan
          );

          if (berhasil) {

            localStorage.setItem(kunci, "1");

          }

        }

        continue;

      }


      // ===================================
      // PENGINGAT SEBELUM DAN HARI H
      // ===================================

      for (const jumlahHari of agenda.pengingat) {

        const hari = Number(jumlahHari);

        if (!Number.isFinite(hari) || hari < 0) continue;

        // Belum masuk periode pengingat
        if (selisih > hari) continue;

        // Identitas satu rangkaian pengingat
        const kunciKlik =
          `tempo-pengingat-klik-${agenda.id}-${agenda.tanggal}-${hari}`;

        // Sudah pernah diketuk
        if (localStorage.getItem(kunciKlik) === "1") continue;

        // Identitas pengiriman pada hari ini
        const kunciKirim =
          `tempo-pengingat-kirim-${agenda.id}-${agenda.tanggal}-${hari}-${hariIni}`;

        // Sudah dikirim hari ini
        if (localStorage.getItem(kunciKirim)) continue;

        let pesan;

        if (hari === 0) {

          pesan = `Hari ini adalah hari H: ${agenda.judul}.`;

        } else {

          pesan =
            `Pengingat ${hari} hari sebelumnya: ${agenda.judul} akan tiba dalam ${selisih} hari.`;

        }

        const berhasil = await kirimNotifikasi(
          "APP TEMPO",
          pesan,
          kunciKlik
        );

        if (berhasil) {

          localStorage.setItem(kunciKirim, "1");

        }

      }

    }

  } catch (error) {

    console.error("Gagal memeriksa pengingat:", error);

  } finally {

    sedangMemeriksaPengingat = false;

  }

}
*/

// ===================================
// APP TEMPO
// FILE: pengingat.js
// ===================================

import {
  simpanStatusPengingat,
  ambilStatusPengingat
} from "./database-pengingat.js";

let sedangMemeriksaPengingat = false;


// ===================================
// MINTA IZIN NOTIFIKASI
// ===================================

export async function mintaIzinNotifikasi() {

  if (!("Notification" in window)) return false;

  if (Notification.permission === "granted") return true;

  if (Notification.permission === "denied") return false;

  try {
    const izin = await Notification.requestPermission();
    return izin === "granted";
  } catch (error) {
    console.error("Gagal meminta izin notifikasi:", error);
    return false;
  }

}


// ===================================
// KIRIM NOTIFIKASI
// ===================================

export async function kirimNotifikasi(
  judul,
  pesan,
  kunciPengingat = null
) {

  if (!("Notification" in window)) return false;

  if (Notification.permission !== "granted") return false;

  const opsi = {
    body: pesan,
    icon: "./icons/icon-192.png",
    badge: "./icons/badge-96.png",
    data: {
      kunciPengingat
    }
  };

  try {

    const registrasi =
      await navigator.serviceWorker?.getRegistration();

    if (registrasi) {
      await registrasi.showNotification(judul, opsi);
    } else {
      new Notification(judul, opsi);
    }

    return true;

  } catch (error) {
    console.error("Gagal mengirim notifikasi:", error);
    return false;
  }

}


// ===================================
// FORMAT TANGGAL
// ===================================

function tanggalHariIni() {

  const sekarang = new Date();

  const tahun = sekarang.getFullYear();

  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");

  const hari = String(sekarang.getDate()).padStart(2, "0");

  return `${tahun}-${bulan}-${hari}`;

}


// ===================================
// PERIKSA STATUS PENGINGAT
// ===================================

async function sudahAdaStatus(kunci) {

  const data = await ambilStatusPengingat(kunci);

  if (data) return true;

  // Kompatibilitas dengan status lama di localStorage
  if (localStorage.getItem(kunci)) {

    await simpanStatusPengingat({
      kunci,
      status: "lama"
    });

    return true;

  }

  return false;

}


// ===================================
// SIMPAN STATUS PENGIRIMAN
// ===================================

async function catatPengiriman(
  kunci,
  agenda,
  jenis,
  hariIni
) {

  await simpanStatusPengingat({

    kunci,

    agendaId: agenda.id,

    tanggalAgenda: agenda.tanggal,

    jenis,

    tanggalKirim: hariIni,

    status: "terkirim",

    diklik: false

  });

}


// ===================================
// PERIKSA PENGINGAT AGENDA
// ===================================

export async function periksaPengingat(daftarAgenda) {

  if (sedangMemeriksaPengingat) return;

  if (!Array.isArray(daftarAgenda)) return;

  sedangMemeriksaPengingat = true;

  try {

    const sekarang = new Date();

    sekarang.setHours(0, 0, 0, 0);

    const hariIni = tanggalHariIni();

    for (const agenda of daftarAgenda) {

      if (agenda.status !== "aktif") continue;

      if (!Array.isArray(agenda.pengingat)) continue;

      const target = new Date(
        agenda.tanggal + "T00:00:00"
      );

      if (Number.isNaN(target.getTime())) continue;

      const selisih = Math.round(
        (target.getTime() - sekarang.getTime()) /
        (1000 * 60 * 60 * 24)
      );


      // ===================================
      // AGENDA TERLEWAT
      // ===================================

      if (selisih < 0) {

        const terlambat = Math.abs(selisih);

        const kunci =
          `tempo-pengingat-terlewat-${agenda.id}-${agenda.tanggal}-${hariIni}`;

        if (!(await sudahAdaStatus(kunci))) {

          const pesan =
            `${agenda.judul} sudah melewati tanggalnya ${terlambat} hari. Segera periksa agenda ini.`;

          const berhasil = await kirimNotifikasi(
            "APP TEMPO - Agenda Terlewat",
            pesan
          );

          if (berhasil) {

            await catatPengiriman(
              kunci,
              agenda,
              "terlewat",
              hariIni
            );

          }

        }

        continue;

      }


      // ===================================
      // PENGINGAT SEBELUM DAN HARI H
      // ===================================

      for (const jumlahHari of agenda.pengingat) {

        const hari = Number(jumlahHari);

        if (!Number.isFinite(hari) || hari < 0) continue;

        if (selisih > hari) continue;

        const kunciKlik =
          `tempo-pengingat-klik-${agenda.id}-${agenda.tanggal}-${hari}`;

        if (await sudahAdaStatus(kunciKlik)) continue;

        const kunciKirim =
          `tempo-pengingat-kirim-${agenda.id}-${agenda.tanggal}-${hari}-${hariIni}`;

        if (await sudahAdaStatus(kunciKirim)) continue;

        let pesan;

        if (hari === 0) {

          pesan = `Hari ini adalah hari H: ${agenda.judul}.`;

        } else {

          pesan =
            `Pengingat ${hari} hari sebelumnya: ${agenda.judul} akan tiba dalam ${selisih} hari.`;

        }

        const berhasil = await kirimNotifikasi(
          "APP TEMPO",
          pesan,
          kunciKlik
        );

        if (berhasil) {

          await catatPengiriman(
            kunciKirim,
            agenda,
            `sebelum-${hari}`,
            hariIni
          );

        }

      }

    }

  } catch (error) {

    console.error("Gagal memeriksa pengingat:", error);

  } finally {

    sedangMemeriksaPengingat = false;

  }

}
