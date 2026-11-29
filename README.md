# Triks

Platform persiapan ujian berbasis Next.js. Halaman Materi, Diktat, Bank Soal, Tryout, Peringkat, serta formulir akun tersedia melalui navigasi.

## Menjalankan lokal

1. Salin `.env.example` menjadi `.env`.
2. Isi `DATABASE_URL` dengan URL PostgreSQL dan buat `AUTH_SECRET` acak yang panjang.
3. Jalankan `npm install`, kemudian `npm run db:push` untuk membuat tabel.
4. Jalankan `npm run dev`.

## Deploy di Vercel

Hubungkan proyek Git ke Vercel, tambahkan `DATABASE_URL` dan `AUTH_SECRET` pada Environment Variables, lalu deploy. Database PostgreSQL terkelola seperti Neon dapat digunakan. Jalankan `npm run db:push` sekali dengan URL database produksi sebelum membuka pendaftaran.

## Catatan isi

Katalog bab pada aplikasi adalah kerangka belajar yang bisa diedit di `lib/catalog.ts`. Latihan dibuat oleh aplikasi dan bukan kumpulan soal resmi. Sebelum dipakai sebagai materi kurikulum lengkap, konten tiap bab perlu disunting/ditinjau pendidik dan diselaraskan dengan ATP atau silabus sekolah. Tautan video membuka hasil pencarian YouTube berdasarkan bab yang dipilih.

---

## Mode Offline (Offline-First PWA)

Triks dirancang agar tetap bisa dipakai di daerah dengan koneksi lambat (2G/3G), putus-nyambung, dan kuota terbatas:

### Fitur Tersedia Saat Offline
- Membaca materi & diktat yang sudah pernah dibuka atau diunduh.
- Mengerjakan Bank Soal & Tryout (jawaban & skor disimpan lokal di IndexedDB terlebih dahulu).
- Melihat riwayat skor tryout lokal dan status sinkronisasi.
- Menulis dan menyimpan catatan pribadi per bab secara lokal.
- Mengunduh materi teks secara manual untuk ditandai **"Tersedia offline"**.

### Fitur Dibatasi Saat Offline
- Login / registrasi akun baru (sesi yang sudah masuk sebelumnya tetap valid).
- Mengunduh file media/PDF baru yang belum pernah di-cache.
- Membuka video streaming eksternal (YouTube) & melihat papan peringkat global.
- Sinkronisasi paksa ke server.

### Cara Kerja Sync & Resolusi Konflik
1. Setiap aksi tulis (seperti selesai Tryout) disimpan ke **IndexedDB** (`attempts` & `outbox` di `lib/db.ts`) terlebih dahulu.
2. Saat koneksi kembali online (dideteksi oleh `hooks/useNetworkStatus.ts` lewat `navigator.onLine` + ping ringan ke `/api/ping`), `lib/sync-queue.ts` otomatis mengirim antrean `outbox` ke server (didukung **Background Sync API** di Chrome Android).
3. **Konflik resolusi**:
   - **Progres & jawaban user**: *Client-wins* (data lokal siswa tidak pernah ditimpa).
   - **Data peringkat global**: *Server-wins*.
4. Total cache runtime di `public/sw.js` dibatasi **50 MB** dengan pembersihan otomatis **LRU (Least Recently Used)**.

---

## Panduan Singkat: Cara Belajar Tanpa Internet
1. **Saat ada sinyal**: Buka halaman **Materi** atau **Diktat**, lalu tekan tombol **"Unduh untuk offline"** pada bab yang ingin dipelajari.
2. **Aktifkan Hemat Kuota** (opsional) pada banner bagian atas agar video/media eksternal tidak termuat otomatis.
3. **Install ke Layar Utama** (opsional): Di Chrome Android pilih menu **Tambahkan ke Layar Utama / Install App**; di Safari iOS pilih tombol **Bagikan (Share) → Tambah ke Layar Utama**.
4. **Saat offline**: Buka aplikasi seperti biasa, baca materi, tulis catatan, dan kerjakan kuis/tryout. Hasilmu tersimpan aman dan akan otomatis terkirim saat sinyal kembali.

## Kompatibilitas Browser
- **Chrome Android (disarankan)**: Mendukung penuh PWA install, Service Worker, IndexedDB, Cache Storage, Network Information API (`effectiveType`), dan Background Sync API.
- **Safari iOS (iOS 16.4+)**: Mendukung Service Worker, IndexedDB, Cache Storage, dan Add to Home Screen. Catatan: Safari iOS tidak mendukung Background Sync API dan `navigator.connection.effectiveType`, sehingga sinkronisasi berjalan otomatis saat aplikasi dibuka kembali dalam kondisi online.
