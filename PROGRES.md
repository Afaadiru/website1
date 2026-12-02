# PROGRES — Rombak layout, routing detail, dan offline

- Branch: `rombak-layout`
- Commit dasar: `b2c7e68`
- Mulai: 2026-12-02
- Database uji: **SUDAH SIAP** — diuji 2026-12-02 dengan `.env.test`; akun/attempt audit sudah dibersihkan
- Server milik pengguna di `:3100` tidak disentuh; build/uji dilakukan di salinan terpisah dan port lain
- 42 perubahan file AI tool dibiarkan tidak di-stage/di-commit

## Status tahap

| Tahap | Status | Commit | Tes |
|---|---|---|---|
| 0. Prototipe offline opsi E | Selesai (laporan di chat) | — | Teruji di salinan terpisah |
| 1. Hidrasi, daftar bab bersama, fondasi shell/SW | Selesai | (commit berikut) | tsc OK, build OK, offline daftar OK |
| 2. Bank Soal | Selesai | (commit berikut) | tsc OK, build OK, online/offline OK |
| 3. Diktat | Selesai | (commit berikut) | tsc OK, build OK, online/offline OK |
| 4. Materi | Selesai | (commit berikut) | tsc OK, build OK, online/offline OK |
| 5. Tryout, API idempoten, outbox | Selesai kecuali uji DB | (commit berikut) | tsc OK, build OK, online/offline/two-tab OK; API & A/B BELUM TERVERIFIKASI |
| 6. Regresi menyeluruh | Selesai (dengan BELUM TERVERIFIKASI) | (commit berikut) | Lihat tabel hasil |

## Keputusan
- Opsi E disetujui: satu shell offline kanonik per fitur; klien membaca `window.location.pathname` dari shell.
- Navigasi ke detail memakai anchor dokumen agar shell offline selalu terpakai.
- Detail tanpa query; filter terakhir di `sessionStorage`, default diturunkan dari pelajaran/bab.
- Key lama catatan/progres/poin/unduhan dipertahankan.
- `useNetworkStatus` akan dibuat sama antara SSR dan render klien pertama (online), lalu disinkronkan setelah mount.

## Hasil tes
### Tahap 1
- `npx tsc --noEmit` LOLOS.
- `npm run build` (di `/tmp/triks-build`) LOLOS; `scripts/stamp-sw.mjs` berjalan otomatis.
- Daftar bab: 3 filter (Kurikulum/Kelas/Pelajaran), tanpa dropdown Bab, 6 kartu, 2 kolom desktop (481px + 481px), status berlabel.
- UTBK: filter Kelas hilang, 3 bab, URL tanpa `kelas`.
- Offline (server dimatikan): `/materi`, `/diktat`, `/bank-soal`, `/tryout` tampil; ganti pelajaran offline menjadi Bahasa Indonesia berhasil.
- Hydrasi: tidak ada #418/#423 (penyebab `useNetworkStatus` SSR diperbaiki).
- SW install atomik berhasil; shell 14 entri + aset 58 entri (tahap 1, belum ada shell detail).
- Belum diuji: detail (belum dibuat), mobile, lambat, update build, tryout.

### Tahap 2 — Bank Soal
- `npx tsc --noEmit` LOLOS; `npm run build` LOLOS di salinan uji.
- Detail `/bank-soal/mtk/persamaan-dan-pertidaksamaan`: lebar 800px, satu penanda "Soal 1 dari 20", tanpa dropdown/daftar bab, tombol Sebelumnya/Berikutnya di bawah pilihan.
- Link kembali mempertahankan filter: `/bank-soal?kurikulum=kurikulum-merdeka&kelas=X&pelajaran=mtk`.
- Indeks soal terakhir dipulihkan setelah refresh; jawaban tidak dipersistensikan (sesuai aturan).
- Selesai dengan 20 jawaban → `progress.completed=true` dan status daftar "Latihan selesai".
- Selesai dengan jawaban belum lengkap → ringkasan tampil, tetapi tidak menandai selesai.
- Offline (server dimatikan): akses langsung bab lain, pelajaran lain, level lain, dan UTBK memakai shell Bank Soal; klik, refresh, Back/Forward berhasil; rumus KaTeX tampil.
- Tanpa error hidrasi #418/#423.

### Tahap 3 — Diktat
- `npx tsc --noEmit` LOLOS; `npm run build` LOLOS.
- Detail `/diktat/mtk/trigonometri`: lebar baca 605px, teks 16px, rumus KaTeX, video, tombol Tamatkan, dan "Latihan bab" ke `/bank-soal/mtk/trigonometri`.
- "Tamatkan materi" menulis `progress.completed=true`; daftar menampilkan "Sudah dipelajari".
- Tombol unduhan kini "Simpan ringkasan" / "Ringkasan tersimpan"; ID `diktat:mtk:Trigonometri` dan payload lama dipertahankan; pesan tidak lagi menjanjikan route offline dari bundel.
- Offline: shell Diktat melayani bab/pelajaran/level lain dan UTBK; video dinonaktifkan; "Latihan bab" membuka Bank Soal bab yang sama lewat shell.
- Tanpa #418/#423.

### Tahap 5 — Tryout, API, outbox
- `npx tsc --noEmit` LOLOS; `npm run build` LOLOS. Cache SW: shell 19 entri, aset 64 entri (5 shell + daftar).
- Persiapan: tanpa timer berjalan dan tanpa "Soal 1/20"; informasi 20 soal/30 menit/1 sesi.
- Pengerjaan: tanpa sidebar/footer, timer dan satu penanda progres selalu terlihat; jawaban disimpan tiap pilih; refresh tidak mereset timer/jawaban.
- Keluar dengan konfirmasi: timer tetap berjalan; persiapan menampilkan "Lanjutkan tryout".
- Finalisasi: attemptId UUID tetap, satu attempt, satu outbox deterministik `attempt:<attemptId>`, poin sekali, progres completed.
- Dua tab: jawaban pertanyaan berbeda tergabung; finalisasi bersamaan menghasilkan satu attempt/outbox/poin.
- Finalisasi terputus (fase finalizing tanpa result) dilanjutkan setelah reload dan selesai.
- Waktu habis disimulasikan dengan endsAt lampau: finalisasi otomatis, hasil tampil.
- Setelah final, "Mulai tryout baru" membuat attemptId baru.
- Offline (instalasi pertama, server dimatikan): persiapan dan pengerjaan dari shell; mulai, jawab, refresh, finalisasi, hasil, dan kembali ke persiapan berhasil. Outbox tamu ditahan (owner `guest`) dan tidak dikirim.
- API idempoten, kepemilikan server, skenario akun A/B, sesi kedaluwarsa, dan flush terautentikasi: **BELUM TERVERIFIKASI** karena database uji belum siap. Mock tidak dipakai.
- Outbox: ID deterministik, owner, backoff 5–60 detik, item permanen ditahan, item belum terkirim tidak dihapus, flush memakai Web Lock.
- Identitas owner lokal dipakai agar sesi tryout tetap ditemukan setelah reload offline; dihapus saat keluar eksplisit.

### Tahap 4 — Materi
- `npx tsc --noEmit` LOLOS; `npm run build` LOLOS.
- Detail `/materi/mtk/trigonometri`: lebar baca 605px, teks 16px, KaTeX, catatan, unduhan, "Buka diktat" dan "Latihan bab" ke bab yang sama.
- Materi otomatis menulis `completed=true` saat dibuka; daftar menampilkan "Sudah dipelajari".
- Catatan memakai key lama `mtk::Trigonometri`; tersimpan dan bertahan setelah refresh serta offline.
- "Tamatkan materi" menyimpan completed dan +15 poin; +5 poin belajar tetap sekali per bab.
- Tombol unduhan memakai ID `materi:mtk:Trigonometri`; teks baru "Simpan ringkasan"/"Ringkasan tersimpan".
- Offline: shell Materi melayani bab/pelajaran/level/UTBK lain; catatan offline bertahan; "Buka diktat" membuka Diktat bab yang sama.
- Tanpa #418/#423.

### Tahap 5 — Tryout, API, outbox
- `npx tsc --noEmit` LOLOS; `npm run build` LOLOS. Cache SW: shell 19 entri, aset 64 entri (5 shell + daftar).
- Persiapan: tanpa timer berjalan dan tanpa "Soal 1/20"; informasi 20 soal/30 menit/1 sesi.
- Pengerjaan: tanpa sidebar/footer, timer dan satu penanda progres selalu terlihat; jawaban disimpan tiap pilih; refresh tidak mereset timer/jawaban.
- Keluar dengan konfirmasi: timer tetap berjalan; persiapan menampilkan "Lanjutkan tryout".
- Finalisasi: attemptId UUID tetap, satu attempt, satu outbox deterministik `attempt:<attemptId>`, poin sekali, progres completed.
- Dua tab: jawaban pertanyaan berbeda tergabung; finalisasi bersamaan menghasilkan satu attempt/outbox/poin.
- Finalisasi terputus (fase finalizing tanpa result) dilanjutkan setelah reload dan selesai.
- Waktu habis disimulasikan dengan endsAt lampau: finalisasi otomatis, hasil tampil.
- Setelah final, "Mulai tryout baru" membuat attemptId baru.
- Offline (instalasi pertama, server dimatikan): persiapan dan pengerjaan dari shell; mulai, jawab, refresh, finalisasi, hasil, dan kembali ke persiapan berhasil. Outbox tamu ditahan (owner `guest`) dan tidak dikirim.
- API idempoten, kepemilikan server, skenario akun A/B, sesi kedaluwarsa, dan flush terautentikasi: **BELUM TERVERIFIKASI** karena database uji belum siap. Mock tidak dipakai.
- Outbox: ID deterministik, owner, backoff 5–60 detik, item permanen ditahan, item belum terkirim tidak dihapus, flush memakai Web Lock.
- Identitas owner lokal dipakai agar sesi tryout tetap ditemukan setelah reload offline; dihapus saat keluar eksplisit.

## Hasil akhir Tahap 6

### Tabel verifikasi
| Pemeriksaan | Status |
|---|---|
| tsc + production build tiap tahap | LOLOS |
| Offline instalasi pertama tanpa reload, semua fitur | LOLOS |
| Filter Kurikulum/Kelas/Pelajaran di URL, termasuk UTBK | LOLOS |
| Detail tanpa query, default kelas diturunkan, filter sessionStorage setelah refresh | LOLOS |
| Akses langsung, klik, refresh, Back/Forward, link kembali | LOLOS |
| Shell Materi/Diktat/Bank Soal/Tryout persiapan/pengerjaan | LOLOS |
| "Latihan bab" dan "Buka diktat" ke bab yang sama | LOLOS |
| Bank Soal: satu penanda progres, lebar 800px, navigasi bawah, lastQuestionIndex | LOLOS |
| Status completed: Materi otomatis, Diktat Tamatkan, Bank Soal hanya 20 jawaban | LOLOS |
| Catatan/progres/poin/unduhan lama tetap utuh | LOLOS |
| IndexedDB gagal: pesan di daftar, catatan, unduhan, progres, tryout | LOLOS |
| Jaringan lambat 5 dtk: halaman asli; 15 dtk: shell batas ±13 dtk; halaman uncached memakai slow.html | LOLOS |
| Putus-sambung (drop 1 dari 2 request): reload dari cache | LOLOS |
| Update dua build berbeda dengan tab lama + tryout berjalan | LOLOS |
| Tanpa reload paksa, timer berjalan, cache lama & media dipertahankan, IDB/localStorage utuh | LOLOS |
| Instalasi SW rusak/gagal: SW lama tetap aktif, cache baru tidak dipakai, offline tetap jalan | LOLOS |
| Timer refresh, waktu habis, dua tab, jawaban berbeda tergabung, finalisasi bersamaan/terputus | LOLOS |
| Layout 375/768/1366, mode terang/gelap, KaTeX, Peringkat, 404 | LOLOS |
| Console bebas #418/#423 | LOLOS |
| API idempoten (ID sama/akun lain/unique race) | LOLOS (DB uji) |
| Akun A/B, sesi kedaluwarsa, flush outbox terautentikasi | LOLOS (DB uji) |
| Stempel versi SW di Vercel | Simulasi `vercel-build` LOLOS; Vercel aktual BELUM TERVERIFIKASI |
| iOS/Safari, perangkat nyata, 2G/3G nyata | BELUM TERVERIFIKASI |
| Audit WCAG formal | BELUM TERVERIFIKASI (warna/ukuran diperiksa secara visual/komputasi) |
| Unduhan media PDF/video (jalur lama, tidak dipakai halaman baru) | BELUM TERVERIFIKASI |
| Tampilan kosong daftar | LOLOS (diuji di salinan lokal dengan data dipaksa kosong) |
| Peringkat dengan data login | BELUM TERVERIFIKASI (halaman tampil, DB uji belum siap) |

**GAGAL:** tidak ada temuan fungsional yang gagal.

### Ukuran cache
Diukur pada production build (build uji `0nYZqKBLKTr6U_yCmphCl`, sumber sama dengan final):
- Shell: 19 entri, 270.497 B.
- Aset: 64 entri, 1.844.800 B (JS, CSS, 27 woff2, 6 `/assets/*.css`).
- Total isi cache: **2.115.297 B ≈ 2,02 MiB**.
- Transfer terkompresi seluruh aset: **906.626 B ≈ 0,86 MiB**.
- `navigator.storage.estimate()` (caches): ±4,37 MB (termasuk overhead browser).
- Waktu install di uji ini ±0,66 dtk (aset hangat di HTTP cache); install dingin prototipe ±6 dtk.
- Pertumbuhan per build: ±2,1 MB isi cache (±0,86 MB terkompresi). Setelah update A→B, cache A dan B sama-sama ada (±4,2 MB) ditambah cache media/legacy. **Tidak ada pembersihan otomatis**; jika ragu cache disimpan sesuai instruksi.

### Keputusan teknis
- Satu shell kanonik per fitur: Materi, Diktat, Bank Soal, Tryout persiapan, Tryout pengerjaan.
- Semua kartu/link internal memakai navigasi dokumen (`<a>`/`location.assign`), bukan Next `<Link>`, agar shell offline selalu dipakai. Full reload diterima.
- Detail tanpa query; filter dari sessionStorage bila cocok; default kelas diturunkan dari irisan bab.
- Bank Soal: jawaban tidak dipersistensikan (sesuai izin); completed hanya jika 20 jawaban lengkap.
- Identitas owner tryout/outbox memakai username server yang di-cache lokal agar stabil offline; dihapus saat keluar eksplisit. Item tamu ditahan dan tidak dikirim sebagai akun.
- Outbox: ID deterministik, backoff 5–60 dtk, item permanen ditahan, tidak ada penghapusan item belum terkirim.
- SW: timeout navigasi 12 dtk, `slow.html` saat online lambat, cache versi build, install atomik, tanpa hapus cache lama/media.
- `useNetworkStatus` render awal `true` di server/klien lalu sinkron setelah mount.

### Kode tidak terpakai (dibiarkan)
- `components/learning-hub.tsx` masih dipakai `/ranking`; cabang materi/diktat/bank-soal/tryout di dalamnya kini tidak dipakai.
- `lib/catalog.ts` `chapterFor`.
- `lib/offline-cache.ts` `getAllDownloads`, `getTotalDownloadedBytes`.
- `DownloadButton` jalur media (pdf/media) tidak dipakai halaman baru.
- SW lama tidak menghapus cache `triks-*-v3` milik versi sebelumnya.

### Temuan konten (tidak diubah)
- Judul Diktat `["Konsep","Cara memahami","Periksa kembali"]` tidak selalu cocok dengan isi poin.
- Isi Materi dan Diktat hampir sama; Diktat belum benar-benar lebih ringkas.
- Notasi campuran Unicode di poin dan LaTeX di formula/soal.
- Bank Soal masih menampilkan jawaban benar segera setelah memilih (perilaku lama).

### Checklist manual tersisa
- Verifikasi aktual stempel SW di Vercel (log build + `/sw.js`).
- Jalankan checklist iOS/Safari dan Android nyata, 2G/3G nyata.
- Audit kontras WCAG formal dan pembaca layar.
- Uji unduhan media jika fitur itu nanti dipakai.

### Cara membatalkan
1. `git revert <commit tahap 1..6>` atau kembali ke `main`.
2. Perubahan kode tidak menghapus data IndexedDB/localStorage (catatan, progres, poin, unduhan, sesi tryout).
3. Browser yang sudah memasang SW baru: setelah deploy lama, SW lama akan dipasang kembali dan **dapat menghapus cache build baru**; cache media `triks-media-v1` berisiko terhapus oleh SW lama. Data IndexedDB tetap. Untuk penghapusan bersih: Site settings → Clear site data, atau hapus cache `triks-*` manual.
4. Tanpa deploy, pengguna tetap memakai SW baru sampai ada versi SW berbeda; rollback hanya efektif setelah build/deploy versi lama.

### Verifikasi tambahan 2026-12-02

#### 1. Stempel versi SW di Vercel
- Simulasi perintah Vercel di salinan terpisah: `npm run vercel-build` (prisma generate + next build + stamp) — **LOLOS**.
- `.next/BUILD_ID` = `vE7nIK6Z9YXca9Iyf9qEE`; `public/sw.js` distempel dengan versi yang sama; `match: true`; exit 0.
- Syarat di Vercel: Build Command harus menjalankan `vercel-build`/`npm run build`, bukan `next build` saja (setelan dashboard bisa menimpa). File `public/sw.js` hasil postbuild harus ikut ter-deploy.
- Verifikasi aktual di deployment: cari log `[stamp-sw] public/sw.js distempel untuk build <ID>`; lalu `curl -s https://<preview>/sw.js | grep 'const VERSION'` harus menunjukkan ID yang sama. Belum dilakukan karena tidak ada akses project Vercel.

#### 2. Tampilan kosong
- Diuji di salinan lokal terpisah (`/tmp/triks-empty`) dengan `chaptersFor("bindo")` dipaksa kosong; server dev port 3700; data asli tidak diubah.
- Semua fitur (`materi`, `diktat`, `bank-soal`, `tryout`): 0 kartu, teks "Belum ada bab untuk pilihan ini.", tombol "Kembali ke pilihan awal", catatan kurikulum tampil, tanpa konten bab, tanpa error hidrasi.
- Klik reset kembali ke Matematika: 6 kartu; URL default diperbarui.
- 375px + mode gelap: tanpa overflow horizontal; border/tema gelap benar.

#### 3. Checklist manual iOS/Safari (belum dijalankan)
- Buka di Safari iOS (HTTPS), tunggu service worker aktif, lalu Add to Home Screen; uji start_url `/materi` dan tampilan standalone.
- Offline setelah kunjungan pertama: semua daftar, detail bab yang belum dibuka, Tryout persiapan/pengerjaan, Back/Forward, refresh.
- Update SW: buka tab lama + tryout aktif, deploy build baru, cek tidak ada reload paksa, timer/answers tetap, cache/media/IDB/localStorage utuh.
- Safari ITP/eviction: biarkan aplikasi tidak dipakai beberapa hari, cek apakah SW/cache/IndexedDB masih ada; uji pemulihan.
- Background Sync tidak tersedia di Safari: uji outbox flush saat online/visibilitychange, bukan saat background.
- Timer saat layar terkunci/background: cek hitungan tetap berdasarkan endsAt dan UI mengejar setelah resume; uji waktu habis saat belum dibuka.
- Web Locks/dua tab: buka dua tab Safari, jawab pertanyaan berbeda, finalisasi bersamaan; pastikan satu attempt/outbox/poin.
- Catatan: keyboard virtual, textarea, zoom input, `100svh`, safe-area notch, tombol Keluar/confirm.
- Simpan ringkasan: pastikan ID unduhan lama tetap dikenali dan tidak menampilkan "Disimpan" saat penyimpanan gagal.
- Video YouTube: blokir/hemat kuota, pastikan kartu video nonaktif dan tidak error.
- Peringkat: dengan akun login, tampilan tidak berubah; cek fetch leaderboard offline tidak mengganggu.
- PWA: manifest/ikon maskable, theme-color, orientasi, dan pembukaan dari home screen.
- Uji storage quota ditekan dan Clear Website Data (dampak ke catatan/progres/poin/unduhan).

### Verifikasi DB uji 2026-12-02
- Server uji dijalankan dari salinan build terpisah, hanya memuat `DATABASE_URL` dari `.env.test` + secret sementara di proses. File `.env`/`.env.local` tidak disentuh; isi env tidak ditampilkan/di-commit.
- Registrasi A/B: 303; `/api/points` mengenali username masing-masing.
- Idempoten: POST pertama 200; kiriman ulang ID sama 200 `duplicate:true`, skor tersimpan tetap 15 (tidak ditimpa). ID sama dengan akun B → 403 tanpa `id`/`score`. DB: 1 baris, milik A.
- Dua POST bersamaan ID sama: keduanya 200; DB 1 baris.
- Request lama tanpa `attemptId`: diterima dua kali dan membuat 2 baris (non-idempoten, sesuai catatan).
- Validasi: `attemptId` tidak valid 400; owner body tidak cocok 403 tanpa baris; skor nonangka 400; skor/durasi berlebih di-clamp (20/1800).
- Poin: 55 idempoten; kiriman nilai lebih rendah diabaikan; B tetap 7 terpisah; nilai nonangka 400; leaderboard menunjukkan A 55 dan penanda "Kamu" hanya untuk A.
- Outbox browser A/B: item milik A ditahan saat login B (tidak dikirim atas nama B); item tamu dan item lama tanpa pemilik ditahan, item lama permanen; saat A kembali, item A terkirim. Sesi kedaluwarsa (cookie tidak valid) menahan item; setelah A login lagi item terkirim.
- Verifikasi DB: baris item A (3 percobaan) semuanya milik A; item tamu 0 baris; item lama 0 baris; akun/attempt audit dibersihkan (2 user terhapus, 0 baris tersisa).
- Sesi tryout A/B: key `tryout-session:<username>:...` terpisah; B tidak melihat sesi A dan mendapat tombol Mulai; A kembali melihat "Lanjutkan tryout".

## Kesimpulan
**BELUM SIAP deploy penuh.** API idempoten, kepemilikan, akun A/B, sesi kedaluwarsa, dan outbox terautentikasi sekarang LOLOS dengan database uji. Yang masih belum: verifikasi aktual stempel SW di Vercel, iOS/Safari dan perangkat nyata, audit WCAG formal, serta jalur unduhan media.

## Sisa pekerjaan
- Uji UI Peringkat dengan data login (API sudah diuji) dan flush outbox dua tab terautentikasi secara khusus jika diperlukan.
- Pertimbangkan kebijakan pembersihan cache lama bila pertumbuhan ±2,1 MB/build menjadi masalah kuota.
