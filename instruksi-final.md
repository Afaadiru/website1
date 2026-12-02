# IMPLEMENTASI PENUH (MODE MANDIRI)

Opsi E disetujui. Kerjakan semua tahap sampai selesai tanpa meminta persetujuan antar-tahap. Instruksi ini menggantikan aturan sebelumnya tentang "berhenti tiap tahap", "tanpa commit", dan hal yang masih menunggu persetujuan. Syarat lain yang pernah disepakati tetap berlaku.

Untuk keputusan teknis kecil, pilih opsi paling aman dan sederhana, lalu catat. Buat PROGRES.md berisi status tahap, keputusan, hasil tes, dan sisa pekerjaan. Perbarui tiap tahap. Jika konteks diringkas atau sesi dimulai lagi, baca ulang instruksi-final.md dan PROGRES.md.

## BERHENTI DAN TANYA HANYA JIKA
- Perlu mengubah schema/migrasi, cara kerja autentikasi, atau menambah dependency
- Ada risiko kehilangan data pengguna
- Kemampuan offline lama tidak bisa disetarakan
- Push ditolak remote atau ada konflik Git
- Perlu merge, operasi Git yang membuang/menulis ulang riwayat, atau deploy ke produksi
Jika hanya pengujian yang terhalang (database uji, secret, browser), jangan berhenti: kerjakan bagian lain dan tandai BELUM TERVERIFIKASI.

## KEAMANAN
- Jangan tampilkan atau commit isi file env
- Jangan menulis ke database (termasuk lewat tes API, register, atau seed) karena DATABASE_URL adalah database produksi
  STATUS DATABASE UJI: BELUM
- Jangan mematikan server milik saya di :3100 atau menimpa .next yang dipakainya. Build dan uji di salinan terpisah serta port lain
- Sebelum tiap commit, periksa git diff --cached. Jika ada file AI tool atau env di staging, keluarkan dulu

## ATURAN GIT
- Branch kerja: rombak-layout
- 42 perubahan AI tool (.agents/, .taste-skill/, skills-lock.json, .claude/, .codex/, .deepseek-code/, .dscode/) dibiarkan belum di-commit; jangan stage, commit, atau hapus
- Jangan gunakan git add ., git add -A, atau git commit -a
- Commit lokal diizinkan setelah tes tiap tahap lolos
- Push ke remote DIIZINKAN otomatis setelah tiap tahap lolos, hanya ke branch rombak-layout
- JANGAN push ke main, JANGAN merge, JANGAN deploy
- Jika push gagal karena konflik atau penolakan remote, berhenti dan laporkan di PROGRES.md

## KEPUTUSAN OFFLINE
1. Shell offline generik per fitur: Materi, Diktat, Bank Soal, persiapan Tryout, pengerjaan Tryout. Baru Bank Soal yang terbukti dari prototipe; buktikan tiap shell lain. Pakai prototipe di /tmp/triks-proto-a sebagai referensi jika masih ada, jangan salin mentah. Jika sudah hilang, bangun ulang dari uraian laporan Tahap 0.
2. Semua navigasi ke route detail/pengerjaan, termasuk kartu bab, "Latihan bab", mulai/lanjutkan tryout, dan redirect, harus bekerja offline. Pakai navigasi dokumen. Periksa juga link kembali dan navigasi antarfitur. Full reload diterima.
3. Install tetap atomik: SW baru dianggap siap hanya jika semua shell dan aset wajib tersimpan. Jika gagal, SW lama tetap dipakai. Jangan menyatakan "siap offline" sebelum selesai. Ukur ulang total ukuran untuk semua fitur.
4. Tiap build menyimpan sendiri seluruh aset wajibnya (boleh disalin dari cache lama). Utamakan cache versi aktif, tetapi tab lama tetap harus mendapat aset miliknya. Pembersihan hanya jika terbukti tidak ada tab atau sesi tryout yang masih membutuhkan cache itu; jika ragu, simpan. Cache media tidak boleh dihapus. Selaraskan nama triks-media tanpa menghilangkan data lama. Perhatikan kuota dan laporkan pertumbuhan cache.
5. Stempel versi SW dari build harus berjalan otomatis di npm run build, termasuk di Vercel, tanpa langkah manual.
6. Timeout navigasi 12 detik seperti prototipe. Online lambat tidak boleh disebut offline.
7. Slug tidak valid: saat online 404 bertema; saat offline shell menampilkan "Bab tidak ditemukan" (HTTP 200 diterima).
8. Perbaiki useNetworkStatus: render awal server dan klien harus sama, lalu sinkronkan status setelah mount.
9. Jangan sentuh IndexedDB/localStorage saat update cache. Jangan reload paksa.

## URUTAN
1. Perbaikan hidrasi, daftar bab bersama, fondasi shell/SW
2. Bank Soal
3. Diktat
4. Materi
5. Tryout, API idempoten, outbox
6. Regresi menyeluruh

## SYARAT UI DAN DATA
- Daftar: judul ringkas, filter Kurikulum/Kelas/Pelajaran di URL, tanpa dropdown Bab, kartu yang seluruhnya bisa diklik, 2 kolom desktop dan 1 mobile, status berlabel, tampilan kosong, catatan kurikulum di bawah. Tanpa konten bab.
- Detail: tanpa filter/daftar bab. URL tanpa query. Filter dari sessionStorage dipakai jika cocok dengan bab, termasuk setelah refresh; jika tidak, pakai default turunan yang konsisten. Bab valid tidak boleh 404.
- Pertahankan nilai chapter pada key catatan, progres, poin, dan unduhan. State tidak boleh terbawa antarbab.
- Bank Soal: lebar maks. ±800px, satu penanda "Soal X dari Y" dengan progress bar, navigasi di bawah pilihan, pertahankan lastQuestionIndex.
- Materi/Diktat: lebar baca 65-75 karakter, teks isi minimal 16px. Pertahankan fitur yang ada. "Latihan bab" membuka bab yang sama.
- Status: Materi tetap otomatis selesai saat dibuka; "Tamatkan materi" menyimpan completed; Bank Soal selesai hanya jika 20 soal dijawab dan "Selesai" ditekan. Jika tombol/data belum mendukung, state di memori selama halaman terbuka boleh, tanpa persistensi jawaban baru. completed tidak boleh kembali false. Aturan poin tidak berubah.
- Visual: token tema yang ada, border tanpa putih terang, teks sekunder 13-14px, kontras WCAG AA, hover/focus-visible, mode terang dan gelap.
- Jangan ubah isi materi/soal. Peringkat tetap berfungsi dan tampilannya tidak diubah. Jangan hapus kode lama; laporkan yang tidak terpakai.
- Kegagalan IndexedDB pada catatan, unduhan, progres, dan tryout harus menampilkan pesan. Jangan tampilkan "Disimpan" jika gagal.
- "Unduh untuk offline": pertahankan penyimpanan dan ID. Ubah hanya teks yang menyesatkan agar tidak menjanjikan ketersediaan yang tidak diberikan bundel itu.

## TRYOUT
- Alur: daftar, persiapan (tanpa timer berjalan atau "Soal 1/20"), pengerjaan tanpa sidebar/footer dengan timer dan progres selalu terlihat.
- Sesi di store meta IndexedDB, terpisah per user/tamu. attemptId UUID dibuat saat mulai. Timer dari endsAt absolut. Jawaban disimpan tiap dipilih dan ditolak setelah endsAt.
- Refresh/Back tidak merusak sesi. Tanpa sesi aktif, URL pengerjaan diarahkan ke persiapan, kecuali sedang menampilkan hasil. Sesi aktif menampilkan "Lanjutkan tryout" dan tidak boleh ditimpa. Bisa mengulang dengan attemptId baru. Dialog keluar menjelaskan timer tetap berjalan.
- Finalisasi active -> finalizing -> finalized memakai transaksi compare-and-set. Hasil dihitung sekali. Semua langkah idempoten, bisa dilanjutkan setelah terputus atau dari tab lain. Penulisan jawaban dari dua tab tidak boleh saling menimpa tanpa sengaja. finalized hanya setelah semua penyimpanan lokal berhasil, termasuk outbox.
- Logika poin tidak boleh dobel saat langkah diulang.

## API DAN OUTBOX
- attemptId tervalidasi menjadi Attempt.id. userId hanya dari sesi server. Tangani unique violation secara atomik. ID sama milik user sama: sukses dengan data tersimpan tanpa menimpa; user lain: ditolak tanpa membocorkan data. Request lama tanpa attemptId tetap diterima. Pertahankan validasi skor/durasi.
- Outbox: ID deterministik, terikat pemilik, server menolak jika pemilik tidak cocok dengan sesi. Tamu, logout, sesi kedaluwarsa, dan ganti akun tidak boleh mengirim item atas nama orang lain.
- Item lama tanpa pemilik: jangan hapus dan jangan menebak pemiliknya. Jika tidak bisa dikirim dengan aman, tahan dan tampilkan statusnya.
- Flush aman antar-tab. Retry memakai jeda; gangguan sementara tetap bisa dikirim nanti; item ditolak permanen ditahan tanpa menghambat antrean lain. Item belum terkirim tidak boleh dihapus.
- Periksa juga keamanan kiriman ulang dan kepemilikan pada sinkronisasi poin.

## VERIFIKASI
Tiap tahap yang mengubah kode: npx tsc --noEmit dan production build. Perbaiki kegagalan sebelum lanjut. Jangan melemahkan tes atau mematikan pemeriksaan agar lolos. Jika masalah tetap gagal setelah 3 pendekatan berbeda dan tahap berikutnya bergantung padanya, berhenti dan laporkan.

Tahap 6, dengan browser uji yang sudah tersedia:
- Offline dengan server uji dimatikan, termasuk instalasi pertama tanpa reload
- Semua fitur: ganti kurikulum/kelas/pelajaran termasuk UTBK, bab belum pernah dibuka, klik, akses langsung, refresh, Back/Forward
- Jaringan lambat dan putus-sambung
- Update antara dua build berbeda dengan tab lama terbuka dan tryout berjalan, lalu offline
- Timer, refresh, waktu habis, dua tab, finalisasi terputus
- Catatan, progres, poin, unduhan lama tetap utuh; IndexedDB gagal
- Layout 375/768/1366px, terang/gelap, KaTeX, Peringkat, console bebas #418/#423
- API idempoten dan akun A/B: hanya jika database uji dinyatakan siap. Jika tidak, tandai BELUM TERVERIFIKASI. Mock tidak dihitung sebagai uji nyata.

## LAPORAN AKHIR
Tulis di PROGRES.md dan ringkas di chat: daftar commit; tabel LOLOS / GAGAL / BELUM TERVERIFIKASI; ukuran cache; keputusan yang kamu ambil; kode tak terpakai; temuan konten; checklist manual; cara membatalkan perubahan, termasuk dampaknya pada browser yang sudah memasang SW baru; dan kesimpulan SIAP atau BELUM SIAP deploy. Jangan nyatakan SIAP jika ada pengujian penting yang gagal atau belum terverifikasi. Jangan klaim sudah dites jika belum.

SELESAI-PESAN
