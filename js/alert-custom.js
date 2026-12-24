
 // ===================================
 // APP TEMPO
 // FILE: alert-custom.js
 // ===================================

export function alertCustom(options = {}) {

  const pengaturan = typeof options === "string"
    ? { pesan: options }
    : options;

  const {
    judul = "Pemberitahuan",
    pesan = "",
    tombolBatal = "Batal",
    tombolLanjut = "Mengerti",
    jumlahTombol = 1,
    tipe
  } = pengaturan;


  // ===================================
  // KONFIGURASI IKON DAN WARNA
  // ===================================

  const konfigurasi = {

    sukses: {
      ikon: "fa-circle-check",
      warna: "#16a34a",
      latar: "#dcfce7"
    },

    gagal: {
      ikon: "fa-circle-xmark",
      warna: "#dc2626",
      latar: "#fee2e2"
    },

    peringatan: {
      ikon: "fa-triangle-exclamation",
      warna: "#d97706",
      latar: "#fef3c7"
    },

    info: {
      ikon: "fa-circle-info",
      warna: "#1688c9",
      latar: "#dbeafe"
    },

    konfirmasi: {
      ikon: "fa-circle-question",
      warna: "#1688c9",
      latar: "#dbeafe"
    },

    hapus: {
      ikon: "fa-trash-can",
      warna: "#dc2626",
      latar: "#fee2e2"
    }

  };


  const jenis = tipe || "info";

  const tema = konfigurasi[jenis] || konfigurasi.info;


  return new Promise(function(resolve) {


    // ===================================
    // CSS
    // ===================================

    if (!document.getElementById("styleAlertCustom")) {

      const style = document.createElement("style");

      style.id = "styleAlertCustom";

      style.textContent = `

        .alert-custom-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(25, 35, 45, 0.55);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
        }

        .alert-custom-box {
          width: 100%;
          max-width: 360px;
          padding: 28px 22px 24px;
          background: #ffffff;
          border-radius: 28px;
          box-shadow: 0 12px 35px rgba(0,0,0,0.18);
          animation: alertCustomMuncul 0.22s ease;
          text-align: center;
        }

        .alert-custom-ikon {
          width: 88px;
          height: 88px;
          margin: 0 auto 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 43px;
        }

        .alert-custom-judul {
          margin: 0 0 18px;
          color: #263746;
          font-size: 22px;
          font-weight: 600;
        }

        .alert-custom-pesan {
          margin: 0;
          color: #8493a0;
          font-size: 16px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .alert-custom-aksi {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 32px;
        }

        .alert-custom-tombol {
          flex: 1;
          min-width: 0;
          padding: 14px 12px;
          border: none;
          border-radius: 13px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.15s, transform 0.15s;
        }

        .alert-custom-tombol:active {
          transform: scale(0.97);
          opacity: 0.85;
        }

        .alert-custom-batal {
          background: #edf1f6;
          color: #52616d;
        }

        .alert-custom-lanjut {
          color: #ffffff;
        }

        @keyframes alertCustomMuncul {
          from {
            opacity: 0;
            transform: scale(0.93);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

      `;

      document.head.appendChild(style);

    }


    // ===================================
    // BUAT OVERLAY
    // ===================================

    const overlay = document.createElement("div");

    overlay.className = "alert-custom-overlay";


    // ===================================
    // KOTAK ALERT
    // ===================================

    const box = document.createElement("div");

    box.className = "alert-custom-box";


    // ===================================
    // IKON DENGAN RADIUS
    // ===================================

    const ikonElement = document.createElement("div");

    ikonElement.className = "alert-custom-ikon";

    ikonElement.style.backgroundColor = tema.latar;
    ikonElement.style.color = tema.warna;

    const ikonGambar = document.createElement("i");

    ikonGambar.className = `fa-solid ${tema.ikon}`;

    ikonElement.appendChild(ikonGambar);


    // ===================================
    // JUDUL
    // ===================================

    const judulElement = document.createElement("h3");

    judulElement.className = "alert-custom-judul";
    judulElement.textContent = judul;


    // ===================================
    // PESAN
    // ===================================

    const pesanElement = document.createElement("p");

    pesanElement.className = "alert-custom-pesan";
    pesanElement.textContent = pesan;


    // ===================================
    // AREA TOMBOL
    // ===================================

    const aksi = document.createElement("div");

    aksi.className = "alert-custom-aksi";


    // ===================================
    // TUTUP ALERT
    // ===================================

    function tutup(hasil) {

      if (!overlay.isConnected) return;

      overlay.remove();

      document.removeEventListener(
        "keydown",
        tombolKeyboard
      );

      resolve(hasil);

    }


    // ===================================
    // TOMBOL BATAL
    // ===================================

    if (jumlahTombol === 2) {

      const btnBatal = document.createElement("button");

      btnBatal.type = "button";

      btnBatal.className =
        "alert-custom-tombol alert-custom-batal";

      btnBatal.textContent = tombolBatal;

      btnBatal.addEventListener("click", function() {

        tutup(false);

      });

      aksi.appendChild(btnBatal);

    }


    // ===================================
    // TOMBOL LANJUT
    // ===================================

    const btnLanjut = document.createElement("button");

    btnLanjut.type = "button";

    btnLanjut.className =
      "alert-custom-tombol alert-custom-lanjut";

    btnLanjut.textContent = tombolLanjut;

    btnLanjut.style.backgroundColor = tema.warna;

    btnLanjut.addEventListener("click", function() {

      tutup(true);

    });

    aksi.appendChild(btnLanjut);


    // ===================================
    // GABUNGKAN ELEMEN
    // ===================================

    box.appendChild(ikonElement);
    box.appendChild(judulElement);
    box.appendChild(pesanElement);
    box.appendChild(aksi);

    overlay.appendChild(box);

    document.body.appendChild(overlay);


    // ===================================
    // TOMBOL ESCAPE
    // ===================================

    function tombolKeyboard(event) {

      if (event.key === "Escape") {

        tutup(false);

      }

    }

    document.addEventListener("keydown", tombolKeyboard);

    btnLanjut.focus();

  });

}
