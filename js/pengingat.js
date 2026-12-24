// ===================================
// APP TEMPO
// FILE: pengingat.js
// ===================================


// ===================================
// STATUS PEMERIKSAAN PENGINGAT
// ===================================

let sedangMemeriksaPengingat = false;


// ===================================
// MINTA IZIN NOTIFIKASI
// ===================================

export async function mintaIzinNotifikasi() {

  if (!("Notification" in window)) {
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission === "denied") {
    return false;
  }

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

export async function kirimNotifikasi(judul, pesan) {

  if (!("Notification" in window)) {
    return false;
  }

  if (Notification.permission !== "granted") {
    return false;
  }

  const opsi = {
    body: pesan,
    icon: "./icons/icon-192.png",
    badge: "./icons/icon-192.png"
  };

  try {

    const registrasi = await navigator.serviceWorker?.getRegistration();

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
// PERIKSA PENGINGAT AGENDA
// ===================================

export async function periksaPengingat(daftarAgenda) {

  if (sedangMemeriksaPengingat) return;

  if (!Array.isArray(daftarAgenda)) return;

  sedangMemeriksaPengingat = true;

  try {

    const sekarang = new Date();

    sekarang.setHours(0, 0, 0, 0);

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

      for (const jumlahHari of agenda.pengingat) {

        const hari = Number(jumlahHari);

        if (!Number.isFinite(hari) || selisih !== hari) continue;

        const kunci =
          `tempo-pengingat-${agenda.id}-${agenda.tanggal}-${hari}`;

        if (localStorage.getItem(kunci)) continue;

        const pesan = hari === 0
          ? `Hari ini: ${agenda.judul}`
          : `${agenda.judul} akan tiba dalam ${hari} hari.`;

        const berhasil = await kirimNotifikasi(
          "Pengingat APP TEMPO",
          pesan
        );

        if (berhasil) {

          localStorage.setItem(kunci, "1");

        }

      }

    }

  } catch (error) {

    console.error("Gagal memeriksa pengingat:", error);

  } finally {

    sedangMemeriksaPengingat = false;

  }

}
