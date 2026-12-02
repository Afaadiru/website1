import { getSnbtQuestions } from "@/lib/snbt-bank"

export type Course = { id: string; name: string; chapters: string[] }
type Question = { id: number; prompt: string; options: string[]; answer: number; explanation: string; source?: string; passage?: string }

export const courses: Course[] = [
  { id: "mtk", name: "Matematika", chapters: ["Eksponen dan logaritma", "Persamaan dan pertidaksamaan", "Fungsi dan grafik", "Sistem persamaan", "Trigonometri", "Geometri dan pengukuran", "Statistika", "Peluang", "Barisan dan deret", "Matriks", "Komposisi dan invers fungsi", "Limit fungsi", "Turunan", "Integral", "Vektor dan geometri ruang"] },
  { id: "bindo", name: "Bahasa Indonesia", chapters: ["Teks laporan hasil observasi", "Teks eksposisi dan argumentasi", "Anekdot dan kritik sosial", "Hikayat dan cerpen", "Teks negosiasi", "Biografi dan keteladanan", "Teks prosedur", "Teks eksplanasi", "Ceramah dan editorial", "Proposal dan karya ilmiah", "Drama dan apresiasi sastra", "Surat lamaran kerja", "Novel dan kritik sastra", "Artikel dan tajuk rencana", "Kebahasaan dan penyuntingan"] },
  { id: "bing", name: "Bahasa Inggris", chapters: ["Descriptive text", "Recount text", "Narrative text", "Announcement and notice", "Procedure text", "Analytical exposition", "Explanation text", "News item and report", "Personal and formal letter", "Application letter", "Discussion text", "Caption and review", "Reading comprehension", "Grammar in context", "Vocabulary and inference"] },
  { id: "pu", name: "Penalaran Umum (UTBK)", chapters: ["Penalaran induktif", "Penalaran deduktif", "Penalaran kuantitatif"] },
  { id: "ppu", name: "Pengetahuan dan Pemahaman Umum (UTBK)", chapters: ["Makna kata dan relasi", "Ide pokok dan simpulan", "Informasi tersurat dan tersirat", "Kohesi dan koherensi"] },
  { id: "pbm", name: "Pemahaman Bacaan dan Menulis (UTBK)", chapters: ["Kalimat efektif", "Ejaan dan tanda baca", "Kepaduan paragraf", "Perbaikan dan penyuntingan"] },
  { id: "pk", name: "Pengetahuan Kuantitatif (UTBK)", chapters: ["Bilangan dan operasi", "Aljabar", "Rasio dan proporsi", "Geometri", "Statistika dan peluang"] },
  { id: "lit-id", name: "Literasi Bahasa Indonesia (UTBK)", chapters: ["Memahami teks informatif", "Menganalisis argumen", "Mengevaluasi bukti", "Membandingkan dua teks", "Teks laporan hasil observasi", "Teks eksposisi dan argumentasi", "Anekdot dan kritik sosial", "Teks prosedur", "Teks eksplanasi", "Ceramah dan editorial"] },
  { id: "lit-en", name: "Literasi Bahasa Inggris (UTBK)", chapters: ["Gagasan utama dan detail", "Inference and reference", "Purpose, tone and structure", "Evidence and comparison"] },
  { id: "pm", name: "Penalaran Matematika (UTBK)", chapters: ["Pemodelan matematika", "Penalaran aljabar", "Geometri kontekstual", "Data dan ketidakpastian"] },
]

export const levels = ["X", "XI", "XII"] as const
export const curricula = ["Kurikulum Merdeka", "Kurikulum 2013"] as const

export function chaptersFor(courseId: string, level: string) {
  const list = courses.find((course) => course.id === courseId)?.chapters ?? courses[0].chapters
  if (["pu", "ppu", "pbm", "pk", "lit-id", "lit-en", "pm"].includes(courseId)) return list
  const bands: Record<string, [number, number]> = courseId === "mtk" ? { X: [0, 6], XI: [6, 11], XII: [11, list.length] } : courseId === "bindo" ? { X: [0, 6], XI: [6, 11], XII: [11, list.length] } : { X: [0, 5], XI: [5, 10], XII: [10, list.length] }
  const [start, end] = bands[level] ?? bands.X
  return list.slice(start, end)
}

export function chapterFor(courseId: string, chapterIndex: number) {
  return courses.find((course) => course.id === courseId)?.chapters[chapterIndex] ?? courses[0].chapters[0]
}

export function makeQuestions(courseId: string, chapter: string) {
  // Soal nyata dari bank SNBT 2026 menggantikan template untuk bab yang terpetakan.
  const bank = getSnbtQuestions(courseId, chapter)
  if (bank) return bank.map((question, index) => ({ id: index + 1, ...question }))

  const maths = courseId === "mtk"
  const readingSkills = [
    "menemukan gagasan utama", "menafsirkan makna kata dari konteks", "memeriksa informasi tersurat", "menarik simpulan yang didukung teks", "mengenali tujuan penulis", "menentukan rujukan kata ganti", "memilih parafrasa yang setara", "membaca hubungan sebab dan akibat", "menilai bukti pendukung klaim", "mengenali nada penulis", "memahami susunan paragraf", "membedakan fakta dan opini", "membandingkan dua sudut pandang", "meringkas tanpa mengubah makna", "menilai relevansi contoh", "mengenali fungsi sebuah kalimat", "memeriksa konsistensi argumen", "memilih judul yang paling mewakili", "mengenali informasi yang tersirat", "memeriksa simpulan terhadap isi bacaan",
  ]
  return Array.from({ length: 20 }, (_, index): Question => {
    const n = index + 1
    const x = (n % 9) + 2
    const a = (n % 5) + 2
    const b = n % 7
    const topic = chapter.toLocaleLowerCase("id")
    const numberChoices = (value: number) => [`\\(${value - 2}\\)`, `\\(${value - 1}\\)`, `\\(${value}\\)`, `\\(${value + 1}\\)`]
    if (maths) {
      if (/eksponen|logaritma/.test(topic)) {
        const base = (n % 5) + 2
        const power = (n % 6) + 2
        if (n % 2 === 0) return { id: n, prompt: `Tentukan nilai \\( \\log_{${base}}(${base ** power}) \\).`, options: numberChoices(power), answer: 2, explanation: `Karena \\( ${base}^{${power}} = ${base ** power} \\), maka \\( \\log_{${base}}(${base ** power}) = ${power} \\).` }
        const next = (n % 4) + 1
        return { id: n, prompt: `Sederhanakan \\( ${base}^{${power}} \\times ${base}^{${next}} \\).`, options: [`\\(${base}^{${power + next - 1}}\\)`, `\\(${base}^{${power + next}}\\)`, `\\(${base}^{${power + next + 1}}\\)`, `\\(${base}^{${power + next + 2}}\\)`], answer: 1, explanation: `Untuk basis yang sama, pangkat dijumlahkan: \\( ${base}^{${power}}\\times${base}^{${next}}=${base}^{${power + next}} \\).` }
      }
      if (/trigonometri/.test(topic)) {
        const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]
        const [opposite, adjacent, hypotenuse] = triples[n % triples.length]
        const value = adjacent * adjacent
        const denominator = hypotenuse * hypotenuse
        return { id: n, prompt: `Jika \\( \\sin\\theta=\\frac{${opposite}}{${hypotenuse}} \\) dan \\(\\theta\\) lancip, nilai \\( \\cos^2\\theta \\) adalah ...`, options: [`\\(\\frac{${value - 1}}{${denominator}}\\)`, `\\(\\frac{${value}}{${denominator}}\\)`, `\\(\\frac{${value + 1}}{${denominator}}\\)`, `\\(\\frac{${opposite * opposite}}{${denominator}}\\)`], answer: 1, explanation: `Dari segitiga siku-siku, sisi sampingnya \\( ${adjacent} \\). Jadi \\( \\cos^2\\theta=\\frac{${adjacent}^2}{${hypotenuse}^2}=\\frac{${value}}{${denominator}} \\).` }
      }
      if (/statistika/.test(topic)) {
        const start = n % 8
        return { id: n, prompt: `Rata-rata dari data \\( ${start}, ${start + 1}, ${start + 2}, ${start + 3}, ${start + 4} \\) adalah ...`, options: numberChoices(start + 2), answer: 2, explanation: `Jumlah data \\(=${5 * (start + 2)}\\) dan banyak data \\(=5\\), sehingga rata-ratanya \\(\\frac{${5 * (start + 2)}}{5}=${start + 2}\\).` }
      }
      if (/peluang|ketidakpastian/.test(topic)) {
        const favorable = (n % 7) + 2
        const total = 12
        return { id: n, prompt: `Dari \\( ${total} \\) hasil yang peluangnya sama, ada \\( ${favorable} \\) hasil yang memenuhi kejadian \\(A\\). Nilai \\(P(A)\\) adalah ...`, options: [`\\(\\frac{${favorable - 1}}{${total}}\\)`, `\\(\\frac{${favorable}}{${total}}\\)`, `\\(\\frac{${favorable + 1}}{${total}}\\)`, `\\(\\frac{${total}}{${favorable}}\\)`], answer: 1, explanation: `Peluang adalah banyak hasil yang memenuhi dibagi banyak seluruh hasil: \\(P(A)=\\frac{${favorable}}{${total}}\\).` }
      }
      if (/barisan|deret/.test(topic)) {
        const first = (n % 7) + 1, difference = (n % 4) + 1, term = 5
        const value = first + (term - 1) * difference
        return { id: n, prompt: `Barisan aritmetika memiliki suku pertama \\( ${first} \\) dan beda \\( ${difference} \\). Nilai suku ke-\\( ${term} \\) adalah ...`, options: numberChoices(value), answer: 2, explanation: `Gunakan \\(U_n=a+(n-1)b\\). Maka \\(U_${term}=${first}+(${term}-1)(${difference})=${value}\\).` }
      }
      if (/turunan/.test(topic)) {
        const coefficient = (n % 5) + 1, linear = n % 4
        const value = 2 * coefficient + linear
        return { id: n, prompt: `Jika \\( f(x)=${coefficient}x^2+${linear}x \\), nilai \\(f'(1)\\) adalah ...`, options: numberChoices(value), answer: 2, explanation: `Turunannya \\(f'(x)=${2 * coefficient}x+${linear}\\), sehingga \\(f'(1)=${value}\\).` }
      }
      if (/integral/.test(topic)) {
        const coefficient = (n % 5) + 1
        return { id: n, prompt: `Hasil dari \\( \\int ${coefficient}x^2\\,dx \\) adalah ...`, options: [`\\(${coefficient}x^3+C\\)`, `\\(\\frac{${coefficient}}{3}x^3+C\\)`, `\\(\\frac{${coefficient}}{2}x^2+C\\)`, `\\(3${coefficient}x+C\\)`], answer: 1, explanation: `Pangkat dinaikkan satu dan dibagi pangkat baru: \\(\\int ${coefficient}x^2dx=\\frac{${coefficient}}{3}x^3+C\\).` }
      }
      if (/limit/.test(topic)) {
        const at = (n % 7) + 1, constant = n % 6
        const value = at * at + constant
        return { id: n, prompt: `Nilai \\( \\lim_{x\\to ${at}}(x^2+${constant}) \\) adalah ...`, options: numberChoices(value), answer: 2, explanation: `Substitusikan \\(x=${at}\\): \\(${at}^2+${constant}=${value}\\).` }
      }
      if (/matriks/.test(topic)) {
        const value = 3 * x - 2
        return { id: n, prompt: `Determinan matriks \\(\\begin{pmatrix}${x}&1\\\\2&3\\end{pmatrix}\\) adalah ...`, options: numberChoices(value), answer: 2, explanation: `Determinan matriks \\(2\\times2\\) adalah hasil kali diagonal utama dikurangi diagonal lainnya: \\(${x}\\cdot3-1\\cdot2=${value}\\).` }
      }
      if (/vektor/.test(topic)) {
        const value = 2 * x + 3
        return { id: n, prompt: `Diketahui \\(\\vec{u}=(${x},1)\\) dan \\(\\vec{v}=(2,3)\\). Hasil \\(\\vec{u}\\cdot\\vec{v}\\) adalah ...`, options: numberChoices(value), answer: 2, explanation: `Kalikan komponen bersesuaian lalu jumlahkan: \\(${x}\\cdot2+1\\cdot3=${value}\\).` }
      }
      if (/geometri/.test(topic)) {
        const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]
        const [legA, legB, hypotenuse] = triples[n % triples.length]
        return { id: n, prompt: `Segitiga siku-siku memiliki sisi tegak \\( ${legA} \\) dan \\( ${legB} \\). Panjang hipotenusanya adalah ...`, options: numberChoices(hypotenuse), answer: 2, explanation: `Teorema Pythagoras memberi \\(c=\\sqrt{${legA}^2+${legB}^2}=${hypotenuse}\\).` }
      }
      if (/sistem persamaan/.test(topic)) {
        const first = (n % 7) + 3, second = (n % 5) + 1
        return { id: n, prompt: `Jika \\(x+y=${first + second}\\) dan \\(x-y=${first - second}\\), nilai \\(x\\) adalah ...`, options: numberChoices(first), answer: 2, explanation: `Jumlahkan kedua persamaan: \\(2x=${2 * first}\\), sehingga \\(x=${first}\\).` }
      }
      if (/fungsi|persamaan|aljabar|bilangan|kuantitatif|pemodelan/.test(topic)) {
        const value = a * x + b
        return { id: n, prompt: `Diketahui \\(f(x)=${a}x+${b}\\). Nilai \\(f(${x})\\) adalah ...`, options: numberChoices(value), answer: 2, explanation: `Substitusikan \\(x=${x}\\): \\(f(${x})=${a}\\cdot${x}+${b}=${value}\\).` }
      }
      const value = a * x + b
      return { id: n, prompt: `Selesaikan persamaan \\( ${a}x + ${b} = ${value} \\). Nilai \\(x\\) adalah ...`, options: numberChoices(x), answer: 2, explanation: `Kurangi kedua ruas dengan \\(${b}\\), lalu bagi dengan \\(${a}\\), sehingga \\(x=${x}\\).` }
    }
    if (courseId === "bindo") {
      const bank: [string, string[], number, string][] = /laporan hasil observasi/.test(topic)
        ? [
          ["Kalimat yang paling sesuai untuk laporan hasil observasi adalah ...", ["Hutan mangrove memiliki akar tunjang yang tampak di atas permukaan lumpur.", "Hutan mangrove adalah tempat paling menakjubkan.", "Semua orang pasti menyukai hutan mangrove.", "Hutan mangrove seharusnya menjadi tempat wisata terbaik."], 0, "Kalimat pertama menyatakan ciri yang dapat diamati; pilihan lain berupa penilaian atau generalisasi."],
          ["Fungsi bagian pernyataan umum dalam laporan observasi ialah ...", ["Memperkenalkan objek dan klasifikasinya", "Menyampaikan konflik antartokoh", "Mengajak pembaca membeli produk", "Menceritakan urutan pengalaman pribadi"], 0, "Pernyataan umum mengenalkan objek yang akan diuraikan lebih rinci."],
          ["Data yang paling kuat untuk mendukung klaim ‘jumlah pengunjung meningkat’ adalah ...", ["Catatan jumlah pengunjung pada dua periode yang sebanding", "Komentar seorang pengunjung", "Foto gedung dari luar", "Perkiraan tanpa tanggal"], 0, "Klaim perubahan jumlah perlu data terukur pada periode yang dapat dibandingkan."],
        ]
        : /negosiasi/.test(topic)
          ? [
            ["Dua pihak berbeda pendapat tentang jadwal. Langkah awal yang membantu negosiasi ialah ...", ["Menjelaskan kebutuhan masing-masing pihak", "Mengulang tuntutan dengan suara lebih keras", "Mengancam membatalkan semua kerja sama", "Mengabaikan batas waktu pihak lain"], 0, "Negosiasi berangkat dari pemahaman kepentingan, bukan sekadar mengulang posisi."],
            ["Tanggapan yang paling membuka ruang kesepakatan adalah ...", ["Jika pengiriman dilakukan Jumat, kami dapat menerima harga tersebut.", "Permintaan Anda tidak masuk akal.", "Pokoknya harus sesuai keinginan saya.", "Saya tidak akan mendengar penjelasan."], 0, "Tawaran bersyarat menghubungkan kebutuhan dengan pilihan konkret dan tetap menghormati pihak lain."],
            ["Bagian penutup teks negosiasi yang baik biasanya ...", ["Merangkum kesepakatan kedua pihak", "Memperkenalkan tokoh baru tanpa alasan", "Mengubah topik menjadi konflik lain", "Menghapus hasil pembicaraan"], 0, "Kesepakatan perlu dinyatakan jelas agar dipahami dan dapat dilaksanakan."],
          ]
          : /anekdot/.test(topic)
            ? [
              ["Ucapan ‘pelayanan kami selalu cepat’ yang disusul antrean tiga jam terutama membangun ...", ["Ironi melalui pertentangan ucapan dan kenyataan", "Data statistik yang lengkap", "Urutan prosedur yang objektif", "Deskripsi fisik tokoh"], 0, "Kritik muncul dari jarak antara janji pelayanan dan pengalaman yang terjadi."],
              ["Agar kritik dalam anekdot terasa jelas, pembaca perlu menghubungkan ...", ["Peristiwa lucu dengan masalah sosial yang disindir", "Jumlah paragraf dengan ukuran huruf", "Nama tokoh dengan panjang judul", "Rima dengan jumlah dialog"], 0, "Humor menjadi sarana menyampaikan kritik terhadap situasi atau kebiasaan tertentu."],
              ["Bagian krisis dalam anekdot biasanya memuat ...", ["Peristiwa janggal yang memunculkan kelucuan atau kritik", "Daftar pustaka", "Klasifikasi objek alam", "Petunjuk penggunaan alat"], 0, "Krisis menghadirkan kejadian yang menjadi titik kejutan dalam anekdot."],
            ]
            : [
              ["Simpulan yang bertanggung jawab terhadap bacaan adalah simpulan yang ...", ["Dapat ditelusuri ke informasi dalam teks", "Paling sesuai dengan pendapat pribadi", "Menambahkan fakta yang tidak disebutkan", "Mengulang judul tanpa membaca isi"], 0, "Simpulan harus bersandar pada bukti, bukan menambahkan informasi dari luar teks."],
              ["Sebelum menyatakan sebuah pendapat sebagai fakta, penulis sebaiknya ...", ["Memeriksa sumber dan bukti pendukungnya", "Menghapus semua angka", "Memilih sumber yang hanya setuju dengannya", "Mengganti data dengan kata sifat"], 0, "Keterlacakan sumber dan relevansi bukti membantu membedakan fakta dari opini."],
              ["Kalimat yang efektif menghindari ...", ["Pengulangan unsur yang tidak menambah makna", "Subjek yang jelas", "Kata kerja yang tepat", "Hubungan gagasan yang runtut"], 0, "Kehematan mengurangi kata mubazir tanpa menghilangkan informasi penting."],
            ]
      const [prompt, options, answer, explanation] = bank[(n - 1) % bank.length]
      return { id: n, prompt: `${prompt} (Bab: ${chapter})`, options, answer, explanation }
    }
    if (courseId === "bing") {
      const bank: [string, string[], number, string][] = /descriptive/.test(topic)
        ? [
          ["Which sentence gives the clearest observable detail?", ["The old library has green shutters and a narrow wooden staircase.", "The library is the best place ever.", "Everyone must love this library.", "The library should be more popular."], 0, "The first sentence names features a reader can picture; the others are opinions or recommendations."],
          ["The opening identification in a descriptive text mainly ...", ["Names the particular person, place, or thing", "Resolves a conflict", "Lists steps in a recipe", "Presents two opposing arguments"], 0, "Identification introduces the specific subject before its details are developed."],
          ["Which detail is an opinion rather than an observation?", ["The courtyard is beautiful.", "The courtyard has four stone benches.", "A rain tree shades the western path.", "The pond is 3 metres wide."], 0, "‘Beautiful’ expresses a personal judgment; the other details can be checked."],
        ]
        : /recount/.test(topic)
          ? [
            ["In a recount, the events are usually organized by ...", ["The order in which they happened", "The number of adjectives", "The length of each sentence", "The writer's favourite character"], 0, "Chronological order helps readers follow the past events being retold."],
            ["Which verb phrase most clearly signals a past event?", ["We visited the museum on Monday.", "We visit the museum every week.", "We are visiting the museum now.", "We will visit the museum tomorrow."], 0, "‘Visited’ marks a completed event in the past."],
            ["A reorientation in a recount often provides ...", ["A closing comment or reflection", "The title of a new procedure", "A list of unrelated facts", "The antagonist's first appearance"], 0, "A recount may close with the writer's response to the experience."],
          ]
          : /narrative/.test(topic)
            ? [
              ["The main role of a resolution in a narrative is to ...", ["Show how the central conflict ends", "Introduce every character", "List the setting's measurements", "State the writer's application"], 0, "The resolution presents the outcome of the central problem."],
              ["A character's actions are useful evidence for identifying ...", ["Character traits", "The text's publication price", "The number of paragraphs", "The author's address"], 0, "Readers infer traits from choices and behaviour in the story."],
              ["A theme is best supported by ...", ["A pattern of choices and outcomes across the story", "One isolated adjective", "The cover colour alone", "A guess unrelated to events"], 0, "Theme interpretation should be grounded in the story's recurring events and consequences."],
            ]
            : [
              ["A strong answer to a reading question should be supported by ...", ["A relevant detail from the passage", "A guess based only on the title", "A fact from an unrelated topic", "The longest answer choice"], 0, "Text-based answers connect an interpretation to relevant evidence."],
              ["To infer the meaning of an unfamiliar word, first examine ...", ["The surrounding sentence and paragraph", "The page number", "The writer's font choice", "The final punctuation mark only"], 0, "Context can constrain a word's likely meaning, which should then be checked against the passage."],
              ["A pronoun reference question asks the reader to identify ...", ["The noun or idea that the pronoun points back to", "The text's publication date", "The number of verbs", "The paragraph's line length"], 0, "Reference questions test links between a pronoun and its antecedent."],
            ]
      const [prompt, options, answer, explanation] = bank[(n - 1) % bank.length]
      return { id: n, prompt: `${prompt} (Topic: ${chapter})`, options, answer, explanation }
    }
    if (courseId === "pu") {
      if (/deduktif/.test(topic)) {
        const names = ["Rani", "Bima", "Sinta", "Dara", "Ari", "Nina", "Tono", "Laras", "Dito", "Maya"]
        const name = names[(n - 1) % names.length]
        return { id: n, prompt: `Semua peserta yang mengumpulkan formulir menerima nomor antrean. ${name} mengumpulkan formulir. Simpulan yang pasti benar adalah ...`, options: [`${name} menerima nomor antrean`, `${name} menerima nomor antrean pertama`, `Semua pemilik nomor antrean mengumpulkan formulir`, `${name} tidak perlu menunggu`], answer: 0, explanation: "Simpulan mengikuti dua premis yang dinyatakan. Premis tidak menyebut urutan nomor atau waktu tunggu." }
      }
      if (/kuantitatif/.test(topic)) {
        const boxes = 3 + (n % 5)
        const perBox = 8
        return { id: n, prompt: `Panitia membagikan ${boxes} kotak pensil. Setiap kotak berisi ${perBox} pensil. Setelah 5 pensil dipakai, pensil yang tersisa adalah ...`, options: [`${boxes * perBox - 5}`, `${boxes * perBox}`, `${boxes * perBox + 5}`, `${boxes * perBox - 3}`], answer: 0, explanation: `Jumlah awal ${boxes}×${perBox}=${boxes * perBox}. Setelah 5 dipakai, tersisa ${boxes * perBox}−5=${boxes * perBox - 5}.` }
      }
      const value = n + 2
      return { id: n, prompt: `Perhatikan pola bilangan 3, 7, 11, 15, … . Nilai suku ke-${value} adalah ...`, options: [`${4 * value - 5}`, `${4 * value - 3}`, `${4 * value - 1}`, `${4 * value + 1}`], answer: 2, explanation: `Pola bertambah 4. Suku ke-n = 3+4(n−1), sehingga suku ke-${value} adalah ${4 * value - 1}.` }
    }
    if (courseId === "pk") {
      if (/rasio|proporsi/.test(topic)) {
        const cups = 3 + (n % 5)
        return { id: n, prompt: `Resep untuk 4 porsi membutuhkan 2 cangkir beras. Untuk ${cups * 2} porsi, beras yang dibutuhkan adalah ... cangkir.`, options: [`${cups - 1}`, `${cups}`, `${cups + 1}`, `${cups * 2}`], answer: 1, explanation: `Jumlah porsi menjadi ${cups * 2}/4=${cups} kali. Beras yang diperlukan 2×${cups}=${cups} cangkir.` }
      }
      if (/aljabar/.test(topic)) {
        const xValue = n + 2
        return { id: n, prompt: `Nilai x yang memenuhi 3x + 4 = ${3 * xValue + 4} adalah ...`, options: [`${xValue - 1}`, `${xValue}`, `${xValue + 1}`, `${3 * xValue}`], answer: 1, explanation: `Kurangi kedua ruas dengan 4: 3x=${3 * xValue}. Bagi 3, maka x=${xValue}.` }
      }
      if (/geometri/.test(topic)) {
        const side = n + 3
        return { id: n, prompt: `Sebuah persegi memiliki sisi ${side} cm. Luasnya adalah ... cm².`, options: [`${side * 2}`, `${side * side - 1}`, `${side * side}`, `${side * side + side}`], answer: 2, explanation: `Luas persegi = sisi×sisi = ${side}×${side}=${side * side} cm².` }
      }
      if (/statistika|peluang/.test(topic)) {
        const values = [n, n + 2, n + 4]
        return { id: n, prompt: `Rata-rata dari data ${values.join(", ")} adalah ...`, options: [`${n + 1}`, `${n + 2}`, `${n + 3}`, `${n + 4}`], answer: 1, explanation: `Jumlah data ${values.reduce((sum, v) => sum + v, 0)} dibagi 3 sama dengan ${n + 2}.` }
      }
      const price = 12 + n
      const discount = 25
      const finalPrice = price * 1000 * (100 - discount) / 100
      return { id: n, prompt: `Sebuah buku berharga Rp${price}.000 mendapat diskon ${discount}%. Harga setelah diskon adalah ...`, options: [`Rp${(price * 1000).toLocaleString("id-ID")}`, `Rp${(finalPrice - 1000).toLocaleString("id-ID")}`, `Rp${finalPrice.toLocaleString("id-ID")}`, `Rp${(finalPrice + 1000).toLocaleString("id-ID")}`], answer: 2, explanation: `Diskon = ${discount}% × Rp${(price * 1000).toLocaleString("id-ID")} = Rp${(price * 250).toLocaleString("id-ID")}. Harga akhir = Rp${finalPrice.toLocaleString("id-ID")}.` }
    }
    if (courseId === "pm") {
      if (/geometri/.test(topic)) {
        const width = n + 3, length = width + 4
        return { id: n, prompt: `Taman berbentuk persegi panjang berukuran ${length} m × ${width} m. Luas taman itu adalah ... m².`, options: [`${length + width}`, `${length * width - width}`, `${length * width}`, `${2 * (length + width)}`], answer: 2, explanation: `Luas persegi panjang = panjang×lebar = ${length}×${width}=${length * width} m².` }
      }
      if (/data|ketidakpastian/.test(topic)) {
        const hits = 2 + (n % 5), total = 10
        return { id: n, prompt: `Dari ${total} hari pengamatan, bus tiba tepat waktu pada ${hits} hari. Proporsi hari tepat waktu adalah ...`, options: [`${hits}/${total}`, `${total}/${hits}`, `${hits + 1}/${total}`, `${hits}/${total - hits}`], answer: 0, explanation: `Proporsi = banyak hari tepat waktu/banyak hari pengamatan = ${hits}/${total}.` }
      }
      const bus = 4 + (n % 4)
      const speed = 2 + (n % 4)
      const distance = speed * bus
      return { id: n, prompt: `Sebuah bus menempuh ${distance} km dalam ${bus} menit dengan laju tetap. Jarak dalam 10 menit adalah ... km.`, options: [`${10 * speed - 2}`, `${10 * speed}`, `${10 * speed + 2}`, `${10 * (speed - 1)}`], answer: 1, explanation: `Laju = ${distance}/${bus}=${speed} km per menit. Dalam 10 menit, jarak = ${speed}×10=${speed * 10} km.` }
    }
    if (["ppu", "pbm", "lit-id"].includes(courseId)) {
      const daily = 18 + (n % 5)
      const passage = `Perpustakaan sekolah mencatat rata-rata ${daily} peminjaman buku per hari pada minggu pertama. Setelah rak bacaan dipindahkan dekat ruang tunggu, rata-rata pada minggu berikutnya menjadi ${daily + 6}. Catatan ini berasal dari dua minggu pengamatan di satu sekolah.`
      const bank: [string, string[], number, string][] = [
        [`Berdasarkan teks, perubahan yang tercatat adalah ...`, [`Peminjaman bertambah 6 buku per hari`, `Semua siswa mulai membaca`, `Perpustakaan bertambah dua ruang`, `Setiap sekolah mengalami hal yang sama`], 0, `Data menunjukkan rata-rata naik dari ${daily} menjadi ${daily + 6}, selisih 6 peminjaman per hari.`],
        [`Simpulan yang paling hati-hati ialah ...`, [`Peminjaman naik pada pengamatan minggu kedua di sekolah itu`, `Pemindahan rak pasti menjadi satu-satunya penyebab kenaikan`, `Kebiasaan membaca semua siswa meningkat`, `Data itu mewakili seluruh sekolah di Indonesia`], 0, "Teks hanya membandingkan dua minggu di satu sekolah, sehingga tidak membuktikan sebab tunggal atau mewakili semua sekolah."],
        [`Informasi yang tidak dapat dipastikan dari teks adalah ...`, [`Apakah pemindahan rak sendiri menyebabkan kenaikan`, `Jumlah rata-rata minggu pertama`, `Lokasi baru rak bacaan`, `Selisih rata-rata peminjaman`], 0, "Pengamatan sebelum-sesudah tanpa pembanding belum cukup untuk memastikan sebab-akibat."],
      ]
      const [prompt, options, answer, explanation] = bank[(n - 1) % bank.length]
      return { id: n, prompt: `${passage} ${prompt}`, options, answer, explanation }
    }
    if (courseId === "lit-en") {
      const newVisitors = 40 + n
      const passage = `A school garden received ${newVisitors} visitors in April and ${newVisitors + 12} in May. The student team also recorded that May had two extra open days. The note does not compare visitor numbers per open day.`
      const options = ["The total visitor count increased, but the note does not establish the rate per open day.", "The garden was more popular on every single day.", "The extra open days caused every additional visit.", "All school gardens receive more visitors in May."]
      return { id: n, prompt: `${passage} Which conclusion is best supported?`, options, answer: 0, explanation: "The total is higher, but comparing daily rates would require accounting for the two additional open days." }
    }
    return { id: n, prompt: `Topik ${chapter}: ${readingSkills[index]}. Pilih simpulan yang didukung oleh informasi dan bukti yang diberikan.`, options: ["Menguji klaim dengan bukti yang relevan dan konteks soal", "Menganggap hubungan waktu selalu membuktikan sebab-akibat", "Memilih pendapat yang paling sering diulang", "Menyimpulkan hal yang tidak diukur oleh data"], answer: 0, explanation: "Soal penalaran menuntut penggunaan bukti yang tersedia dan membatasi simpulan sesuai cakupan informasi." }
  })
}
