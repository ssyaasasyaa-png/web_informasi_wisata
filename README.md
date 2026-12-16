# Jelajah Nusantara — Website Informasi Wisata Daerah

## Identitas Mahasiswa
- **Nama:** Syasya Nadia Herliani
- **NIM:** 241091700343
- **Program Studi:** Sistem Informasi S-1
- **Universitas:** Universitas Pamulang, Kampus Serang
- **Mata Kuliah:** Pemrograman Web 1
- **Nomor Absensi:** 25
- **Tema:** Website Informasi Wisata Daerah

## Deskripsi
Jelajah Nusantara merupakan website informasi wisata daerah yang menampilkan lima destinasi pilihan di Indonesia, yaitu Bali, Bromo, Labuan Bajo, Raja Ampat, dan Yogyakarta. Website menyediakan informasi lokasi, kategori, perkiraan harga tiket, fasilitas, serta formulir untuk menyimpan rencana kunjungan.

## Fitur
- Beranda dan navigasi responsif.
- Lima kartu informasi destinasi dengan foto lokal JPG.
- Pencarian berdasarkan nama, lokasi, dan kategori.
- Filter kategori wisata.
- Data destinasi dimuat dari `destinasi.json` menggunakan AJAX (`$.ajax`).
- Indikator loading dan pesan berhasil/gagal saat mengambil JSON.
- Formulir rencana kunjungan dengan validasi nama, email, telepon, tanggal, dan jumlah pengunjung.
- Tambah dan hapus destinasi.
- Tambah dan hapus rencana kunjungan.
- Penyimpanan data melalui `localStorage`.
- Manipulasi DOM, event handling, dan efek jQuery.
- Tampilan responsif untuk laptop, tablet, dan smartphone.

## Teknologi
HTML5, CSS3, JavaScript, DOM, Event Handling, jQuery 3.7.1, AJAX, JSON, dan LocalStorage.

## Struktur Folder
```text
Jelajah_Nusantara_UAS/
├── assets/
│   ├── bali.jpg
│   ├── bromo.jpg
│   ├── labuan-bajo.jpg
│   ├── raja-ampat.jpg
│   └── yogyakarta.jpg
├── index.html
├── style.css
├── script.js
├── destinasi.json
└── README.md
```

## Cara Menjalankan
1. Ekstrak folder project.
2. Buka folder `Jelajah_Nusantara_UAS` menggunakan Visual Studio Code.
3. Pastikan ekstensi Live Server sudah terpasang.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Website akan terbuka melalui alamat lokal, biasanya `http://127.0.0.1:5500`.

AJAX membutuhkan server lokal atau GitHub Pages; jangan membuka HTML langsung melalui `file://`.

## Pengujian
1. Pastikan lima foto destinasi tampil pada halaman.
2. Cari kata `Bali`, lalu coba filter kategori.
3. Klik tombol **Muat info wisata dari JSON** dan perhatikan status AJAX.
4. Isi formulir rencana kunjungan dengan data valid dan tidak valid.
5. Tambahkan destinasi, lalu uji tombol hapus.
6. Muat ulang halaman untuk memastikan data LocalStorage tetap tersimpan.
7. Uji tampilan melalui laptop dan smartphone.

## Tautan
- **Repository GitHub:** Isi dengan tautan repository project.
- **Website GitHub Pages:** Isi setelah dipublikasikan.
- **Video Tutorial:** Isi dengan tautan video tutorial UAS.

## Catatan
Harga tiket dan informasi fasilitas merupakan data contoh untuk keperluan demonstrasi tugas, bukan harga resmi terbaru. Data pemesanan dan destinasi tambahan disimpan pada browser menggunakan LocalStorage, bukan database server. Foto destinasi berada di folder `assets/` dan alamat gambarnya sudah disesuaikan pada `destinasi.json`.
