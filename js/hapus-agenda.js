
import { hapusAgenda } from "./agenda.js";

export async function hapusDataAgenda(id) {

  try {

    await hapusAgenda(Number(id));

    return true;

  } catch (error) {

    console.error("Gagal menghapus agenda:", error);

    return false;

  }

}
