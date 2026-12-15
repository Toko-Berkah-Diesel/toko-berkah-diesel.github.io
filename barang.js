// ============================================================
//  DATA BARANG WEB TOKO BERKAH DIESEL
// ============================================================
//  File ini KHUSUS data barang. Ente boleh edit sendiri di sini,
//  tidak perlu menyentuh index.html.
//
//  CARA TAMBAH BARANG:
//  Tambah satu baris di dalam daftar di bawah, contohnya:
//
//    { nama: "Mur 18", kategori: "Baut & Mur" },
//    { nama: "V-Belt A-42", kategori: "V-Belt" },
//    { nama: "Bearing 6205 SKF", kategori: "Bearing" },
//
//  ATURAN PENTING:
//  1. Setiap baris barang diakhiri koma, termasuk baris terakhir
//     sebelum tanda ];  boleh ada koma juga, lebih aman.
//  2. Nama barang dan kategori ditulis di dalam tanda kutip "...".
//  3. Kategori harus persis salah satu dari 4 ini (huruf besar-
//     kecilnya sama persis):
//       "V-Belt"   "Bearing"   "Spare Part Mesin"   "Baut & Mur"
//     Kalau tulisannya beda, barangnya tidak akan muncul saat
//     jenisnya dipencet.
//  4. JANGAN tulis harga di file ini. Harga beli dari buku
//     catatan tidak boleh tampil di web.
//  5. Kelompok di dalam Baut & Mur (Baut, Mur, Mur Topi, dan
//     lain-lain) ditentukan otomatis dari awal nama barang.
//     Jadi tulis namanya mulai dengan kata yang benar, misalnya
//     "Mur 18", "Mur Topi M-14", "Baut Roda ...", "Baut JIS ...".
//
//  SETELAH EDIT:
//  Simpan file ini (Ctrl+S), lalu upload file barang.js ini saja
//  ke GitHub (Add file -> Upload files -> Commit changes).
//  index.html tidak perlu diupload ulang kalau cuma data berubah.
// ============================================================

// Link Google Sheets data barang (diisi Muse setelah spreadsheet dibuat).
// Kalau kosong, web memakai daftar cadangan di bawah ini.
var linkSpreadsheet = "https://docs.google.com/spreadsheets/d/1Mdso5NgQu0a80h2Imdj5eml4Jm4u-VkZK9HWZ6AyiMM/edit?usp=sharing";

var daftarBarang = [
  { nama: "Baut Hitam 1/2 x 1 1/2", kategori: "Baut & Mur" },
  { nama: "Baut 19 Baja", kategori: "Baut & Mur" },
  { nama: "Baut 19 x 6 Baja", kategori: "Baut & Mur" },
  { nama: "Baut 19 x 7 Baja", kategori: "Baut & Mur" },
  { nama: "Baut Roda Granmax", kategori: "Baut & Mur" },
  { nama: "Baut Roda L.300", kategori: "Baut & Mur" },
  { nama: "Baut Roda Hiline", kategori: "Baut & Mur" },
  { nama: "Baut 5/8 x 1 1/4", kategori: "Baut & Mur" },
  { nama: "Baut 5/8 x 2", kategori: "Baut & Mur" },
  { nama: "Baut 22 x 5 Hitam Baja", kategori: "Baut & Mur" },
  { nama: "Baut 6 Kuning", kategori: "Baut & Mur" },
  { nama: "Baut Nepel Kalor M-10", kategori: "Baut & Mur" },
  { nama: "Baut Nepel Kalor M-12", kategori: "Baut & Mur" },
  { nama: "Baut Nepel Kalor M-12 Scoopy", kategori: "Baut & Mur" },
  { nama: "Baut Nepel Kalor M-14", kategori: "Baut & Mur" },
  { nama: "Baut 1/2 x 15 Hitam", kategori: "Baut & Mur" },
  { nama: "Baut 1/2 x 20 Hitam", kategori: "Baut & Mur" },
  { nama: "Baut 1/2 x 25 Hitam", kategori: "Baut & Mur" },
  { nama: "Baut 5/8 x 20 Hitam", kategori: "Baut & Mur" },
  { nama: "Baut U Kuning", kategori: "Baut & Mur" },
  { nama: "Baut Binabol M-8 x 7", kategori: "Baut & Mur" },
  { nama: "Baut Binabol Stainless M-6", kategori: "Baut & Mur" },
  { nama: "Baut JIS 14 x 100", kategori: "Baut & Mur" },
  { nama: "Baut JIS 17 x 100", kategori: "Baut & Mur" },
  { nama: "Baut JIS 19 x 100", kategori: "Baut & Mur" },
  { nama: "Baut JIS 5/8 x 100", kategori: "Baut & Mur" },
  { nama: "Baut JIS 1 x 1m", kategori: "Baut & Mur" },
  { nama: "Mur M-8 Topi", kategori: "Baut & Mur" },
  { nama: "Mur M-10 Topi", kategori: "Baut & Mur" },
  { nama: "Mur M-12 Topi", kategori: "Baut & Mur" },
  { nama: "Mur 17", kategori: "Baut & Mur" },
  { nama: "Mur 19 Hitam", kategori: "Baut & Mur" },
  { nama: "Mur 19 Kuning", kategori: "Baut & Mur" },
  { nama: "Mur 5/8", kategori: "Baut & Mur" },
  { nama: "Mur 1 in", kategori: "Baut & Mur" },
  { nama: "Mur Roda L.300", kategori: "Baut & Mur" },
  { nama: "Baut Sekrup M-6", kategori: "Baut & Mur" },
  { nama: "Baut Sekrup M-4", kategori: "Baut & Mur" }
];
