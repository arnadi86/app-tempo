
import { dbTempo } from "./database.js";
import { tanggalBerikutnya } from "./pengulangan.js";

export function selesaikanAgenda(id) {

  return new Promise((resolve, reject) => {

    const transaksi = dbTempo.transaction(
      ["agenda", "riwayat"],
      "readwrite"
    );

    const storeAgenda = transaksi.objectStore("agenda");
    const storeRiwayat = transaksi.objectStore("riwayat");

    const request = storeAgenda.get(Number(id));

    let berhasil = false;

    request.onsuccess = () => {

      const agenda = request.result;

      if (!agenda) {
        transaksi.abort();
        return;
      }

      // Simpan salinan agenda ke riwayat
      const dataRiwayat = {
        ...agenda,
        agendaId: agenda.id,
        diselesaikan: new Date().toISOString(),
        status: "selesai"
      };

      // Hapus ID agar riwayat mendapat ID otomatis sendiri
      delete dataRiwayat.id;

      storeRiwayat.add(dataRiwayat);

      // Agenda sekali selesai: hapus dari agenda aktif
      if (agenda.pengulangan === "tidak" || !agenda.pengulangan) {

        storeAgenda.delete(agenda.id);

      } else {

        // Agenda berulang: lanjut ke tanggal berikutnya
        const tanggalBaru = tanggalBerikutnya(agenda);

        if (!tanggalBaru) {
          transaksi.abort();
          return;
        }

        storeAgenda.put({
          ...agenda,
          tanggal: tanggalBaru,
          status: "aktif"
        });

      }

      berhasil = true;
    };

    transaksi.oncomplete = () => {
      resolve(berhasil);
    };

    transaksi.onerror = () => {
      reject(transaksi.error);
    };

    transaksi.onabort = () => {
      reject(transaksi.error || new Error("Proses menyelesaikan agenda dibatalkan."));
    };

  });

}
