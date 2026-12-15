---
title: "Kalingga — Kelola Arsip Wilayah yang Terdigitalisasi dan Tergeoreferensi Akurat"
description: "Aplikasi desktop kompleks berbasis AI, Computer Vision OCR, dan GIS untuk orkestrasi pipeline arsip peta Wilkerstat BPS: ekstraksi kode SLS 16 digit, validasi GeoJSON, penamaan baku (_WSS), studio kalibrasi georeferensi (.jgw), hingga manajemen proyek portabel (.kalingga)."
tech_stack: ["Desktop App", "Go 1.25+", "Wails v2", "React", "TypeScript", "Tailwind CSS", "ONNX Runtime", "Computer Vision OCR", "GeoJSON & GIS", "Leaflet GIS"]
categories: ["Aplikasi Desktop", "Data & Analytics", "Sistem Enterprise"]
image_preview: "/images/projects/kalingga/halaman-utama-antrean-peta.png"
images: [
  "/images/projects/kalingga/halaman-utama-antrean-peta.png",
  "/images/projects/kalingga/pipeline-pemrosesan-otomatis.png",
  "/images/projects/kalingga/detail-ekstraksi-kode-sls.png",
  "/images/projects/kalingga/studio-spasial-pratinjau-georeferensi.png",
  "/images/projects/kalingga/manajemen-proyek-kalingga.png"
]
link: "https://github.com/putuwahyu29/kalingga"
featured: true
date: "2026-10-29"
---

## 🗺️ Tentang Kalingga

**Kalingga** (*Kelola Arsip Wilayah yang Terdigitalisasi dan Tergeoreferensi Akurat*) adalah aplikasi desktop komprehensif berbasis kecerdasan buatan (*Artificial Intelligence* & *Computer Vision*) serta Sistem Informasi Geografis (GIS) yang dirancang khusus untuk menangani kompleksitas pengelolaan ribuan arsip peta Satuan Lingkungan Setempat (SLS) Wilkerstat di Badan Pusat Statistik (BPS).

Berbeda dari sekadar alat *rename* atau OCR sederhana, Kalingga mengorkestrasi seluruh siklus kerja digitalisasi arsip wilayah—mulai dari antrean massal dan validasi spasial terhadap poligon GeoJSON, deteksi peta tertukar, inspeksi koordinat GPS dan kode SLS 16 digit, kalibrasi visual georeferensi `.jgw` di atas citra satelit, hingga portabilitas proyek lintas komputer melalui berkas `.kalingga`.

---

### ⚡ Pipeline Pemrosesan Otomatis 4 Tahap

Seluruh alur pemrosesan peta dikendalikan melalui modal **Pipeline Pemrosesan Otomatis** yang modular, di mana setiap tahap dapat diaktifkan atau disesuaikan secara independen:

1. **Tahap 1 — Cek ID SLS**: Membaca kode SLS 16 digit menggunakan pemindaian QR Code lokasi maupun mesin **Offline (Lokal ONNX)** berbasis *Computer Vision OCR*, lengkap dengan opsi *Lewati Pemindaian QR Code* untuk peta yang tidak memiliki QR Code serta validasi terhadap **Berkas GeoJSON Acuan**.
2. **Tahap 2 — Ganti Nama**: Menamai ulang berkas peta secara otomatis mengikuti format baku BPS (`{kode_sls}_WSS.jpg`) dan memverifikasi kesesuaian nama terhadap hasil pembacaan spasial.
3. **Tahap 3 — Georeferensi**: Menghitung parameter transformasi spasial dan menghasilkan *World File* (`.jgw` WGS84 EPSG:4326) secara otomatis agar peta pindaian langsung terpasang pada koordinat bumi yang presisi.
4. **Tahap 4 — Unggah ke Folder Satker**: Mengorganisasikan dan menyalurkan berkas arsip peta yang telah lolos validasi ke direktori satuan kerja tujuan.

#### Mode Eksekusi & Cakupan Berkas
- **Metode Eksekusi Pertahap (*Batching*)**: Memaksimalkan efisiensi cache CPU untuk pemrosesan massal berkecepatan tinggi.
- **Metode Eksekusi Per Berkas (*Streaming*)**: Memproses setiap berkas secara tuntas dari tahap awal hingga langsung tersimpan ke folder output secara *real-time*.
- **Cakupan Fleksibel**: Mendukung pemrosesan untuk *Semua Berkas*, hanya *Belum Selesai* (melanjutkan antrean yang tertunda di tahap aktif), atau *Berkas Terpilih* berdasarkan seleksi di tabel utama.

---

### 🧭 Dasbor Antrean, Audit Kualitas & Bagi Wilayah

- **Manajemen Antrean & Filter Status**: Mendukung *drag-and-drop* berkas (`JPG`, `JPEG`, `PNG`) maupun impor satu folder penuh dalam mode **Otomatis** atau **Manual**. Tabel antrean dilengkapi filter cepat **Semua**, **Sesuai**, **Perlu Dicek**, **Gagal**, dan **Peta Tertukar**.
- **Skoring Akurasi Ganda**: Setiap baris menampilkan indikator **Akurasi Georef (`Georef T3`)** dan **Akurasi Kode SLS**, status kesesuaian (*Nama Sesuai*, *Spasial Cocok*), serta peringatan diagnostik apabila QR Code dan teks peta tidak terdeteksi sempurna.
- **Master SLS, Bagi Wilayah & Ekspor**: Dilengkapi modul **Master SLS** untuk audit kelengkapan cakupan wilayah, fitur **Bagi Wilayah** untuk distribusi beban kerja, serta **Ekspor** data hasil ekstraksi.

---

### 🔍 Inspeksi Detail SLS & Overlay GIS

Setiap berkas dalam antrean dapat diperiksa secara mendalam melalui panel **Detail Informasi SLS**:

- **Pratinjau & Navigasi Berkas**: Penampil gambar dengan kontrol *zoom*, rotasi, navigasi berurutan antar antrean, tombol **Buka Folder**, serta mode **Overlay GIS**.
- **Penyuntingan & Validasi 16 Digit**: Menampilkan skor *SLS* dan *Georef*, mode pemrosesan (*Offline*), penyuntingan manual **Kode SLS (16 Digit)** terformat (`35.78.020.004.0047.00`), **Nama SLS / RT / RW / Dusun**, **Sub SLS (2 Digit)**, serta hierarki administrasi (**Provinsi**, **Kab/Kota**, **Kecamatan**, **Desa/Kelurahan**).
- **Integrasi Koordinat GPS**: Mendeteksi koordinat pusat peta (*Latitude* & *Longitude*) secara otomatis lengkap dengan tautan langsung **Buka Titik Peta di Google Maps** dan ringkasan status Tahap 1–3 per berkas.

---

### 🛰️ Studio Spasial & Editor Visual Georeferensi

Untuk berkas yang membutuhkan penyempurnaan presisi spasial, Kalingga menyediakan **Pratinjau Spasial & Studio Spasial** berbasis **Leaflet GIS** di atas citra satelit (*Esri / Maxar / Earthstar Geographics*):

- **Editor Spasial Interaktif**: Pengguna dapat menarik titik sudut peta untuk mengatur skala secara proporsional (dengan opsi **Kunci Rasio**) serta menggeser posisi peta langsung di atas citra satelit.
- **Kontrol Kalibrasi Presisi (*Koreksi & Geser*)**:
  - Indikator **Akurasi Spasial Fisik** dan tombol **Koreksi Otomatis**.
  - Pengaturan **Rotasi Peta** (`0°`, `90°`, `180°`, `270°`), kontrol **Dimensi & Ukuran** (rasio sumbu `X` & `Y`, *Simetris Rasio*, *Reset Ukuran Asli*), serta **Opsi Manual Lanjutan (*Nudge & Rasio*)**.
  - Tab **Lapisan & Peta** untuk mengatur transparansi dan layer referensi batas wilayah.
- **Output Standar GIS & Integrasi QGIS**: Perubahan langsung disimpan dengan tombol **Simpan & Timpa `.jgw`** (format WGS84 EPSG:4326) dan dapat langsung diverifikasi menggunakan tombol **Buka di QGIS**.

---

### 📦 Manajemen Proyek Portabel (`.kalingga`)

Kalingga memungkinkan pekerjaan berskala besar dikelola secara kolaboratif dan berkelanjutan melalui berkas proyek **`.kalingga`**:

- **Simpan & Muat Progres Antrean**: Menyimpan seluruh daftar antrean peta (baik yang sudah tuntas maupun belum selesai) beserta rincian status *Selesai Lengkap (`.jgw`)*, *Belum Georeferensi*, dan *Belum Terbaca SLS*.
- **Relokasi Folder Otomatis (*Atur Lokasi Folder*)**: Saat berkas `.kalingga` dipindahkan ke komputer lain, folder gambar sumber dan folder output dapat dihubungkan ulang secara otomatis tanpa mengulang pemrosesan dari awal.

---

### 💡 Nilai Tambah & Dampak

Menghadirkan standar baru dalam pengelolaan arsip peta Wilkerstat BPS—menggabungkan kecepatan AI/OCR offline, ketepatan validasi spasial GeoJSON, serta kontrol georeferensi visual tingkat lanjut dalam satu aplikasi desktop yang portabel dan siap mendukung kebutuhan sensus maupun survei statistik berskala besar.
