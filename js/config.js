/* =====================================================
   config.js - FILE YANG PALING SERING ANDA EDIT
   Di sini Anda mengganti lagu, foto, dan isi surat.
   Muat file ini PALING AWAL (lihat index.html).

   CARA MENAMBAH MUSIK
   1. Taruh file lagu (mp3/m4a/wav) di folder  assets/music/
   2. Isi  src  pada lagu di TRACKS di bawah, mis. "assets/music/lagu1.mp3"
   3. Ubah title dan artist. dur (detik) hanya cadangan, durasi asli
      otomatis dibaca dari file lagu.
   Kalau src kosong atau file tidak ditemukan, pemutar berjalan
   dalam mode simulasi (tanpa suara) memakai dur.

   CARA MENAMBAH FOTO
   1. Taruh foto di folder  assets/photos/
   2. Isi  photo  pada memories di LOVE, mis. "assets/photos/foto1.jpg"
   3. Sampul lagu pertama: taruh gambar bernama  cover.jpg
      di folder  assets/images/
   ===================================================== */

/* ====== Pengaturan lagu ====== */
const START_AT  = 13;   // posisi awal lagu pertama, detik

// Daftar lagu. Ubah title, artist, src (file lagu), dur (detik), dan art (sampul: gradasi atau gambar).
const TRACKS = [
  { title: "Sempurna1", artist: "Andra and the BackBone", dur: 42,  art: "url(assets/images/sempurna-1.jpg) center / cover",
    src: "assets/music/Sempurna- Andra and the BackBone.mp3" },
  { title: "Merindukanmu", artist: " Dash Uciha",   dur: 185, art: "url(assets/images/Merindukanmu-2.jpg) center / cover",
    src: "assets/music/merindukanmu.mp3" },
  { title: "Ceritaku-Ceritamu", artist: "Katyana & Nadhif",  dur: 203, art: "url(assets/images/cintaku-3.jpg) center / cover",
    src: "assets/music/ceritaku-ceritamu.mp3" },
  { title: "Bukti",      artist: "Virgoun",  dur: 176, art: "url(assets/images/bukti-4.jpg) center / cover",
    src: "assets/music/bukti-virgoun.mp3" },
  { title: "Penjaga Hati",          artist: "Nadif Basalamah",       dur: 221, art: "url(assets/images/penjaga-hati.jpg) center / cover",
    src: "assets/music/penjaga hati.mp3" },
  { title: "Hingga Tua Bersama",artist: "Rizky Febian",      dur: 198, art: "url(assets/images/HINGGA.jpg) center / cover",
    src: "assets/music/Hingga Tua Bersama.mp3" }
];

// Catatan sampul per lagu: art bisa berupa gradasi atau gambar, mis.
//   art: "url(assets/images/sampul2.jpg) center / cover"

/* ====== Isi hadiah: ubah di sini ====== */
const LOVE = {
  her: "Sayang",
  since: "2026-11-23T00:00",   // tanggal jadian (TTTT-BB-HH)
  letter: [
    "Hai, Sayang.",
    "Terima kasih sudah jadi tempat paling tenang untuk pulang.",
    "Setiap lagu di sini kupilih sambil membayangkan senyummu.",
    "Semoga harimu selalu selembut senja hari ini."
  ],
  // photo: alamat foto di folder assets/photos/. Kalau file tidak ada, kotak tetap tampil
  // dan bisa diketuk untuk memilih foto dari galeri.
  memories: [
    { cap: "Cantik nya akuu",           photo: "assets/photos/6134100484772532779.jpg", g: "linear-gradient(150deg,#f8b6c8,#e7799f)",
      st: [["heart","top:-24px;right:-18px",66,12],["bow","bottom:48px;left:-20px",60,-12],["sparkle","top:34px;left:-8px",34,0]] },
    { cap: "Tawa yang bikin lupa waktu",  photo: "assets/photos/6134100484772532783.jpg", g: "linear-gradient(150deg,#ffd9b0,#e99a8d)",
      st: [["star","top:-24px;left:-18px",64,-14],["strawberry","bottom:44px;right:-20px",60,10],["sparkle","top:60px;right:-6px",32,0]] },
    { cap: "weleeeee bonuss",           photo: "assets/photos/6134100484772532784.jpg", g: "linear-gradient(150deg,#cdb8f5,#9a7fd6)",
      st: [["cloud","top:-26px;right:-16px",70,8],["flower","bottom:50px;left:-20px",62,-8],["sparkle","bottom:90px;right:-8px",34,0]] }
  ],
  closing: "Aku sayang kamu, hari ini dan seterusnya.",
  gift: "Kamu adalah kado terindah dalam hidupku."
};
