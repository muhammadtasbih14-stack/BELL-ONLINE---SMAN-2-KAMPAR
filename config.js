/**
 * ============================================================================
 * KONFIGURASI EKSTERNAL - BEL SEKOLAH OTOMATIS & PENGUMUMAN SUARA
 * SMA NEGERI 2 KAMPAR (NPSN 10400348 | NSS 301 140 660 002)
 * ============================================================================
 *
 * CARA UPLOAD KE GITHUB PAGES:
 * 1. Simpan file ini dengan nama persis: config.js
 * 2. Upload ke folder/root repository yang sama dengan file HTML utama
 *    (mis. index.html atau Aplikasi_Bel_Sekolah_Otomatis_SMAN_2_Kampar_v3_3.html)
 *    beserta file logo.png.
 * 3. Jika suatu saat Anda melakukan New Deployment di Google Apps Script dan
 *    mendapat URL /exec baru, cukup ubah nilai GAS_URL di bawah lalu commit
 *    tanpa perlu mengedit file HTML.
 *
 * CATATAN KEAMANAN:
 * - JANGAN menaruh PIN Admin atau kata sandi di file ini karena config.js
 *   bersifat publik di GitHub Pages. Verifikasi PIN tetap dilakukan di sisi
 *   server Google Apps Script (hash SHA-256 di tab "Pengaturan").
 * ============================================================================
 */

window.BEL_SEKOLAH_CONFIG = {
  // URL Web App Google Apps Script (wajib berakhiran /exec)
  GAS_URL: "https://script.google.com/macros/s/AKfycbyDNHvMME9NERU_Wq94y54j_8thCtU_MWtpOZoxODiXYq3IdOQnSgMopmDbcxzCzKKg/exec",

  // false = Admin tetap dapat menguji URL override sementara lewat menu Cloud & PIN
  // true  = Seluruh perangkat selalu dipaksa memakai GAS_URL di file config.js ini
  FORCE_CONFIG_URL: false,

  // Identitas sekolah bawaan (nama sekolah tetap disinkronkan dari Google Sheets)
  SCHOOL_NAME: "SMA NEGERI 2 KAMPAR",
  NPSN: "10400348",
  NSS: "301 140 660 002",

  // Path file logo sekolah (relatif terhadap file HTML di repository GitHub)
  // Kosongkan ("") jika tidak ingin menampilkan logo.
  LOGO_URL: "logo.png",

  // Interval pengecekan sinkronisasi otomatis (dalam milidetik):
  // 15000 = 15 detik | 25000 = 25 detik (disarankan) | 60000 = 60 detik | 0 = manual saja
  POLL_INTERVAL_MS: 25000,

  // Tema tampilan awal bagi perangkat baru ("dark" atau "light")
  DEFAULT_THEME: "dark",

  // Batas ukuran file ringtone (MB) untuk sinkronisasi ke Google Drive
  // Sesuaikan dengan MAX_RINGTONE_BYTES di Aplikasi_Bel_Sekolah_GAS_2.js (3.5 MB)
  MAX_CLOUD_RINGTONE_MB: 3.5
};
