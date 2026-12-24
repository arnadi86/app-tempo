
import { ambilAgenda, ubahAgenda } from "./agenda.js";

export async function updateAgenda(form) {

  const id = Number(form.dataset.editId);

  if (!id) return false;

  try {

    // Ambil data lama agar properti lain tetap dipertahankan
    const agendaLama = await ambilAgenda(id);

    if (!agendaLama) return false;

    const jenis = document.querySelector(
      'input[name="jenisAgenda"]:checked'
    )?.value;

    const pengingat = Array.from(
      document.querySelectorAll(
        'input[name="pengingatAgenda"]:checked'
      )
    ).map(input => Number(input.value));

    const data = {

      ...agendaLama,

      judul: document.getElementById("judulAgenda").value.trim(),

      tanggal: document.getElementById("tanggalAgenda").value,

      waktu: document.getElementById("waktuAgenda").value,

      catatan: document.getElementById("catatanAgenda").value.trim(),

      pengulangan: jenis === "berulang"
        ? document.getElementById("jenisPengulangan").value
        : "tidak",

      intervalJumlah: Number(
        document.getElementById("intervalJumlah").value
      ),

      intervalSatuan: document.getElementById("intervalSatuan").value,

      pengingat

    };

    await ubahAgenda(data);

    return true;

  } catch (error) {

    console.error("Gagal memperbarui agenda:", error);

    return false;

  }

}
