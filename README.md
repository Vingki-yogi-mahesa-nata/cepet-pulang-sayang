# Pemutar Musik + Halaman Hadiah

## Struktur
```
music-player/
├── index.html          kerangka halaman (HTML)
├── css/style.css       semua tampilan (CSS)
├── js/
│   ├── config.js       <-- EDIT DI SINI: lagu, foto, isi surat
│   ├── player.js       logika pemutar musik
│   ├── hadiah.js       surat, bingkai foto, efek scroll, telepon 3D
│   ├── hati3d.js       hati 3D (three.js)
│   ├── amplop-kado.js  amplop dan kado interaktif
│   └── kado3d.js       kado 3D (three.js)
└── assets/
    ├── music/          taruh lagu di sini
    ├── photos/         taruh foto di sini
    └── images/         taruh cover.jpg (sampul lagu pertama) di sini
```

## Menambah musik
1. Salin file lagu ke `assets/music/`.
2. Buka `js/config.js`, isi `src` tiap lagu di `TRACKS`, mis. `"assets/music/lagu1.mp3"`.
3. Ubah `title` dan `artist`. Durasi asli dibaca otomatis dari file.

## Menambah foto
1. Salin foto ke `assets/photos/`.
2. Di `js/config.js`, ubah `photo` pada `memories`, mis. `"assets/photos/foto1.jpg"`.
3. Sampul lagu pertama: simpan sebagai `assets/images/cover.jpg`.

## Menjalankan di VS Code
Pasang ekstensi **Live Server**, klik kanan `index.html`, pilih **Open with Live Server**.
Setiap simpan file, browser otomatis menyegarkan.

Jangan ubah urutan `<script>` di `index.html`: `config.js` harus dimuat paling awal.
