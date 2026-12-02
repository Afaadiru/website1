import tkaContent from "@/lib/tka-content.json"

export type TkaMaterial = {
  title: string
  summary: string
  points: string[]
}

type TkaContentFile = { courses: Record<string, { topics: TkaMaterial[] }> }

/** Materi TKA dari lib/tka-content.json, dikunci per courseId + judul bab. */
const tkaByCourseChapter: Record<string, Record<string, TkaMaterial>> = (() => {
  const map: Record<string, Record<string, TkaMaterial>> = {}
  for (const [courseId, course] of Object.entries((tkaContent as TkaContentFile).courses)) {
    const topics: Record<string, TkaMaterial> = {}
    for (const topic of course.topics) {
      topics[topic.title.trim().toLowerCase()] = {
        title: topic.title,
        summary: topic.summary,
        points: topic.points,
      }
    }
    map[courseId] = topics
  }
  return map
})()

export type LearningLesson = {
  objective: string
  explanation: string
  points: string[]
  example: string
  formula?: string
  video?: { title: string; youtubeId: string }
  tka?: TkaMaterial
  source: { label: string; href: string }
}

const curriculumSources = {
  Merdeka: {
    mtk: { label: "Buku teks dan panduan kurikulum, SIBI Kemendikdasmen", href: "https://buku.kemendikdasmen.go.id/katalog" },
    bindo: { label: "CP Bahasa Indonesia SMA/MA, BSKAP", href: "https://kurikulum.kemdikbud.go.id/file/cp/dasmen/8.%20CP%20Bahasa%20Indonesia.pdf" },
    bing: { label: "Katalog buku Bahasa Inggris, SIBI", href: "https://buku.kemendikdasmen.go.id/katalog" },
    utbk: { label: "Kerangka UTBK–SNBT 2026, SNPMB", href: "https://snpmb.id/fr/" },
  },
  K13: {
    default: { label: "Katalog buku K-13 dan Kurikulum Merdeka, SIBI", href: "https://buku.kemendikdasmen.go.id/katalog" },
    utbk: { label: "Kerangka UTBK–SNBT 2026, SNPMB", href: "https://snpmb.id/fr/" },
  },
}

function mathLesson(chapter: string): Omit<LearningLesson, "source"> {
  const t = chapter.toLowerCase()
  if (/eksponen|logaritma/.test(t)) return { objective: "Menggunakan sifat eksponen dan logaritma untuk menyederhanakan bentuk serta memodelkan perubahan berulang.", explanation: "Eksponen menyatakan perkalian berulang. Logaritma adalah operasi kebalikan eksponen: logaritma menjawab pangkat yang diperlukan agar suatu bilangan pokok menghasilkan nilai tertentu.", points: ["Untuk a > 0 dan a ≠ 1, aᵐ · aⁿ = aᵐ⁺ⁿ.", "Untuk a > 0, a ≠ 1, dan x > 0, logₐ x = y setara dengan aʸ = x.", "Model eksponensial cocok untuk pertumbuhan atau peluruhan dengan rasio tetap pada selang waktu yang sama."], example: "Koloni bakteri berjumlah 300 dan menjadi dua kali lipat setiap 4 jam. Setelah 12 jam, jumlahnya 300 × 2³ = 2.400 bakteri.", formula: "a^m\\cdot a^n=a^{m+n}\\qquad \\log_a x=y\\Longleftrightarrow a^y=x" }
  if (/persamaan|pertidaksamaan/.test(t)) return { objective: "Menyusun dan menyelesaikan persamaan atau pertidaksamaan, lalu memeriksa solusi.", explanation: "Kesetaraan dipertahankan dengan melakukan operasi yang sama pada kedua ruas. Pada pertidaksamaan, arah tanda harus dibalik ketika kedua ruas dikalikan atau dibagi bilangan negatif.", points: ["Sederhanakan kedua ruas sebelum mengisolasi variabel.", "Pindahkan suku dengan operasi kebalikan secara seimbang.", "Uji solusi pada bentuk awal; untuk pertidaksamaan, nyatakan himpunan solusinya."], example: "3x + 5 = 20 memberi 3x = 15, sehingga x = 5. Substitusi kembali menghasilkan 20 = 20.", formula: "ax+b=c\\Longrightarrow x=\\frac{c-b}{a},\\quad a\\ne0" }
  if (/fungsi|grafik/.test(t)) return { objective: "Membaca fungsi sebagai aturan pemetaan dan menghubungkan rumus dengan tabel serta grafik.", explanation: "Fungsi memasangkan setiap anggota domain dengan tepat satu nilai keluaran. Pada fungsi linear, koefisien x menentukan gradien dan konstanta menentukan titik potong sumbu-y.", points: ["Domain adalah himpunan masukan yang diperbolehkan.", "f(a) berarti nilai keluaran saat masukan x = a.", "Gradien positif menunjukkan grafik naik dari kiri ke kanan."], example: "Untuk f(x)=2x−3, nilai f(4)=2(4)−3=5. Grafik memotong sumbu-y di (0,−3).", formula: "f(x)=mx+c" }
  if (/sistem persamaan/.test(t)) return { objective: "Menentukan nilai variabel yang memenuhi beberapa persamaan linear secara bersamaan.", explanation: "Solusi sistem persamaan adalah titik potong semua persamaan. Metode eliminasi menghilangkan satu variabel; substitusi mengganti satu variabel dengan bentuk yang setara.", points: ["Samakan koefisien variabel yang akan dieliminasi.", "Lakukan operasi pada seluruh persamaan, bukan hanya satu suku.", "Periksa pasangan solusi pada setiap persamaan awal."], example: "x+y=9 dan x−y=3. Menjumlahkan kedua persamaan memberi 2x=12, jadi x=6 dan y=3.", formula: "\\begin{cases}x+y=9\\\\x-y=3\\end{cases}\\Longrightarrow (x,y)=(6,3)" }
  if (/trigonometri/.test(t)) return { objective: "Menghubungkan perbandingan trigonometri dengan sudut, segitiga siku-siku, dan lingkaran satuan.", explanation: "Untuk sudut lancip pada segitiga siku-siku, sinus adalah sisi depan dibagi hipotenusa, kosinus sisi samping dibagi hipotenusa, dan tangen sisi depan dibagi sisi samping.", points: ["Tentukan dahulu posisi sudut yang ditinjau.", "Gunakan SOH–CAH–TOA untuk memilih perbandingan yang sesuai.", "Identitas sin²θ + cos²θ = 1 berlaku untuk setiap sudut."], example: "Segitiga 3–4–5 dengan θ berhadapan dengan sisi 3 memiliki sin θ=3/5, cos θ=4/5, dan tan θ=3/4.", formula: "\\sin\\theta=\\frac{\\text{sisi depan}}{\\text{hipotenusa}},\\quad \\cos\\theta=\\frac{\\text{sisi samping}}{\\text{hipotenusa}}" }
  if (/statistika/.test(t)) return { objective: "Memilih dan menafsirkan ukuran pemusatan serta penyebaran data.", explanation: "Rata-rata membagi jumlah seluruh nilai dengan banyak data. Median adalah nilai tengah setelah data diurutkan; modus adalah nilai yang paling sering muncul. Rentang menunjukkan selisih nilai terbesar dan terkecil.", points: ["Urutkan data sebelum mencari median.", "Rata-rata peka terhadap nilai ekstrem; median lebih tahan terhadap pencilan.", "Pilih ukuran yang sesuai dengan bentuk sebaran dan konteks data."], example: "Data 2, 3, 3, 4, 18 memiliki median 3 dan rata-rata 6. Nilai ekstrem 18 menarik rata-rata ke atas.", formula: "\\bar{x}=\\frac{\\sum_{i=1}^{n}x_i}{n}" }
  if (/peluang/.test(t)) return { objective: "Menghitung peluang kejadian dan menafsirkan hasilnya sebagai proporsi kemungkinan.", explanation: "Jika semua hasil dalam ruang sampel sama mungkin, peluang kejadian A adalah banyak hasil yang memenuhi A dibagi banyak seluruh hasil.", points: ["Tuliskan ruang sampel agar tidak ada hasil yang terhitung dua kali.", "Peluang berada pada rentang 0 sampai 1.", "Peluang komplemen A adalah 1−P(A)."], example: "Sebuah dadu adil dilempar. Peluang memperoleh bilangan genap adalah 3/6=1/2.", formula: "P(A)=\\frac{n(A)}{n(S)}" }
  if (/barisan|deret/.test(t)) return { objective: "Mengenali pola barisan dan menghitung suku atau jumlahnya.", explanation: "Barisan aritmetika memiliki beda tetap antarsuku; barisan geometri memiliki rasio tetap. Deret adalah penjumlahan suku-suku suatu barisan.", points: ["Cari beda atau rasio dari beberapa suku awal.", "Periksa pola sebelum menggunakan rumus suku ke-n.", "Bedakan suku ke-n (Uₙ) dari jumlah n suku pertama (Sₙ)."], example: "Barisan 5, 8, 11, … memiliki beda 3. Suku ke-10 adalah 5+(10−1)·3=32.", formula: "U_n=a+(n-1)d" }
  if (/matriks/.test(t)) return { objective: "Melakukan operasi matriks dan menggunakan determinan pada matriks persegi.", explanation: "Matriks menyusun bilangan dalam baris dan kolom. Penjumlahan mensyaratkan ordo sama. Determinan matriks 2×2 dihitung dari hasil kali diagonal utama dikurangi hasil kali diagonal lainnya.", points: ["Cek ordo sebelum melakukan operasi.", "Pada perkalian matriks, banyak kolom matriks pertama harus sama dengan banyak baris matriks kedua.", "Determinan hanya didefinisikan untuk matriks persegi."], example: "Untuk [[2,1],[3,4]], determinan = 2·4−1·3=5.", formula: "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc" }
  if (/komposisi|invers/.test(t)) return { objective: "Menentukan komposisi fungsi dan memeriksa invers melalui komposisi identitas.", explanation: "Komposisi (f∘g)(x) berarti keluaran g menjadi masukan f. Invers membalik pemetaan; fungsi memiliki invers jika pemetaannya satu-ke-satu pada domain yang dipilih.", points: ["Kerjakan fungsi paling dalam lebih dahulu.", "Untuk mencari invers, tulis y=f(x), tukar x dan y, lalu selesaikan untuk y.", "Periksa dengan f(f⁻¹(x))=x."], example: "Jika f(x)=2x+1 dan g(x)=x−3, maka (f∘g)(x)=2(x−3)+1=2x−5.", formula: "(f\\circ g)(x)=f(g(x))" }
  if (/limit/.test(t)) return { objective: "Menentukan nilai pendekatan fungsi dan menyelesaikan bentuk tak tentu sederhana.", explanation: "Limit mengamati nilai yang didekati f(x) ketika x mendekati suatu titik. Substitusi langsung dapat dipakai jika fungsi kontinu di titik tersebut.", points: ["Coba substitusi nilai yang dituju.", "Jika muncul 0/0, faktorkan atau sederhanakan bentuk aljabar.", "Nilai limit ditentukan oleh perilaku di sekitar titik, bukan harus oleh nilai fungsi tepat di titik itu."], example: "lim(x→2)(x²−4)/(x−2) = lim(x→2)(x+2)=4, setelah faktor (x−2) disederhanakan.", formula: "\\lim_{x\\to a}f(x)" }
  if (/turunan/.test(t)) return { objective: "Menafsirkan turunan sebagai laju perubahan sesaat dan gradien garis singgung.", explanation: "Turunan mengukur perubahan keluaran terhadap perubahan masukan yang sangat kecil. Aturan pangkat menurunkan xⁿ menjadi n xⁿ⁻¹.", points: ["Turunkan tiap suku menggunakan aturan yang sesuai.", "Konstanta memiliki turunan nol.", "Substitusi nilai x setelah memperoleh fungsi turunan."], example: "Jika f(x)=3x²+2x, maka f′(x)=6x+2. Pada x=1, gradiennya 8.", formula: "\\frac{d}{dx}x^n=nx^{n-1}" }
  if (/integral/.test(t)) return { objective: "Menggunakan integral tak tentu sebagai antiturunan dan integral tentu sebagai akumulasi.", explanation: "Integral tak tentu mengembalikan keluarga fungsi yang turunannya sama, sehingga konstanta integrasi C harus disertakan.", points: ["Naikkan pangkat satu tingkat.", "Bagi dengan pangkat baru.", "Tambahkan C untuk integral tak tentu."], example: "∫(6x²) dx = 2x³+C, sebab turunan 2x³+C adalah 6x².", formula: "\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C,\\quad n\\ne-1" }
  if (/vektor/.test(t)) return { objective: "Merepresentasikan vektor dan menghitung operasi komponen serta hasil kali titik.", explanation: "Vektor memiliki besar dan arah. Dalam koordinat, operasi vektor dilakukan pada komponen yang bersesuaian; hasil kali titik menghasilkan skalar.", points: ["Jumlahkan komponen sejenis.", "Panjang vektor (a,b) adalah √(a²+b²).", "Hasil kali titik (a,b)·(c,d)=ac+bd."], example: "u=(2,−1) dan v=(3,4), maka u·v=2·3+(−1)·4=2.", formula: "(a,b)\\cdot(c,d)=ac+bd" }
  if (/geometri|pengukuran/.test(t)) return { objective: "Memilih sifat geometri yang tepat untuk menyelesaikan masalah panjang, luas, sudut, dan ruang.", explanation: "Geometri menghubungkan bentuk dengan ukuran dan relasi. Buat sketsa berlabel, identifikasi data, lalu gunakan teorema atau rumus yang sesuai dengan satuan.", points: ["Teorema Pythagoras berlaku pada segitiga siku-siku.", "Periksa konsistensi satuan sebelum menghitung.", "Bedakan luas (satuan kuadrat) dan volume (satuan kubik)."], example: "Segitiga siku-siku dengan kaki 6 cm dan 8 cm memiliki hipotenusa √(6²+8²)=10 cm.", formula: "a^2+b^2=c^2" }
  return { objective: `Memodelkan masalah pada topik ${chapter.toLowerCase()} dan memeriksa apakah hasilnya masuk akal.`, explanation: "Mulai dengan menuliskan informasi yang diketahui dan yang ditanyakan. Pilih definisi atau relasi yang sesuai, lakukan perhitungan secara bertahap, lalu tafsirkan hasil dalam konteks.", points: ["Tentukan variabel dan satuan.", "Pilih relasi yang sesuai dengan kondisi soal.", "Substitusi kembali untuk memeriksa hasil."], example: "Ubah informasi verbal menjadi notasi matematika sebelum melakukan operasi." }
}

function languageLesson(courseId: string, chapter: string): Omit<LearningLesson, "source"> {
  const t = chapter.toLowerCase()
  if (courseId === "bindo") {
    if (/laporan hasil observasi/.test(t)) return { objective: "Membedakan laporan hasil observasi dari opini dan menyusun deskripsi yang dapat diverifikasi.", explanation: "Laporan hasil observasi menyajikan objek berdasarkan pengamatan yang sistematis. Informasi umum diikuti uraian bagian atau aspek; pilihan kata perlu jelas, faktual, dan tidak melebih-lebihkan.", points: ["Tentukan objek dan tujuan pengamatan.", "Catat bukti yang dapat diamati atau diukur.", "Kelompokkan ciri umum dan rincian; pisahkan fakta dari tafsiran."], example: "Pernyataan ‘Daun mangga berbentuk lonjong’ dapat diperiksa pada objek. ‘Pohon itu paling indah’ adalah penilaian, bukan hasil observasi objektif." }
    if (/eksposisi|argumentasi/.test(t)) return { objective: "Menilai hubungan tesis, alasan, bukti, dan penegasan ulang dalam teks argumentatif.", explanation: "Teks argumentatif mengajukan klaim lalu mendukungnya dengan alasan dan bukti yang relevan. Bukti yang kuat dapat diperiksa sumbernya dan benar-benar mendukung klaim.", points: ["Rumuskan klaim secara spesifik.", "Uji apakah bukti relevan, cukup, dan berasal dari sumber tepercaya.", "Bedakan korelasi dari sebab-akibat."], example: "Klaim ‘jam tidur cukup membantu konsentrasi’ memerlukan data atau penelitian terkait tidur dan konsentrasi; pengalaman satu orang saja belum cukup." }
    if (/anekdot/.test(t)) return { objective: "Mengenali kritik sosial yang disampaikan melalui humor dan memahami efek ironi.", explanation: "Anekdot menyajikan peristiwa singkat dengan bagian pemicu kelucuan atau kejutan. Humor dapat menyoroti ketidaksesuaian antara aturan yang diucapkan dan tindakan nyata.", points: ["Cari situasi dan tokoh yang menjadi sasaran kritik.", "Perhatikan perubahan makna atau ironi pada bagian akhir.", "Tafsirkan kritik berdasarkan peristiwa, bukan hanya kelucuannya."], example: "Petugas berkata ‘Kami melayani cepat’, lalu memberi nomor antrean tahun depan. Pertentangan ucapan dan keadaan menyindir layanan yang lambat." }
    if (/hikayat|cerpen/.test(t)) return { objective: "Menganalisis tokoh, latar, alur, dan nilai dalam cerita lintas zaman.", explanation: "Cerita dibangun oleh unsur intrinsik seperti tokoh, konflik, latar, alur, dan sudut pandang. Nilai budaya dalam hikayat perlu dipahami dalam konteks zamannya sebelum dibandingkan dengan masa kini.", points: ["Gunakan tindakan dan dialog sebagai bukti watak.", "Hubungkan konflik dengan perubahan tokoh.", "Bedakan nilai yang diceritakan dengan pendapat pembaca."], example: "Jika tokoh mengembalikan amanah meskipun berisiko, tindakan itu menjadi bukti nilai tanggung jawab; simpulan tidak cukup hanya dari label narator." }
    if (/negosiasi/.test(t)) return { objective: "Menyusun tawaran dan tanggapan yang menjaga tujuan sekaligus mencari kesepakatan.", explanation: "Negosiasi adalah proses mencapai kesepakatan ketika pihak-pihak memiliki kepentingan. Tawaran efektif menjelaskan kebutuhan, batas, serta alternatif tanpa menyerang lawan bicara.", points: ["Pisahkan posisi yang diminta dari kepentingan di baliknya.", "Ajukan alasan dan pilihan yang dapat dipertukarkan.", "Pastikan hasil akhir dipahami kedua pihak."], example: "Alih-alih ‘Saya tidak mau harga itu’, sampaikan ‘Anggaran saya Rp80.000; apakah harga itu bisa dicapai jika saya ambil dua buku?’" }
    if (/biografi/.test(t)) return { objective: "Menilai keteladanan tokoh melalui peristiwa, keputusan, dan dampaknya.", explanation: "Biografi menyusun fakta kehidupan seseorang secara kronologis atau tematis. Sikap tokoh disimpulkan dari tindakan yang diceritakan dan perlu didukung peristiwa konkret.", points: ["Bedakan data faktual dengan penilaian penulis.", "Hubungkan keputusan tokoh dengan kondisi yang dihadapi.", "Nilai keteladanan tanpa mengabaikan konteks sejarah."], example: "Kegagalan awal tidak otomatis menunjukkan ketekunan; bukti yang lebih kuat ialah upaya berulang dan perubahan strategi setelah kegagalan." }
    if (/prosedur/.test(t)) return { objective: "Mengurutkan instruksi dan menilai kelengkapan tujuan, alat, serta langkah.", explanation: "Teks prosedur membantu pembaca mencapai hasil melalui langkah yang terurut. Instruksi yang baik menggunakan verba tindakan yang jelas dan menyebut kondisi penting.", points: ["Tentukan hasil yang ingin dicapai.", "Susun langkah secara kronologis dan tidak melompati prasyarat.", "Gunakan kata kerja tindakan dan ukuran yang tidak ambigu."], example: "‘Panaskan air’ kurang terukur; ‘Panaskan 250 ml air hingga mendidih’ memberi instruksi yang lebih dapat diikuti." }
    if (/eksplanasi/.test(t)) return { objective: "Menjelaskan proses atau fenomena melalui urutan sebab dan akibat.", explanation: "Teks eksplanasi menerangkan bagaimana atau mengapa fenomena terjadi. Urutan proses dan hubungan kausal perlu dibedakan; dua kejadian berurutan belum tentu memiliki hubungan sebab-akibat.", points: ["Identifikasi fenomena yang dijelaskan.", "Susun tahapan atau penyebab secara logis.", "Dukung hubungan sebab-akibat dengan penjelasan atau bukti."], example: "Awan gelap diikuti hujan tidak membuktikan awan menyebabkan semua hujan; teks perlu menjelaskan proses kondensasi dan jatuhnya butir air." }
    if (/ceramah|editorial/.test(t)) return { objective: "Menemukan tesis, alasan, dan ajakan serta memeriksa kekuatan argumentasinya.", explanation: "Ceramah dan editorial menyampaikan pandangan kepada khalayak. Tujuan persuasif tidak menggantikan kebutuhan akan alasan yang relevan dan data yang akurat.", points: ["Tandai isu dan sikap penulis.", "Hubungkan tiap alasan dengan klaim utama.", "Periksa apakah ajakan sejalan dengan bukti yang disajikan."], example: "Ajakan mengurangi sampah akan lebih meyakinkan jika disertai data sampah dan langkah yang dapat dilakukan audiens." }
    if (/proposal|ilmiah/.test(t)) return { objective: "Merumuskan masalah, tujuan, metode, dan bukti secara runtut dalam tulisan ilmiah.", explanation: "Tulisan ilmiah menuntut pertanyaan yang terarah, metode yang dapat dijelaskan, bukti yang relevan, dan simpulan yang tidak melampaui data.", points: ["Pastikan pertanyaan dapat diteliti.", "Catat sumber dan metode pengumpulan data.", "Simpulkan hanya hal yang didukung data."], example: "Survei 20 teman sekelas dapat menggambarkan kelompok itu, tetapi tidak otomatis mewakili semua siswa Indonesia." }
    if (/drama/.test(t)) return { objective: "Menganalisis konflik dan karakter melalui dialog serta petunjuk panggung.", explanation: "Naskah drama mengembangkan konflik terutama melalui dialog dan tindakan. Petunjuk laku membantu pembaca membayangkan gerak, suasana, atau intonasi.", points: ["Tentukan tujuan tokoh dalam adegan.", "Cari pertentangan kepentingan yang menggerakkan dialog.", "Gunakan petunjuk laku sebagai bukti tafsir."], example: "Tokoh yang berkata ‘Aku tidak takut’ sambil mundur dapat dibaca berbeda dari ucapan yang sama disertai langkah maju." }
    if (/surat lamaran/.test(t)) return { objective: "Menulis surat lamaran yang sesuai posisi, menggunakan bahasa baku, dan menyebut kualifikasi relevan.", explanation: "Surat lamaran kerja adalah komunikasi formal. Isinya perlu merujuk posisi yang dituju, menyampaikan kompetensi secara jujur, dan menyertakan dokumen yang diminta.", points: ["Gunakan identitas dan tujuan surat yang jelas.", "Pilih pengalaman yang relevan dengan persyaratan.", "Periksa ejaan, lampiran, dan kesantunan."], example: "Daripada ‘Saya pekerja keras’, tulis bukti: ‘Saya mengelola pencatatan inventaris organisasi selama satu tahun.’" }
    if (/novel/.test(t)) return { objective: "Menginterpretasikan tema dan perkembangan tokoh dengan bukti dari teks.", explanation: "Tema merupakan gagasan yang berkembang melalui konflik, pilihan tokoh, dan akibatnya. Tema bukan sekadar topik; tafsir harus didukung rangkaian peristiwa.", points: ["Ikuti perubahan tokoh dari awal hingga akhir.", "Cari pola konflik atau citraan yang berulang.", "Jelaskan tafsir tema dengan peristiwa spesifik."], example: "Topik ‘persahabatan’ menjadi tema tentang kepercayaan jika keputusan tokoh dan akibat konflik berulang kali menguji kejujuran." }
    if (/artikel|tajuk/.test(t)) return { objective: "Mengenali gagasan utama dan menilai apakah fakta mendukung pendapat dalam artikel.", explanation: "Artikel menyampaikan informasi atau gagasan kepada pembaca. Tajuk rencana mewakili sikap redaksi; pembaca perlu membedakan data, interpretasi, dan rekomendasi.", points: ["Temukan klaim utama setiap bagian.", "Periksa sumber, tanggal, dan relevansi data.", "Bandingkan kesimpulan dengan bukti yang benar-benar disajikan."], example: "Angka ‘naik 20%’ perlu konteks: naik dari berapa, dalam periode apa, dan menurut sumber mana?" }
    return { objective: "Menyunting kalimat agar makna, ejaan, dan hubungan antargagasan jelas.", explanation: "Penyuntingan memperbaiki ketepatan bentuk dan keterbacaan tanpa mengubah maksud penulis. Kalimat efektif memiliki gagasan yang utuh, hemat, dan hubungan unsur yang jelas.", points: ["Periksa subjek dan predikat.", "Hilangkan kata mubazir tanpa menghapus makna.", "Cek ejaan, tanda baca, dan konsistensi istilah."], example: "‘Para siswa-siswa sedang belajar’ dapat disunting menjadi ‘Para siswa sedang belajar.’" }
  }
  if (/descriptive/.test(t)) return { objective: "Identifying the subject and selecting specific details that help a reader picture it.", explanation: "A descriptive text presents a particular person, place, or thing. The identification introduces the subject; details describe observable features and may include the writer's response.", points: ["Find the specific subject, not only the broad category.", "Separate observable details from general praise.", "Notice adjectives and sensory language that build an image."], example: "‘The library is wonderful’ is vague. ‘Tall windows brighten the quiet reading room’ gives a reader concrete details." }
  if (/recount/.test(t)) return { objective: "Recognizing the sequence and purpose of a recount.", explanation: "A recount retells past events, usually in chronological order. An orientation gives context; events recount what happened; a reorientation may close with a reflection.", points: ["Use time markers to track sequence.", "Check past-tense verbs in event narration.", "Do not confuse a personal reflection with a new event."], example: "‘First we registered. Then the guide led us inside. I was surprised by the old maps.’ The last sentence is a reflection." }
  if (/narrative/.test(t)) return { objective: "Explaining how a narrative's conflict shapes events and resolution.", explanation: "Narratives develop characters through a problem or conflict. The resolution shows how the conflict ends; a moral or coda may follow but is not required in every story.", points: ["Identify the initiating problem.", "Track choices that change the situation.", "Distinguish resolution from the story's general topic."], example: "A lost key is a plot problem; a character learning to ask for help may be a theme supported by the resolution." }
  if (/procedure/.test(t)) return { objective: "Following and evaluating a procedure with clear, ordered instructions.", explanation: "A procedure explains how to make or do something. Effective instructions state a goal and arrange actions in a sequence the reader can follow.", points: ["Look for imperative verbs.", "Check whether steps depend on earlier steps.", "Notice quantities and safety conditions."], example: "‘Add the flour gradually while stirring’ states both the action and how to perform it." }
  if (/exposition|discussion/.test(t)) return { objective: "Identifying claims, supporting reasons, and the relationship between evidence and conclusion.", explanation: "An exposition argues for a position with reasons. A discussion usually considers more than one side before reaching a conclusion; neither format makes unsupported claims reliable.", points: ["State the writer's claim in one sentence.", "Match each piece of evidence to the claim it supports.", "Notice whether an opposing view is represented fairly."], example: "A survey of one class supports a statement about that class, not automatically about every student." }
  if (/application letter/.test(t)) return { objective: "Reading a formal application letter for purpose, qualifications, and appropriate register.", explanation: "An application letter connects a candidate's relevant experience to a specific role. Formal tone, accurate details, and a clear request help the reader assess the application.", points: ["Identify the position being applied for.", "Match stated skills to evidence in the text.", "Use a professional closing and avoid unsupported claims."], example: "‘I helped organize three school events’ is more informative than ‘I am very capable.’" }
  return { objective: `Read ${chapter.toLowerCase()} for purpose, organization, and evidence.`, explanation: "Reading well means identifying what the text says, how its parts work together, and which details support an interpretation. Context helps resolve unfamiliar vocabulary, but a plausible guess still needs textual evidence.", points: ["Locate the main claim or purpose.", "Use nearby sentences to infer the meaning of a word.", "Support an answer with a detail from the passage."], example: "When a pronoun such as ‘they’ appears, trace it to the nearest noun phrase that agrees in number and meaning." }
}

const LIT_ID_TOPICS = new Set([
  "teks laporan hasil observasi",
  "teks eksposisi dan argumentasi",
  "anekdot dan kritik sosial",
  "teks prosedur",
  "teks eksplanasi",
  "ceramah dan editorial",
])

const litIdExamples: Record<string, string> = {
  "teks laporan hasil observasi":
    "Laporan tanaman mangga dimulai dari klasifikasi, lalu mendeskripsikan akar sampai buah, kemudian manfaatnya.",
  "teks eksposisi dan argumentasi":
    "Tesis pengurangan plastik sekali pakai didukung data dampak lingkungan dan contoh kebijakan, lalu ditegaskan ulang.",
  "anekdot dan kritik sosial":
    "Warga yang dipindah antarloket tanpa penjelasan menjadi sindiran terhadap pelayanan publik yang tidak efektif.",
  "teks prosedur": "Prosedur membuat teh memuat tujuan, bahan, dan langkah berurutan hingga disajikan.",
  "teks eksplanasi": "Proses hujan dijelaskan dari penguapan dan kondensasi hingga titik air jatuh.",
  "ceramah dan editorial":
    "Ceramah kedisiplinan mengajak mengatur waktu; editorial kemacetan menilai kebijakan transportasi.",
}

/** Materi UTBK lit-id untuk topik Bahasa Indonesia yang dipetakan dari konten SMA. */
function litIdTopicLesson(chapter: string): Omit<LearningLesson, "source"> | null {
  const key = chapter.trim().toLowerCase()
  if (!LIT_ID_TOPICS.has(key)) return null
  const topic = tkaContent.courses.bindo.topics.find((item) => item.title.trim().toLowerCase() === key)
  if (!topic) return null
  return {
    objective: topic.summary,
    explanation: topic.summary,
    points: topic.points,
    example: litIdExamples[key] ?? "Gunakan struktur dan ciri kebahasaan untuk menganalisis contoh teks.",
  }
}

export function getLesson(curriculum: string, courseId: string, chapter: string): LearningLesson {
  const base = courseId === "mtk" ? mathLesson(chapter) : ["pu", "ppu", "pbm", "pk", "lit-id", "lit-en", "pm"].includes(courseId) ? utbkLesson(courseId, chapter) : languageLesson(courseId, chapter)
  const source = courseId.startsWith("lit-") || ["pu", "ppu", "pbm", "pk", "pm"].includes(courseId)
    ? curriculumSources[curriculum === "Kurikulum 2013" ? "K13" : "Merdeka"].utbk
    : curriculum === "Kurikulum 2013"
      ? curriculumSources.K13.default
      : curriculumSources.Merdeka[courseId as "mtk" | "bindo" | "bing"] ?? curriculumSources.K13.default
  const tka = tkaByCourseChapter[courseId]?.[chapter.trim().toLowerCase()]
  return tka ? { ...base, source, tka } : { ...base, source }
}

function utbkLesson(courseId: string, chapter: string): Omit<LearningLesson, "source"> {
  // Video per bab (kunci memakai nama bab huruf kecil agar cocok dengan katalog).
  const videos: Record<string, Record<string, { title: string; youtubeId: string }>> = {
    pu: {
      "penalaran induktif": { title: "Penalaran Induktif", youtubeId: "kkhtKqc0Qao" },
      "penalaran deduktif": { title: "Penalaran Deduktif", youtubeId: "sMYlvkg_Wl4" },
      "penalaran kuantitatif": { title: "Penalaran Kuantitatif", youtubeId: "F8y8a6nRnO0" },
    },
    ppu: {
      "makna kata dan relasi": { title: "Makna Kata dan Relasi", youtubeId: "wS1qdWb4lNc" },
      "ide pokok dan simpulan": { title: "Ide Pokok dan Simpulan", youtubeId: "C1_29KxV7SI" },
      "informasi tersurat dan tersirat": { title: "Informasi Tersurat dan Tersirat", youtubeId: "479J3b5-gTI" },
      "kohesi dan koherensi": { title: "Kohesi dan Koherensi", youtubeId: "kReVh98_yLE" },
    },
    pbm: {
      "kalimat efektif": { title: "Kalimat Efektif", youtubeId: "MSCNEGjb5zE" },
      "ejaan dan tanda baca": { title: "Ejaan dan Tanda Baca", youtubeId: "mogAO0SVvNM" },
      "kepaduan paragraf": { title: "Kepaduan Paragraf", youtubeId: "z9tnhPEDSNE" },
      "perbaikan dan penyuntingan": { title: "Perbaikan dan Penyuntingan", youtubeId: "HCTjKx23r_E" },
    },
    pk: {
      "bilangan dan operasi": { title: "Bilangan dan Operasi", youtubeId: "wqrsZIG_Rlo" },
      aljabar: { title: "Aljabar", youtubeId: "kb-yp_JdfH4" },
      "rasio dan proporsi": { title: "Rasio dan Proporsi", youtubeId: "bwPsvJeFPa0" },
      geometri: { title: "Geometri", youtubeId: "elG-U__wG7g" },
      "statistika dan peluang": { title: "Statistika dan Peluang", youtubeId: "MCvRs3eaobA" },
    },
  }

  const lessons: Record<string, Omit<LearningLesson, "source">> = {
    pu: { objective: "Menarik kesimpulan dan menguji pola atau hubungan berdasarkan informasi yang diberikan.", explanation: "Penalaran umum menilai bagaimana peserta mengolah aturan dan bukti. Untuk soal induktif, cari pola yang konsisten pada contoh; untuk deduktif, gunakan premis tanpa menambahkan asumsi di luar premis.", points: ["Pisahkan premis, aturan, dan simpulan.", "Uji apakah simpulan wajib benar atau hanya mungkin benar.", "Pada pola bilangan, bandingkan selisih atau rasio beberapa suku."], example: "Premis: semua anggota klub membaca. Rani anggota klub. Maka Rani membaca. Simpulan ini valid karena mengikuti premis." },
    ppu: { objective: "Memahami makna, hubungan gagasan, dan informasi tersirat dalam konteks bacaan.", explanation: "Pengetahuan dan Pemahaman Umum menguji pemahaman kata serta hubungan antaride. Makna kata ditentukan konteks; simpulan harus tetap dibatasi oleh informasi yang tersedia.", points: ["Periksa kata sebelum dan sesudah istilah yang ditanyakan.", "Kenali hubungan sebab, pertentangan, contoh, dan penegasan.", "Jangan menganggap pengetahuan luar sebagai bukti yang tertulis."], example: "Dalam ‘upaya itu belum membuahkan hasil’, kata ‘membuahkan’ berarti menghasilkan, bukan berkaitan dengan buah secara harfiah." },
    pbm: { objective: "Memperbaiki kalimat dan hubungan paragraf agar gagasan tersampaikan secara efektif.", explanation: "Pemahaman Bacaan dan Menulis menilai ketepatan bahasa dalam konteks. Jawaban harus memperbaiki ejaan, struktur, kehematan, atau kepaduan tanpa mengubah maksud utama.", points: ["Periksa kelengkapan subjek dan predikat.", "Gunakan konjungsi sesuai hubungan logis antarkalimat.", "Hilangkan kata mubazir dan pertahankan informasi penting."], example: "‘Karena hujan deras sehingga pertandingan ditunda’ memakai dua penanda sebab-akibat. Sunting menjadi ‘Karena hujan deras, pertandingan ditunda.’" },
    pk: { objective: "Menggunakan bilangan, rasio, aljabar, geometri, serta data untuk menyelesaikan soal kuantitatif.", explanation: "Pengetahuan Kuantitatif menuntut operasi yang tepat dan pembacaan informasi numerik. Tuliskan satuan, estimasikan hasil, lalu periksa apakah jawaban sejalan dengan konteks.", points: ["Ubah persen menjadi pecahan atau desimal sebelum menghitung.", "Untuk perbandingan, samakan satuan dan identifikasi besaran yang tetap.", "Baca tabel atau grafik sebelum memilih operasi."], example: "Diskon 25% dari Rp80.000 adalah Rp20.000, sehingga harga setelah diskon Rp60.000.", formula: "\\text{harga akhir}=\\text{harga awal}\\times(1-\\text{diskon})" },
    "lit-id": { objective: "Menemukan, menafsirkan, menilai, dan merefleksikan informasi dalam teks Bahasa Indonesia.", explanation: "Literasi Bahasa Indonesia menggunakan teks dalam konteks saintek, sosial humaniora, dan personal. Ukur jawaban terhadap isi teks: pahami klaim, cari bukti, lalu nilai batas simpulannya.", points: ["Bedakan gagasan utama dari rincian pendukung.", "Nilai apakah bukti benar-benar mendukung klaim.", "Waspadai simpulan sebab-akibat yang melampaui data."], example: "Jika teks hanya melaporkan perubahan pada satu sekolah, simpulan tidak dapat langsung digeneralisasi ke seluruh sekolah." },
    "lit-en": { objective: "Reading and evaluating English texts by tracing claims, evidence, purpose, and context.", explanation: "English literacy asks readers to understand and assess written information across contexts. A defensible answer follows the passage and distinguishes what it states from what it merely suggests.", points: ["Locate the claim and the evidence offered for it.", "Use context to infer vocabulary and pronoun reference.", "Limit conclusions to the population, time, and conditions described."], example: "A survey of one class can describe that class; it does not by itself establish what every student thinks." },
    pm: { objective: "Menerjemahkan situasi nyata ke model matematika, menyelesaikan model, lalu menafsirkan hasilnya.", explanation: "Penalaran Matematika menguji pemilihan model dan interpretasi, bukan sekadar hitung cepat. Definisikan variabel, nyatakan asumsi, selesaikan model, dan cek satuan serta batas konteks.", points: ["Pilih informasi yang relevan dan abaikan rincian yang tidak diperlukan.", "Representasikan hubungan dengan tabel, diagram, persamaan, atau peluang.", "Tafsirkan kembali hasil ke situasi awal dan periksa kewajarannya."], example: "Jika biaya sewa sepeda Rp10.000 ditambah Rp5.000 per jam, biaya untuk h jam ialah 10.000+5.000h rupiah.", formula: "B(h)=10.000+5.000h" },
  }
  if (courseId === "lit-id") {
    const topicLesson = litIdTopicLesson(chapter)
    if (topicLesson) return topicLesson
  }

  const lesson = lessons[courseId]
  const base = lesson
    ? { ...lesson, explanation: `${lesson.explanation} Fokus bab: ${chapter.toLowerCase()}.` }
    : { objective: `Menganalisis ${chapter.toLowerCase()} sesuai kerangka UTBK–SNBT.`, explanation: "Gunakan informasi pada soal sebagai bukti dan nyatakan batas simpulan secara tepat.", points: ["Tandai informasi yang relevan.", "Pilih aturan atau bukti yang tepat.", "Periksa kembali apakah simpulan mengikuti informasi."], example: "Tuliskan langkah penalaran agar asumsi yang dipakai mudah diperiksa." }
  const video = videos[courseId]?.[chapter.trim().toLowerCase()]
  return video ? { ...base, video } : base
}

