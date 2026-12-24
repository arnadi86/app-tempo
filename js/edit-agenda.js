import { alertCustom } from './alert-custom.js';
import { ambilAgenda } from "./agenda.js";
import { bukaModal } from "./modal.js";

export async function bukaFormEditAgenda(id) {

  try {

    const agenda = await ambilAgenda(Number(id));

    if (!agenda) {
      alertCustom({
        judul: "Tidak Ditemukan",
        pesan: "Agenda tidak ditemukan.",
        tipe: "peringatan"
      });
      return;
    }

    const form = document.getElementById("formAgenda");

    // Judul modal
    document.getElementById("judulModalAgenda").textContent =
      "Edit Agenda";

    // Isi data utama
    document.getElementById("judulAgenda").value = agenda.judul || "";
    document.getElementById("tanggalAgenda").value = agenda.tanggal || "";
    document.getElementById("waktuAgenda").value = agenda.waktu || "";
    document.getElementById("catatanAgenda").value = agenda.catatan || "";

    // Jenis agenda
    const jenis = agenda.pengulangan === "tidak"
      ? "sekali"
      : "berulang";

    document.querySelector(
      `input[name="jenisAgenda"][value="${jenis}"]`
    ).checked = true;

    // Jenis pengulangan
    document.getElementById("jenisPengulangan").value =
      agenda.pengulangan === "tidak"
        ? "harian"
        : agenda.pengulangan;

    // Interval khusus
    document.getElementById("intervalJumlah").value =
      agenda.intervalJumlah || 10;

    document.getElementById("intervalSatuan").value =
      agenda.intervalSatuan || "hari";

    // Pengingat
    document.querySelectorAll(
      'input[name="pengingatAgenda"]'
    ).forEach(function(input) {

      input.checked = (agenda.pengingat || [])
        .includes(Number(input.value));

    });

    // Perbarui tampilan pilihan agenda
    document.querySelector(
      'input[name="jenisAgenda"]:checked'
    ).dispatchEvent(new Event("change", { bubbles: true }));

    document.getElementById("jenisPengulangan")
      .dispatchEvent(new Event("change", { bubbles: true }));

    // Simpan ID agenda yang sedang diedit
    form.dataset.editId = agenda.id;

    // Ubah teks tombol
    form.querySelector(".btn-simpan-agenda").textContent =
      "Simpan Perubahan";

    bukaModal("modalAgenda");

  } catch (error) {

    console.error("Gagal membuka agenda:", error);

    alertCustom({
      judul: "Gagal Membuka",
      pesan: "Terjadi kesalahan saat membuka agenda.",
      tipe: "gagal",
      tombolLanjut: "Coba lagi"
    });

  }

}
