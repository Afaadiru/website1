// Dihasilkan dari bank soal UTBK-SNBT 2026 (snbt-sections.json).
// Hanya soal yang dapat berdiri sendiri (tanpa bacaan/gambar bersama) yang dimasukkan.

export type SnbtQuestion = {
  prompt: string
  options: string[]
  answer: number
  explanation: string
  source: string
}

export const SNBT_BANK: Record<string, Record<string, SnbtQuestion[]>> = {
  "pu": {
    "penalaran kuantitatif": [
      {
        "prompt": "Seorang pedagang kain menjual dua lembar kain batik dengan motif dan kualitas yang sama dengan harga Rp96.000,00. Setelah dihitung, ternyata pedagang tersebut mengalami kerugian sebesar 25%. Berapakah harga pembelian selembar kain batik?",
        "options": [
          "Rp65.000,00",
          "Rp75.000,00",
          "Rp64.000,00",
          "Rp70.000,00",
          "Rp74.000,00"
        ],
        "answer": 2,
        "explanation": "Harga beli dua lembar Rp96.000, rugi 25%, harga beli satu lembar Rp64.000.",
        "source": "SNBT 2026, Penalaran Umum, nomor 8"
      },
      {
        "prompt": "Amir berangkat ke sekolah jalan kaki sejauh 1,5 km dengan kecepatan rata-rata 50 meter per menit. Jika pintu gerbang sekolah ditutup tepat jam 07.30, jam berapa maksimal Amir harus berangkat dari rumah agar tidak tertutup pintu pagar sekolah?",
        "options": [
          "06.00",
          "06.30",
          "06.45",
          "06.59",
          "07.00"
        ],
        "answer": 4,
        "explanation": "1,5 km / 50 m per menit = 30 menit. Berangkat paling lambat 07.00.",
        "source": "SNBT 2026, Penalaran Umum, nomor 9"
      },
      {
        "prompt": "Seorang tukang bangunan akan membuat dinding menggunakan 600 batu bata yang berukuran panjang 2 dm, lebar 6 cm dan tebal 5 cm dengan upah Rp5.000,00,- per meter persegi. Berapa upah yang akan diterima oleh tukang bangunan tersebut?",
        "options": [
          "Rp30.000,00",
          "Rp36.000,00",
          "Rp90.000,00",
          "Rp108.000,00",
          "Rp18.000,00"
        ],
        "answer": 1,
        "explanation": "Luas 600 × 20 cm × 6 cm = 72.000 cm² = 7,2 m². Upah 7,2 × Rp5.000 = Rp36.000.",
        "source": "SNBT 2026, Penalaran Umum, nomor 10"
      },
      {
        "prompt": "Saat berenang setiap 4 hari sekali, Bayu berenang setiap 6 hari sekali, dan Dito berenang setiap 9 hari sekali. Apabila pada tanggal 10 Juli 2022 mereka berenang bersama, pada tanggal berapa mereka akan berenang bersama lagi?",
        "options": [
          "15 September 2022",
          "15 Agustus 2022",
          "17 September 2022",
          "17 Agustus 2022",
          "Tidak ada jawaban yang benar"
        ],
        "answer": 1,
        "explanation": "KPK(4, 6, 9) = 36. 10 Juli 2022 + 36 hari = 15 Agustus 2022.",
        "source": "SNBT 2026, Penalaran Umum, nomor 11"
      },
      {
        "prompt": "Kota A berada 10 km di sebelah utara kota F, sedang kota E berada di sebelah timur kota F sejauh 10 km. 20 km di sebelah selatan kota E terdapat kota D. Kota B terdapat 10 km di sebelah selatan kota C yang berjarak 10 km di sebelah timur kota D. Amin berangkat dari kota A dengan mengendarai sepeda motor pada pukul 08.15 melalui kota-kota F, E, D, C dan tiba di kota B pada pukul 10.03, maka berapa kilometerkah jarak yang sudah dia tempuh?",
        "options": [
          "50 km",
          "60 km",
          "70 km",
          "80 km",
          "90 km"
        ],
        "answer": 1,
        "explanation": "Jalur A-F-E-D-C-B = 10+10+20+10+10 = 60 km.",
        "source": "SNBT 2026, Penalaran Umum, nomor 12"
      },
      {
        "prompt": "Paman memperoleh gaji sebulan sebesar Rp950.000,00. Berapakah gaji yang diterima Paman setiap bulannya, apabila besarnya penghasilan tidak kena pajak adalah Rp360.000,00, dan besarnya pajak penghasilan adalah (PPh) 10%?",
        "options": [
          "Rp890.000,00",
          "Rp891.000,00",
          "Rp892.000,00",
          "Rp893.000,00",
          "Rp894.000,00"
        ],
        "answer": 1,
        "explanation": "PKP = 950.000 − 360.000 = 590.000. PPh 10% = 59.000. Gaji bersih 891.000.",
        "source": "SNBT 2026, Penalaran Umum, nomor 13"
      },
      {
        "prompt": "Jika = N 4 2000 × 5 4003 , maka banyak digit dari bilangan N adalah ....",
        "options": [
          "2000",
          "4000",
          "2003",
          "4003",
          "6003"
        ],
        "answer": 3,
        "explanation": "N = 2^4000 × 5^4003 = 10^4000 × 125, jumlah digit 4003.",
        "source": "SNBT 2026, Penalaran Umum, nomor 14"
      },
      {
        "prompt": "Di antara pilihan berikut manakah yang merupakan bilangan dengan nilai terkecil? 87",
        "options": [
          "88 86",
          "87 85",
          "86 84",
          "85 83",
          "84 2020 2019"
        ],
        "answer": 4,
        "explanation": "Tulis tiap opsi sebagai 1 − 1/n. Nilai terkecil adalah yang n-nya terkecil, yaitu 83/84.",
        "source": "SNBT 2026, Penalaran Umum, nomor 17"
      },
      {
        "prompt": "Jika x = ( − 2019 ) dan y = ( − 2020 ) maka ....",
        "options": [
          "x > y",
          "x < y",
          "x = y",
          "x = –y",
          "Hubungan antara x dan y tidak dapat ditentukan."
        ],
        "answer": 0,
        "explanation": "x bernilai positif, y bernilai negatif, sehingga x > y.",
        "source": "SNBT 2026, Penalaran Umum, nomor 18"
      },
      {
        "prompt": "Jika x = 66,67% dari 63 , y = 87,50% dari 64, 1 dan = z ( x + y ) , maka nilai dari x + y + z = 2 ....",
        "options": [
          "196",
          "112,28",
          "107,89",
          "105",
          "14"
        ],
        "answer": 3,
        "explanation": "x = 42, y = 56, z = √49 = 7. Jumlah 105.",
        "source": "SNBT 2026, Penalaran Umum, nomor 19"
      },
      {
        "prompt": "Ayah Amir hendak bepergian ke Solo dengan menggunakan mobil, sedangkan Amir akan menggunakan sepeda motor. Jarak rumah Amir dengan kota Solo sejauh 120 km. Ayah Amir berencana berangkat jam 07.00 dengan kecepatan rata-rata 60 km/jam. Jika kecepatan Amir rata-rata 90 km/jam. Maksimal jam berapakah Amir harus berangkat agar bersamaan dengan Ayahnya tiba di Solo?",
        "options": [
          "07.30",
          "07.35",
          "07.40",
          "07.45",
          "07.50"
        ],
        "answer": 2,
        "explanation": "Ayah tiba pukul 09.00. Amir harus berangkat pukul 07.40 agar tiba bersamaan.",
        "source": "SNBT 2026, Penalaran Umum, nomor 24"
      },
      {
        "prompt": "Ida ke supermarket setiap 4 hari sekali, Dyah setiap 5 hari sekali, dan Firza setiap 8 hari sekali. Jika pada tanggal 1 Agustus 2022 mereka bersama- sama pergi ke supermarket, maka pada tanggal berapa mereka akan pergi bersama-sama lagi ke supermarket?",
        "options": [
          "13 September 2022",
          "12 September 2022",
          "11 September 2022",
          "10 September 2022",
          "Tidak ada jawaban yang benar"
        ],
        "answer": 3,
        "explanation": "KPK(4, 5, 8) = 40 hari. 1 Agustus 2022 + 40 hari = 10 September 2022.",
        "source": "SNBT 2026, Penalaran Umum, nomor 25"
      }
    ],
    "penalaran induktif": [
      {
        "prompt": "86, 86, 43, x, y, 44, 22, 19, 23 Berapakah nilai x dan y yang tepat untuk melengkapi pola di atas?",
        "options": [
          "86 dan 43",
          "43 dan 40",
          "80 dan 40",
          "42 dan 46",
          "40 dan 44"
        ],
        "answer": 4,
        "explanation": "Pola berulang ×1, :2, −3, +4. x = 40, y = 44.",
        "source": "SNBT 2026, Penalaran Umum, nomor 15"
      },
      {
        "prompt": "10, 543, 3125, 20, 432, 256, 30, 321, ... Nilai yang tepat untuk melanjutkan pola di atas adalah ....",
        "options": [
          "27",
          "40",
          "64",
          "243",
          "441"
        ],
        "answer": 0,
        "explanation": "Pola selang-seling: deret berpangkat 5^5, 4^4, 3^3 = 27 sebagai bilangan berikutnya.",
        "source": "SNBT 2026, Penalaran Umum, nomor 26"
      },
      {
        "prompt": "1, 2, 4, 5, 25, 26, x, y Nilai yang tepat untuk menggantikan x dan y di atas adalah ....",
        "options": [
          "27 dan 54",
          "51 dan 52",
          "60 dan 82",
          "254 dan 275",
          "226 dan 227"
        ],
        "answer": 4,
        "explanation": "Pola +2, +20, +200 dan +1 bergantian: x = 226, y = 227.",
        "source": "SNBT 2026, Penalaran Umum, nomor 27"
      }
    ],
    "penalaran deduktif": [
      {
        "prompt": "Ani mempunyai saudara perempuan yang banyaknya dua kali saudara laki-lakinya. Jika Ardi adalah saudara laki-lakinya dan ia mengatakan bahwa ia hanya memiliki 1 saudara laki-laki, maka keluarga Ani terdiri dari berapa bersaudara ?",
        "options": [
          "8",
          "7",
          "6",
          "5",
          "4"
        ],
        "answer": 1,
        "explanation": "Dengan a = 2b dan b = 2 maka a = 4. Ani memiliki 6 saudara, keluarga terdiri dari 7 bersaudara.",
        "source": "SNBT 2026, Penalaran Umum, nomor 20"
      },
      {
        "prompt": "Susan adiknya Jim, Peter kakaknya Susan dan lebih muda dari Jim. Siapa yang paling muda?",
        "options": [
          "Jim",
          "Susan",
          "Peter",
          "Tidak dapat disimpulkan",
          "Semua jawaban benar."
        ],
        "answer": 1,
        "explanation": "Urutan tertua ke termuda: Jim, Peter, Susan. Yang termuda Susan.",
        "source": "SNBT 2026, Penalaran Umum, nomor 21"
      },
      {
        "prompt": "Yang terbaik tumbuh pada iklim dingin adalah wortel, kentang, dan kubis. Pada iklim sedang banyak sekali padang rumput dan di sana tumbuh ketela serta jagung. Pada iklim subtropis terdapat gandum, buah zaitun, dan kebun anggur. Pada iklim tropis tumbuh kelapa sawit dan padi. Bangsa X terutama hidup dari roti dan minyak sebagai pengganti mentega. Mereka minum anggur dan makan buah anggur. Pada iklim manakah mareka hidup?",
        "options": [
          "Pada iklim dingin.",
          "Pada iklim subtropis.",
          "Pada iklim tropis.",
          "Jawaban A, B, dan C ketiga-tiganya salah.",
          "Jawaban A, B, dan C ketiga-tiganya benar."
        ],
        "answer": 1,
        "explanation": "Bangsa X hidup dari roti, minyak, anggur, dan buah anggur, sesuai iklim subtropis.",
        "source": "SNBT 2026, Penalaran Umum, nomor 22"
      },
      {
        "prompt": "Orang-orang eskimo termasuk sebagian kecil dari orang-orang yang makan daging. Sekarang orang telah menemukan bahwa semua orang eskimo mempunyai gigi yang baik. Jadi dapat disimpulkan ...",
        "options": [
          "Orang tidak memakan daging giginya buruk.",
          "Orang yang giginya baik pasti hanya memakan daging.",
          "Orang hanya memakan daging belum tentu giginya baik.",
          "Jawaban A, B, dan C ketiga-tiganya salah.",
          "Jawaban A, B, dan C ketiga-tiganya benar."
        ],
        "answer": 2,
        "explanation": "Orang yang hanya makan daging belum tentu giginya baik.",
        "source": "SNBT 2026, Penalaran Umum, nomor 23"
      }
    ]
  },
  "pk": {
    "bilangan dan operasi": [
      {
        "prompt": "Diketahui himpunan S = ( 1,2,3,...,10 ) A = ( 1,2,3,4 ) B = ( 3,4,5,6 ) Jika A c menyatakan komplemen A, maka A c ∩ B c adalah ....",
        "options": [
          "{ 7,8,9,10 }",
          "{ 3,4 }",
          "{ 1,2,5,6 }",
          "{ 7,8,9 }",
          "{ 5,6,7,9,10,y }"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 33"
      }
    ],
    "rasio dan proporsi": [
      {
        "prompt": "Bintang menabung di bank Rp5.000.000,00 setelah 8 bulan uangnya menjadi Rp5.050.000,00. Berapa % bunga per tahun?",
        "options": [
          "1,5%",
          "3%",
          "3,5%",
          "10%",
          "15%"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 34"
      },
      {
        "prompt": "Perbandingan umur paman dan ayah lima tahun yang lalu adalah 5:8. Jika selisih umur mereka tahun ini adalah 15 tahun, maka perbandingan umur ayah dan paman 5 tahun yang akan datang adalah ....",
        "options": [
          "9 : 4",
          "10 : 7",
          "11 : 8",
          "5 : 3",
          "7 : 5"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 41"
      }
    ],
    "aljabar": [
      {
        "prompt": "Jika = 4ax + 3 10 dan = 2bx + 3 6 , maka nilai a adalah .... b",
        "options": [
          "8",
          "7",
          "5 7",
          "6 1",
          "8"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 35"
      },
      {
        "prompt": "Misalkan x dan y menyatakan bilangan real + = yang memenuhi persamaan y 4x 10 , maka nilai y? Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut (1) x 2 − 16 = 48 (2) 12x = 60 − 3y",
        "options": [
          "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 38"
      },
      {
        "prompt": "Sebuah garis melalui (–1,3) dan bergradien 2, titik yang terletak pada garis tersebut .... (1) (1,7) (2) (2,4) (3) (–3,–1) (4) (4,10)",
        "options": [
          "(1), (2), dan (3) benar",
          "(1) dan (3) benar",
          "(2) dan (4) benar",
          "hanya (4) yang benar",
          "semua pilihan benar"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 40"
      },
      {
        "prompt": "Perhatikan himpunan pasangan berikut! (1) (1,a), (2,a), (3,a), (4,a) (2) (a,1), (b,1), (c,1), (d,1) (3) (1,a), (2,a), (3,d), (4,d) (4) (1,a), (1,b), (2,a), (2,c) Yang merupakan fungsi adalah ....",
        "options": [
          "(1), (2), dan (3) benar",
          "(1) dan (3) benar",
          "(2) dan (4) benar",
          "hanya (4) yang benar",
          "semua pilihan benar"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 42"
      },
      {
        "prompt": "Hasil dari pengurangan berikut ini adalah .... 5x − 6y x + 3y − 3 4 15x + 23y",
        "options": [
          "15 15x − 23y",
          "15",
          "15x + 24y 23x − 15y",
          "12 23x + 15y",
          "12"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan Kuantitatif, nomor 43"
      }
    ]
  },
  "pbm": {},
  "ppu": {},
  "lit-id": {},
  "lit-en": {},
  "pm": {
    "penalaran aljabar": [
      {
        "prompt": "Keliling suatu persegi panjang adalah a cm, jika panjang dan lebarnya berurutan, maka nilai x adalah .... a + 10",
        "options": [
          "14 a + 14",
          "10 a − 5",
          "10 a − 10",
          "10 2a + 15",
          "10"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 51"
      },
      {
        "prompt": "Jika A B = A untuk semua bilangan bulat positif, maka nilai (2 2) 3 adalah ....",
        "options": [
          "6 16",
          "16 6",
          "3 4",
          "4 3",
          "16 6"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 60"
      },
      {
        "prompt": "Diketahui a dan b adalah bilangan asli berurutan manakah yang mungkin dari a+b …. (1) 719 (2) 315 (3) 611 (4) 212",
        "options": [
          "(1), (2), dan (3) benar",
          "(1) dan (3) benar",
          "(2) dan (4) benar",
          "hanya (4) yang benar",
          "semua pilihan benar"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 65"
      }
    ],
    "data dan ketidakpastian": [
      {
        "prompt": "Rata-rata lima buah data = 60, selisih jangkauan = 35, ada satu bilangan terkecil dan sisanya sama besar. Manakah hubungan yang benar antara kuantitas P dan Q berikut berdasarkan informasi yang diberikan? P Q Data terbesar 65",
        "options": [
          "P > Q",
          "Q > P",
          "Q = P",
          "Q + P = 75.000",
          "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari empat pilihan di atas. Matematika"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 52"
      },
      {
        "prompt": "Diketahui 4 bilangan berurutan mempunyai rata-rata 30. Jika selisih y dan x adalah 21, maka nilai x dan y ....",
        "options": [
          "25 dan 46",
          "20 dan 30",
          "21 dan 32",
          "23 dan 40",
          "21 dan 50"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 53"
      },
      {
        "prompt": "Diberikan 6 buah data 4, 5, 7, 6, x, y, rata- rata dan modus = 6. Manakah hubungan antara kuantitas P dan Q berikut berdasarkan informasi yang diberikan? P Q Median 5",
        "options": [
          "P < Q",
          "P > Q",
          "P = Q",
          "P = 2Q",
          "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari empat pilihan di atas."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 58"
      },
      {
        "prompt": "38% siswa dari sebuah sekolah adalah laki- laki. Jika 24% dari seluruh siswa memakai kacamata dan 30% yang memakai kacamata adalah siswa laki-laki, maka persentase banyak siswa perempuan yang tidak memakai kacamata dari seluruh siswa di sekolah tersebut adalah ....",
        "options": [
          "62%",
          "56,6%",
          "45,2%",
          "16,8%",
          "7,2% 2"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 69"
      }
    ],
    "pemodelan matematika": [
      {
        "prompt": "Untuk membuat moccacino dibutuhkan 3 sendok mocca dan 2 sendok susu jika digunakan 10 sendok susu dan a mocca. P Q 5a 10 Manakah hubungan yang benar antara kuantitas P dan Q berikut berdasarkan informasi yang diberikan?",
        "options": [
          "P > Q",
          "Q > P",
          "Q = P",
          "Q + P = 75.000",
          "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari empat pilihan di atas."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 54"
      },
      {
        "prompt": "Harga 1 bolpoin = harga buku. Harga 2 3 bolpoin dan 2 buku = harga 8 penghapus. Jika harga bolpoin adalah r rupiah, maka harga 1 penghapus adalah ....",
        "options": [
          "r",
          "2r",
          "r –1000",
          "3r",
          "r + 500"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 57"
      },
      {
        "prompt": "Tujuh tahun yang lalu, umur ayah sama dengan enam kali umurBudi. Jika tahun depan umur ayah dua lebihnya dari tiga kali umur Budi, berapa tahun umur Budi lima tahun yang akan datang?",
        "options": [
          "13",
          "15",
          "17",
          "18",
          "19"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 61"
      },
      {
        "prompt": "Sekarang Marthen 5 tahun lebih muda dari Nadia, berapa umur Nadia jika 10 tahun kemudian Marthen berumur 20 tahun. Manakah hubungan yang benar antara jumlah P dan Q berikut berdasarkan informasi yang diberikan? P Q Umur Nadia 20",
        "options": [
          "P < Q",
          "P > Q",
          "P = Q",
          "P = 3Q",
          "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari empat pilihan."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 62"
      },
      {
        "prompt": "Diketahui bola jatuh bebas dari ketinggian 5 meter jika diketahui panjang lintasannya sampai dengan bola berhenti adalah 10 meter maka tinggi pantulan setelah jatuh adalah .... 3",
        "options": [
          "2 2",
          "5 2",
          "3 3",
          "1 1",
          "3"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 63"
      },
      {
        "prompt": "Nadia membeli HP dan menjualnya kembali Rp5.500.000,00 dan mendapat untung 5%. Manakah hubungan antara kuantitas P dan Q berikut berdasarkan informasi yang diberikan? P Q Rp5.000.000,00 Harga beli",
        "options": [
          "P < Q",
          "P > Q",
          "P = Q",
          "P = 2Q",
          "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari empat pilihan di atas."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 64"
      },
      {
        "prompt": "Di perusahaan tempat Bintang bekerja, dari 9 manajer adalah wanita, jika ada 21 manajer pria, berapa jumlah manajer wanitanya?",
        "options": [
          "1",
          "3",
          "4",
          "5",
          "6 Pembahasan UTBK"
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 70"
      }
    ],
    "geometri kontekstual": [
      {
        "prompt": "Sebuah bejana berbentuk silinder berisi air 3 nya. Jika ditambah air sebanyak 3 liter lagi, 1 bejana tersebut menjadi berisi nya. Berapa 2 liter kapasitas bejana tersebut?",
        "options": [
          "20 liter",
          "18 liter",
          "17 liter",
          "16 liter",
          "15 liter"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Penalaran Matematika, nomor 68"
      }
    ]
  }
}

export function getSnbtQuestions(courseId: string, chapter: string): SnbtQuestion[] | null {
  const list = SNBT_BANK[courseId]?.[chapter.trim().toLowerCase()]
  return list && list.length ? list : null
}
