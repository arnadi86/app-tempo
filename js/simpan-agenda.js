import { tambahAgenda } from "./agenda.js";

export async function simpanAgenda(form) {
 
 const judul = document.getElementById("judulAgenda").value.trim();
 const tanggal = document.getElementById("tanggalAgenda").value;
 const waktu = document.getElementById("waktuAgenda").value;
 const catatan = document.getElementById("catatanAgenda").value.trim();
 
 const jenis = document.querySelector(
  'input[name="jenisAgenda"]:checked'
 )?.value;
 
 const pengingat = Array.from(
  document.querySelectorAll('input[name="pengingatAgenda"]:checked')
 ).map(input => Number(input.value));
 
 const data = {
  judul,
  tanggal,
  waktu: waktu || "",
  catatan,
  pengulangan: jenis === "berulang" ?
   document.getElementById("jenisPengulangan").value :
   "tidak",
  intervalJumlah: Number(
   document.getElementById("intervalJumlah").value
  ),
  intervalSatuan: document.getElementById("intervalSatuan").value,
  pengingat,
  status: "aktif",
  dibuat: new Date().toISOString()
 };
 
 try {
  
  await tambahAgenda(data);
  
  return true;
  
 } catch (error) {
  
  console.error("Gagal menyimpan agenda:", error);
  
  return false;
  
 }
 
}