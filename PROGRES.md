# PROGRES — Rombak layout, routing detail, dan offline

- Branch: `rombak-layout`
- Commit dasar: `b2c7e68`
- Mulai: 2026-12-02
- Database uji: **BELUM SIAP** — uji API idempoten dan akun A/B akan ditandai BELUM TERVERIFIKASI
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
| 6. Regresi menyeluruh | Belum | — | — |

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

## Sisa pekerjaan
- Semua tahap 1–6.
