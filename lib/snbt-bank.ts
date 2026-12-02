// Dihasilkan dari bank soal UTBK-SNBT 2026. Soal bacaan menyertakan teks bacaannya.
// Soal yang bergantung pada gambar/infografis yang tidak dapat dipulihkan tidak dimasukkan.

export type SnbtQuestion = {
  prompt: string
  options: string[]
  answer: number
  explanation: string
  source: string
  passage?: string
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
  },
  "pbm": {
    "kepaduan paragraf": [
      {
        "prompt": "Judul yang tepat untuk teks tersebut adalah ....",
        "options": [
          "Tren Kekerasan Anak di Bantul",
          "Upaya Mengatasi Kekerasan Anak di Bantul",
          "Edukasi terkait Kekerasan Anak di Bantul",
          "Dominasi Kasus Pelecehan Seksual di Bantul",
          "Kekerasan Anak di Bantul"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 51",
        "passage": "(1) Tren kekerasan anak di Bantul masih tinggi. (2) Anak bukan hanya menjadi korban, [....] juga menjadi pelaku kekerasan seksual. (3) Edukasi terkait kekerasan terhadap anak ternyata belum maksimal. (4) Unit Pelaksana Teknis Daerah Perlindungan Perempuan dan Anak (UPTD PPA) Bantul telah memberikan edukasi ke sekolah-sekolah di Bantul terkait kekerasan terhadap anak. (5) Bahkan, mereka bekerja sama dengan badan hukum dalam menyampaikan edukasinya. (6) Laporan kekerasan yang masuk ke Dinas Sosial (Dinsos) PPA masih didominasi oleh pelecehan sosial. (7) Dinsos PPA juga sudah melakukan pendampingan, namun kebanyakan kasuistik. (8) Artinya, petugas baru melakukan tindakan setelah adanya laporan kasus. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Konjungsi yang tepat untuk mengisi bagian yang rumpang pada kalimat 2 adalah ....",
        "options": [
          "tetapi",
          "dan",
          "melainkan",
          "karena",
          "akan tetapi Bacaan dan Menulis"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 53",
        "passage": "(1) Tren kekerasan anak di Bantul masih tinggi. (2) Anak bukan hanya menjadi korban, [....] juga menjadi pelaku kekerasan seksual. (3) Edukasi terkait kekerasan terhadap anak ternyata belum maksimal. (4) Unit Pelaksana Teknis Daerah Perlindungan Perempuan dan Anak (UPTD PPA) Bantul telah memberikan edukasi ke sekolah-sekolah di Bantul terkait kekerasan terhadap anak. (5) Bahkan, mereka bekerja sama dengan badan hukum dalam menyampaikan edukasinya. (6) Laporan kekerasan yang masuk ke Dinas Sosial (Dinsos) PPA masih didominasi oleh pelecehan sosial. (7) Dinsos PPA juga sudah melakukan pendampingan, namun kebanyakan kasuistik. (8) Artinya, petugas baru melakukan tindakan setelah adanya laporan kasus. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kata mereka pada kalimat 5 merujuk pada ....",
        "options": [
          "UPTD PPA Bantul",
          "sekolah-sekolah di Bantul",
          "anak korban kekerasan",
          "pelaku kekerasan terhadap anak",
          "pihak-pihak yang terkait dengan kasus kekerasan terhadap anak."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 55",
        "passage": "(1) Tren kekerasan anak di Bantul masih tinggi. (2) Anak bukan hanya menjadi korban, [....] juga menjadi pelaku kekerasan seksual. (3) Edukasi terkait kekerasan terhadap anak ternyata belum maksimal. (4) Unit Pelaksana Teknis Daerah Perlindungan Perempuan dan Anak (UPTD PPA) Bantul telah memberikan edukasi ke sekolah-sekolah di Bantul terkait kekerasan terhadap anak. (5) Bahkan, mereka bekerja sama dengan badan hukum dalam menyampaikan edukasinya. (6) Laporan kekerasan yang masuk ke Dinas Sosial (Dinsos) PPA masih didominasi oleh pelecehan sosial. (7) Dinsos PPA juga sudah melakukan pendampingan, namun kebanyakan kasuistik. (8) Artinya, petugas baru melakukan tindakan setelah adanya laporan kasus. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "G a g a s a n u t a m a y a n g t e p a t u n t u k ditambahkan setelah kalimat 3 adalah ....",
        "options": [
          "Bentuk edukasi terkait kekerasan anak.",
          "Langkah pemerintah mengatasi kekerasan anak.",
          "Informasi data kasus kekerasan anak di Bantul.",
          "Hubungan kekerasan terhadap anak dengan kondisi keluarga.",
          "Peran keluarga dalam mengatasi kekerasan pada anak."
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 56",
        "passage": "(1) Tren kekerasan anak di Bantul masih tinggi. (2) Anak bukan hanya menjadi korban, [....] juga menjadi pelaku kekerasan seksual. (3) Edukasi terkait kekerasan terhadap anak ternyata belum maksimal. (4) Unit Pelaksana Teknis Daerah Perlindungan Perempuan dan Anak (UPTD PPA) Bantul telah memberikan edukasi ke sekolah-sekolah di Bantul terkait kekerasan terhadap anak. (5) Bahkan, mereka bekerja sama dengan badan hukum dalam menyampaikan edukasinya. (6) Laporan kekerasan yang masuk ke Dinas Sosial (Dinsos) PPA masih didominasi oleh pelecehan sosial. (7) Dinsos PPA juga sudah melakukan pendampingan, namun kebanyakan kasuistik. (8) Artinya, petugas baru melakukan tindakan setelah adanya laporan kasus. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Simpulan yang tepat untuk teks tersebut adalah ....",
        "options": [
          "Di Bantul banyak terjadi kasus kekerasan pada anak.",
          "Beberapa upaya telah dilakukan oleh pemerintah untuk mengatasi maraknya tren kekerasan anak di Bantul.",
          "Perlu adanya edukasi terkait kekerasan anak di Bantul.",
          "Pelaku kekerasan di bantul tidak hanya orang tua, tetapi juga anak-anak.",
          "Diperlukan edukasi terhadap orang tua mengenai kekerasan anak. Teks berikut digunakan untuk mengerjakan soal nomor 58 s.d. 64. (1) Italia tak lagi di selimuti kesunyian. (2) Setelah karantina nasional selama delapan pekan akibat penyebaran virus, penduduk akhirnya mulai bisa menghirup udara kebebasan. (3) Kemarin negara itu mulai [....] kebijakan yang telah diterapkan sejak 9 Maret tersebut. (4) Italia menjadi negara pertama di dunia yang menerapkan lockdown nasional. (5) Italia berani melonggarkan karantina karena jumlah korban tertular dan meninggal semakin menurun. (6) Negara yang pernah menjadi episentrum penularan di Eropa tersebut mulai membaik. (7) Tetapi, banyak juga penduduk yang waswas. (8) Mereka takut kasus di Italia kembali melonjak. (9) Hingga kemarin, Italia mencatat ada 28.884 kematian akibat virus tersebut. (10) Iran sebagai salah satu negara terdampak paling parah di Timur Tengah mulai mengambil kebijakan serupa. (11) Presiden Iran Hasan Rouhani menjelaskan bahwa masjid di 132 kota akan kembali dibuka. (Diadaptasi dari harian Jawa Pos)"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 57",
        "passage": "(1) Tren kekerasan anak di Bantul masih tinggi. (2) Anak bukan hanya menjadi korban, [....] juga menjadi pelaku kekerasan seksual. (3) Edukasi terkait kekerasan terhadap anak ternyata belum maksimal. (4) Unit Pelaksana Teknis Daerah Perlindungan Perempuan dan Anak (UPTD PPA) Bantul telah memberikan edukasi ke sekolah-sekolah di Bantul terkait kekerasan terhadap anak. (5) Bahkan, mereka bekerja sama dengan badan hukum dalam menyampaikan edukasinya. (6) Laporan kekerasan yang masuk ke Dinas Sosial (Dinsos) PPA masih didominasi oleh pelecehan sosial. (7) Dinsos PPA juga sudah melakukan pendampingan, namun kebanyakan kasuistik. (8) Artinya, petugas baru melakukan tindakan setelah adanya laporan kasus. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kalimat yang tepat untuk ditambahkan pada paragraf ketiga adalah ....",
        "options": [
          "Masjid merupakan tempat ibadah umat Islam.",
          "Akan tetapi, di beberapa negara lain justru belum bisa dikendalikan.",
          "Kota-kota tersebut termasuk area dengan risiko dan tingkat penularan rendah.",
          "Kondisi masjid-masjid tersebut sangat memprihatinkan.",
          "Semua kegiatan di masjid ditiadakan selama masa karantina."
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 63",
        "passage": "(1) Italia tak lagi di selimuti kesunyian. (2) Setelah karantina nasional selama delapan pekan akibat penyebaran virus, penduduk akhirnya mulai bisa menghirup udara kebebasan. (3) Kemarin negara itu mulai [....] kebijakan yang telah diterapkan sejak 9 Maret tersebut. (4) Italia menjadi negara pertama di dunia yang menerapkan lockdown nasional. (5) Italia berani melonggarkan karantina karena jumlah korban tertular dan meninggal semakin menurun. (6) Negara yang pernah menjadi episentrum penularan di Eropa tersebut mulai membaik. (7) Tetapi, banyak juga penduduk yang waswas. (8) Mereka takut kasus di Italia kembali melonjak. (9) Hingga kemarin, Italia mencatat ada 28.884 kematian akibat virus tersebut. (10) Iran sebagai salah satu negara terdampak paling parah di Timur Tengah mulai mengambil kebijakan serupa. (11) Presiden Iran Hasan Rouhani menjelaskan bahwa masjid di 132 kota akan kembali dibuka. (Diadaptasi dari harian Jawa Pos)"
      }
    ],
    "perbaikan dan penyuntingan": [
      {
        "prompt": "Ketidaktepatan penggunaan konjungsi pada teks tersebut terdapat pada ....",
        "options": [
          "konjungsi dan pada kalimat 4",
          "konjungsi bahkan pada kalimat 5",
          "konjungsi yang pada kalimat 6",
          "konjungsi namun pada kalimat 7",
          "konjungsi setelah pada kalimat 8"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 54",
        "passage": "(1) Tren kekerasan anak di Bantul masih tinggi. (2) Anak bukan hanya menjadi korban, [....] juga menjadi pelaku kekerasan seksual. (3) Edukasi terkait kekerasan terhadap anak ternyata belum maksimal. (4) Unit Pelaksana Teknis Daerah Perlindungan Perempuan dan Anak (UPTD PPA) Bantul telah memberikan edukasi ke sekolah-sekolah di Bantul terkait kekerasan terhadap anak. (5) Bahkan, mereka bekerja sama dengan badan hukum dalam menyampaikan edukasinya. (6) Laporan kekerasan yang masuk ke Dinas Sosial (Dinsos) PPA masih didominasi oleh pelecehan sosial. (7) Dinsos PPA juga sudah melakukan pendampingan, namun kebanyakan kasuistik. (8) Artinya, petugas baru melakukan tindakan setelah adanya laporan kasus. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Dalam teks tersebut terdapat bentukan kata yang tidak tepat, yaitu ....",
        "options": [
          "kata di selimuti pada kalimat 1",
          "kata menerapkan pada kalimat 4",
          "kata melonggarkan pada kalimat 5",
          "kata penularan pada kalimat 6",
          "kata terdampak pada kalimat 10"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 59",
        "passage": "(1) Italia tak lagi di selimuti kesunyian. (2) Setelah karantina nasional selama delapan pekan akibat penyebaran virus, penduduk akhirnya mulai bisa menghirup udara kebebasan. (3) Kemarin negara itu mulai [....] kebijakan yang telah diterapkan sejak 9 Maret tersebut. (4) Italia menjadi negara pertama di dunia yang menerapkan lockdown nasional. (5) Italia berani melonggarkan karantina karena jumlah korban tertular dan meninggal semakin menurun. (6) Negara yang pernah menjadi episentrum penularan di Eropa tersebut mulai membaik. (7) Tetapi, banyak juga penduduk yang waswas. (8) Mereka takut kasus di Italia kembali melonjak. (9) Hingga kemarin, Italia mencatat ada 28.884 kematian akibat virus tersebut. (10) Iran sebagai salah satu negara terdampak paling parah di Timur Tengah mulai mengambil kebijakan serupa. (11) Presiden Iran Hasan Rouhani menjelaskan bahwa masjid di 132 kota akan kembali dibuka. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Diksi yang tepat untuk melengkapi bagian yang rumpang pada kalimat 3 adalah ....",
        "options": [
          "mengubah",
          "mengganti",
          "menghilangkan",
          "menghapus",
          "melonggarkan"
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 61",
        "passage": "(1) Italia tak lagi di selimuti kesunyian. (2) Setelah karantina nasional selama delapan pekan akibat penyebaran virus, penduduk akhirnya mulai bisa menghirup udara kebebasan. (3) Kemarin negara itu mulai [....] kebijakan yang telah diterapkan sejak 9 Maret tersebut. (4) Italia menjadi negara pertama di dunia yang menerapkan lockdown nasional. (5) Italia berani melonggarkan karantina karena jumlah korban tertular dan meninggal semakin menurun. (6) Negara yang pernah menjadi episentrum penularan di Eropa tersebut mulai membaik. (7) Tetapi, banyak juga penduduk yang waswas. (8) Mereka takut kasus di Italia kembali melonjak. (9) Hingga kemarin, Italia mencatat ada 28.884 kematian akibat virus tersebut. (10) Iran sebagai salah satu negara terdampak paling parah di Timur Tengah mulai mengambil kebijakan serupa. (11) Presiden Iran Hasan Rouhani menjelaskan bahwa masjid di 132 kota akan kembali dibuka. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Penggunaan konjungsi yang tidak tepat terdapat pada ....",
        "options": [
          "kalimat 2",
          "kalimat 4",
          "kalimat 5",
          "kalimat 7",
          "kalimat 11"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 62",
        "passage": "(1) Italia tak lagi di selimuti kesunyian. (2) Setelah karantina nasional selama delapan pekan akibat penyebaran virus, penduduk akhirnya mulai bisa menghirup udara kebebasan. (3) Kemarin negara itu mulai [....] kebijakan yang telah diterapkan sejak 9 Maret tersebut. (4) Italia menjadi negara pertama di dunia yang menerapkan lockdown nasional. (5) Italia berani melonggarkan karantina karena jumlah korban tertular dan meninggal semakin menurun. (6) Negara yang pernah menjadi episentrum penularan di Eropa tersebut mulai membaik. (7) Tetapi, banyak juga penduduk yang waswas. (8) Mereka takut kasus di Italia kembali melonjak. (9) Hingga kemarin, Italia mencatat ada 28.884 kematian akibat virus tersebut. (10) Iran sebagai salah satu negara terdampak paling parah di Timur Tengah mulai mengambil kebijakan serupa. (11) Presiden Iran Hasan Rouhani menjelaskan bahwa masjid di 132 kota akan kembali dibuka. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Perhatikan paragraf berikut! \"Sudah sewajarnya pemerintah terus mempercepat pemudahan bisnis dengan menyederhanakan sistem perizinan, di antaranya meluncurkan program pengurusan satu pintu (One Single Submissions/OSS) yang merupakan tindak lanjut dari Perpres Nomor 91 Tahun 2017 tentang Percepatan Kemudahan Berusaha. Kalimat manakah yang paling tepat sebagai kalimat inti dari kalimat di atas ....",
        "options": [
          "Pemerintah mempercepat pemudahan bisnis.",
          "Pemerintah menyederhanakan sistem perizinan.",
          "Pemerintah meluncurkan program pengurusan satu pintu.",
          "Pengurusan satu pintu merupakan tindak lanjut peraturan presiden.",
          "P e m u d a h a n b i s n i s m e r u p a k a n percepatan kemudahan berusaha."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 70"
      }
    ],
    "ejaan dan tanda baca": [
      {
        "prompt": "Dalam teks tersebut terdapat penulisan kata yang tidak baku, yaitu ....",
        "options": [
          "kata pandemi pada kalimat 2",
          "kata karantina pada kalimat 5",
          "kata semakin pada kalimat 5",
          "kata episentrum pada kalimat 6",
          "kata waswas pada kalimat 7"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 60",
        "passage": "(1) Italia tak lagi di selimuti kesunyian. (2) Setelah karantina nasional selama delapan pekan akibat penyebaran virus, penduduk akhirnya mulai bisa menghirup udara kebebasan. (3) Kemarin negara itu mulai [....] kebijakan yang telah diterapkan sejak 9 Maret tersebut. (4) Italia menjadi negara pertama di dunia yang menerapkan lockdown nasional. (5) Italia berani melonggarkan karantina karena jumlah korban tertular dan meninggal semakin menurun. (6) Negara yang pernah menjadi episentrum penularan di Eropa tersebut mulai membaik. (7) Tetapi, banyak juga penduduk yang waswas. (8) Mereka takut kasus di Italia kembali melonjak. (9) Hingga kemarin, Italia mencatat ada 28.884 kematian akibat virus tersebut. (10) Iran sebagai salah satu negara terdampak paling parah di Timur Tengah mulai mengambil kebijakan serupa. (11) Presiden Iran Hasan Rouhani menjelaskan bahwa masjid di 132 kota akan kembali dibuka. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Tanda baca yang digunakan secara tepat terdapat pada kalimat ....",
        "options": [
          "Kemakmuran bangsa itu (saya yakin) diusahakan oleh bangsa itu sendiri.",
          "Sejak tahun 2015–2022 pembangunan jalan itu belum juga selesai.",
          "D i j a l u r Lo s a r i — C i re b o n b e l u m terlihat adanya perbaikan, meskipun kerusakannya tergolong parah.",
          "Tosan berarti ‘besi’ atau ‘baja’.",
          "Enam tahun berlalu, novel “jakarta Sebelum Pagi” hadir dengan sampul baru."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 69",
        "passage": "(1) Sektor ekonomi yang paling menonjol di wilayah pesisir Indonesia adalah perikanan. (2) sumber Laut Indonesia menyimpan kekayaan daya alam yang sangat besar, dan sektor perikanan telah lama menjadi salah satu sumber pendapatan utama negara. (3) Indonesia merupakan salah satu negara dengan produksi perikanan terbesar di dunia, baik dari perikanan tangkap maupun budidaya. (4) Selain itu, pesisir juga menjadi lokasi untuk berbagai industri kelautan, seperti pengolahan hasil laut dan industri perkapalan. (5) Pariwisata di wilayah pesisir Indonesia juga memberik an kontribusi besar bagi perekonomian negara. (6) Keindahan alam pesisir Indonesia, seperti pantai, terumbu karang, dan hutan mangrove, menjadi daya tarik utama bagi wisatawan domestik dan internasional. (7) Wisata bahari, seperti snorkeling, diving, dan wisata pantai, turut mendorong perkembangan ekonomi daerah, membuka lapangan pekerjaan, serta peningkatan pendapatan negara."
      }
    ],
    "kalimat efektif": [
      {
        "prompt": "Kalimat 11 pada teks tersebut tidak efektif. Perbaikan yang tepat untuk kalimat tersebut adalah ....",
        "options": [
          "menambahkan tanda koma setelah kata Iran.",
          "menambahkan tanda koma setelah kata Iran dan sebelum kata menjelaskan.",
          "menghilangkan kata bahwa.",
          "menambah tanda koma setelah kata bahwa.",
          "mengganti angka 132 dengan seratus tiga puluh dua. Bacaan beikut digunakan untuk menjawab soal nomor 65—69. (1) Sektor ekonomi yang paling menonjol di wilayah pesisir Indonesia adalah perikanan. (2) sumber Laut Indonesia menyimpan kekayaan daya alam yang sangat besar, dan sektor perikanan telah lama menjadi salah satu sumber pendapatan utama negara. (3) Indonesia merupakan salah satu negara dengan produksi perikanan terbesar di dunia, baik dari perikanan tangkap maupun budidaya. (4) Selain itu, pesisir juga menjadi lokasi untuk berbagai industri kelautan, seperti pengolahan hasil laut dan industri perkapalan. (5) Pariwisata di wilayah pesisir Indonesia juga memberik an kontribusi besar bagi perekonomian negara. (6) Keindahan alam pesisir Indonesia, seperti pantai, terumbu karang, dan hutan mangrove, menjadi daya tarik utama bagi wisatawan domestik dan internasional. (7) Wisata bahari, seperti snorkeling, diving, dan wisata pantai, turut mendorong perkembangan ekonomi daerah, membuka lapangan pekerjaan, serta peningkatan pendapatan negara."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 64",
        "passage": "(1) Italia tak lagi di selimuti kesunyian. (2) Setelah karantina nasional selama delapan pekan akibat penyebaran virus, penduduk akhirnya mulai bisa menghirup udara kebebasan. (3) Kemarin negara itu mulai [....] kebijakan yang telah diterapkan sejak 9 Maret tersebut. (4) Italia menjadi negara pertama di dunia yang menerapkan lockdown nasional. (5) Italia berani melonggarkan karantina karena jumlah korban tertular dan meninggal semakin menurun. (6) Negara yang pernah menjadi episentrum penularan di Eropa tersebut mulai membaik. (7) Tetapi, banyak juga penduduk yang waswas. (8) Mereka takut kasus di Italia kembali melonjak. (9) Hingga kemarin, Italia mencatat ada 28.884 kematian akibat virus tersebut. (10) Iran sebagai salah satu negara terdampak paling parah di Timur Tengah mulai mengambil kebijakan serupa. (11) Presiden Iran Hasan Rouhani menjelaskan bahwa masjid di 132 kota akan kembali dibuka. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Perbaikan yang tepat agar kalimat (7) menjadi efektif adalah ....",
        "options": [
          "kata snorkeling seharusnya dicetak miring",
          "kata diving seharusnya diganti dengan kata menyelam",
          "tanda koma sebelum kata seperti dihilangkan",
          "tanda koma sebelum k ata turut dihilangkan",
          "mengganti kata peningkatan dengan meningkatkan"
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Pemahaman Bacaan dan Menulis, nomor 67",
        "passage": "(1) Sektor ekonomi yang paling menonjol di wilayah pesisir Indonesia adalah perikanan. (2) sumber Laut Indonesia menyimpan kekayaan daya alam yang sangat besar, dan sektor perikanan telah lama menjadi salah satu sumber pendapatan utama negara. (3) Indonesia merupakan salah satu negara dengan produksi perikanan terbesar di dunia, baik dari perikanan tangkap maupun budidaya. (4) Selain itu, pesisir juga menjadi lokasi untuk berbagai industri kelautan, seperti pengolahan hasil laut dan industri perkapalan. (5) Pariwisata di wilayah pesisir Indonesia juga memberik an kontribusi besar bagi perekonomian negara. (6) Keindahan alam pesisir Indonesia, seperti pantai, terumbu karang, dan hutan mangrove, menjadi daya tarik utama bagi wisatawan domestik dan internasional. (7) Wisata bahari, seperti snorkeling, diving, dan wisata pantai, turut mendorong perkembangan ekonomi daerah, membuka lapangan pekerjaan, serta peningkatan pendapatan negara."
      }
    ]
  },
  "ppu": {
    "makna kata dan relasi": [
      {
        "prompt": "Kata mengonsumsi pada kalimat 11 harus diperbaiki menjadi ....",
        "options": [
          "mengkonsumsi",
          "konsumsi",
          "dikonsumsi",
          "konsumtif",
          "konsumen"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 71",
        "passage": "(1) Ramadan merupakan bulan yang mulia untuk segenap umat Islam. (2) Ada banyak sisi yang berbeda saat bulan Ramadan yang tidak sama dengan hari biasa. (3) Ada keseruan tersendiri ketika seseorang menjalankan puasa. (4) Bagi seseorang yang mengaku beragama Islam, maka berpuasa tentu saja menjadi sesuatu yang wajib, kecuali bagi yang berhalangan. (5) Hal mengasyikkan lainnya ketika bulan Puasa adalah saat seseorang membeli aneka ragam jenis makanan dan juga minuman ketika berbuka puasa. (6) [....], tidak jarang ada yang berbagi takjil sehingga di sepanjang jalan akan dijumpai banyak makanan dan minuman yang dibagikan secara gratis. (7) Untuk dapat menjalankan puasa selama satu bulan penuh sesungguhnya itu adalah sesuatu yang sulit. (8) Seseorang harus mampu menahan lapar dan juga haus dan itu menjadi tantangan yang amat berat, terlebih ketika awal- awal pelaksanaan puasa. (9) Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru di mana sebelumnya aktif sarapan di jam sekian, maka di bulan Puasa seseorang harus melaksanakan sahur. (10) Akhirnya, perasaan lesu dan lelah menjadi hal yang lumrah terjadi. (11) Untuk seseorang yang sedang menjalankan ibadah puasa, selain memastikan bahwa ia sudah melaksanakan sahur dan memperbanyak mengonsumsi air putih, ada juga resep tambahan yang bisa membuatnya tetap dapat beraktivitas. (12) Salah satunya adalah mengonsumsi kurma. (13) Selain rasanya manis, buah ini juga memiliki manfaat untuk menjaga agar tubuh tetap segar dan bugar selama melaksanakan puasa. (Diadaptasi dari https:www.made-blog.com) Pemahaman Umum"
      },
      {
        "prompt": "Dalam teks tersebut, kata yang tidak mengalami nominalisasi adalah ....",
        "options": [
          "tantangan",
          "sarapan",
          "pelaksanaan",
          "beragam",
          "perasaan Teks berikut digunakan untuk menjawab soal nomor 78 s.d. 84. (1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 77",
        "passage": "(1) Ramadan merupakan bulan yang mulia untuk segenap umat Islam. (2) Ada banyak sisi yang berbeda saat bulan Ramadan yang tidak sama dengan hari biasa. (3) Ada keseruan tersendiri ketika seseorang menjalankan puasa. (4) Bagi seseorang yang mengaku beragama Islam, maka berpuasa tentu saja menjadi sesuatu yang wajib, kecuali bagi yang berhalangan. (5) Hal mengasyikkan lainnya ketika bulan Puasa adalah saat seseorang membeli aneka ragam jenis makanan dan juga minuman ketika berbuka puasa. (6) [....], tidak jarang ada yang berbagi takjil sehingga di sepanjang jalan akan dijumpai banyak makanan dan minuman yang dibagikan secara gratis. (7) Untuk dapat menjalankan puasa selama satu bulan penuh sesungguhnya itu adalah sesuatu yang sulit. (8) Seseorang harus mampu menahan lapar dan juga haus dan itu menjadi tantangan yang amat berat, terlebih ketika awal- awal pelaksanaan puasa. (9) Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru di mana sebelumnya aktif sarapan di jam sekian, maka di bulan Puasa seseorang harus melaksanakan sahur. (10) Akhirnya, perasaan lesu dan lelah menjadi hal yang lumrah terjadi. (11) Untuk seseorang yang sedang menjalankan ibadah puasa, selain memastikan bahwa ia sudah melaksanakan sahur dan memperbanyak mengonsumsi air putih, ada juga resep tambahan yang bisa membuatnya tetap dapat beraktivitas. (12) Salah satunya adalah mengonsumsi kurma. (13) Selain rasanya manis, buah ini juga memiliki manfaat untuk menjaga agar tubuh tetap segar dan bugar selama melaksanakan puasa. (Diadaptasi dari https:www.made-blog.com) Pemahaman Umum"
      },
      {
        "prompt": "Dalam teks tersebut terdapat penulisan kata yang tidak baku, yaitu ....",
        "options": [
          "kata dirubah pada kalimat 2",
          "kata perizinan pada kalimat 5",
          "kata poin pada kalimat 5",
          "kata klaster pada kalimat 9",
          "kata virtual pada kalimat 14"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 81",
        "passage": "(1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Makna kalimat yang dicetak miring pada paragraf 2 sama dengan ....",
        "options": [
          "Pertumbuhan ekonomi yang siginifikan dalam masyarak at ak an ter lihat jika pembangunan yang dilakukan pemerintah berhasil dengan efektif.",
          "Pemerintah akan berhasil dengan efektif melakukan pembangunan jika petumbuhan ekonomi dalam masyarakat terlihat signifikan.",
          "Pe m e r i nt a h b e r h a s i l m e l a k u k a n pembangunan karena pertumbuhan ekonomi masyarakat telah terlihat signifikan.",
          "Keberhasilan pembangunan yang dilakukan oleh pemerintah akan terlihat segnifikan jika masyarakat terlihat bertumbuh ekonominya.",
          "Jika pertumbuhan ekonomi terlihat signifikan, pembangunan ekonomi dalam masyarakat yang dilakukan oleh pemerintah telah berhasil. Teks berikut digunakan untuk menjawab soal nomor 84 dan 85. (1) Dewasa ini ulah yang dimiliki oleh manusia menyebabkan banyak kerusakan alam dan sistem lingkungan yang semakin terlihat nyata di depan mata. (2) Hal ini berakibat pada krisis lingkungan yang berdampak secara nasional dan global, bahkan tahapannya sudah sampai mengancam eksistensi seluruh isi yang ada di dalam planet bumi sendiri. (3) Salah satu indikator yang menyebabkan adanya kerusakan lingkungan yaitu munculnya degradasi lahan yang terjadi secara nyata di depan mata. (4) Misalnya banyak terjadinya bencana alam seperti banjir yang terjadi setiap tahun dan semakin meluas, tanah longsor, kelangkaan air, dan masih banyak lagi. (5) Polusi terhadap air dan udara, perubahan pada iklim, serta banyaknya muncul penyakit juga menjadi gejala lain yang semakin mengancam kehidupan bumi ini."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 88",
        "passage": "Secara sederhana, pertumbuhan ekonomi adalah keadaan ekonomi suatu negara selama periode tertentu. Kondisi perekonomian suatu negara dikatakan meningkat jika memenuhi beberapa indikator. Indikator tersebut adalah kenaikan pendapatan nasional dan pendapatan per kapita, jumlah tenaga kerja yang lebih besar dari pengangguran, serta berkurangnya tingkat kemiskinan. Jika kondisi indikator-indikator tersebut menurun dibanding periode sebelumnya, negara tersebut dapat dikatakan mengalami kemunduran atau penurunan ekonomi. Per tumbuhan ekonomi dapat dijadikan sebagai patokan untuk melihat kemajuan suatu negara dan tingkat keberhasilan pembangunan yang dilakukan selama periode tersebut. Jika pembangunan yang dilakukan pemerintah berhasil dengan efektif, akan terlihat pertumbuhan ekonomi yang signifikan dalam masyarakat. Pertumbuhan ekonomi juga menggambarkan kemakmuran rakyat karena dilihat berdasarkan pendapatan per kapita atau pendapatan rata-rata dari penduduk suatu negara. Pada dasarnya pertumbuhan ekonomi dapat diukur dengan membandingkan komponen yang dapat mewakili keadaan ekonomi suatu negara terhadap periode sebelumnya. Komponen tersebut adalah Produk Nasional Bruto (PNB) dan Produk Domestik Bruto (PDB). PNB adalah pendapatan yang diterima negara dalam kurun waktu tertentu berdasarkan pendapatan yang diterima warga negara lain. PDB adalah jumlah produksi baik barang maupun jasa yang telah dihasilkan oleh unit produk di suatu daerah pada saat tertentu. (Diadaptasi dari https://www.simulasikredit.com)"
      },
      {
        "prompt": "Pada teks tersebut, penggunaan diksi yang kurang tepat terletak pada kalimat ….",
        "options": [
          "(1)",
          "(3)",
          "(4)",
          "(2)",
          "(5)"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 90",
        "passage": "(1) Dewasa ini ulah yang dimiliki oleh manusia menyebabkan banyak kerusakan alam dan sistem lingkungan yang semakin terlihat nyata di depan mata. (2) Hal ini berakibat pada krisis lingkungan yang berdampak secara nasional dan global, bahkan tahapannya sudah sampai mengancam eksistensi seluruh isi yang ada di dalam planet bumi sendiri. (3) Salah satu indikator yang menyebabkan adanya kerusakan lingkungan yaitu munculnya degradasi lahan yang terjadi secara nyata di depan mata. (4) Misalnya banyak terjadinya bencana alam seperti banjir yang terjadi setiap tahun dan semakin meluas, tanah longsor, kelangkaan air, dan masih banyak lagi. (5) Polusi terhadap air dan udara, perubahan pada iklim, serta banyaknya muncul penyakit juga menjadi gejala lain yang semakin mengancam kehidupan bumi ini."
      }
    ],
    "kohesi dan koherensi": [
      {
        "prompt": "Dalam teks tersebut terdapat penggunaan konjungsi yang salah, yaitu ....",
        "options": [
          "konjungsi maka dalam kalimat 4.",
          "konjungsi ketika dalam kalimat 5.",
          "konjungsi sehingga dalam kalimat 6.",
          "konjungsi dan dalam kalimat 8.",
          "konjungsi karena kalimat 9."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 72",
        "passage": "(1) Ramadan merupakan bulan yang mulia untuk segenap umat Islam. (2) Ada banyak sisi yang berbeda saat bulan Ramadan yang tidak sama dengan hari biasa. (3) Ada keseruan tersendiri ketika seseorang menjalankan puasa. (4) Bagi seseorang yang mengaku beragama Islam, maka berpuasa tentu saja menjadi sesuatu yang wajib, kecuali bagi yang berhalangan. (5) Hal mengasyikkan lainnya ketika bulan Puasa adalah saat seseorang membeli aneka ragam jenis makanan dan juga minuman ketika berbuka puasa. (6) [....], tidak jarang ada yang berbagi takjil sehingga di sepanjang jalan akan dijumpai banyak makanan dan minuman yang dibagikan secara gratis. (7) Untuk dapat menjalankan puasa selama satu bulan penuh sesungguhnya itu adalah sesuatu yang sulit. (8) Seseorang harus mampu menahan lapar dan juga haus dan itu menjadi tantangan yang amat berat, terlebih ketika awal- awal pelaksanaan puasa. (9) Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru di mana sebelumnya aktif sarapan di jam sekian, maka di bulan Puasa seseorang harus melaksanakan sahur. (10) Akhirnya, perasaan lesu dan lelah menjadi hal yang lumrah terjadi. (11) Untuk seseorang yang sedang menjalankan ibadah puasa, selain memastikan bahwa ia sudah melaksanakan sahur dan memperbanyak mengonsumsi air putih, ada juga resep tambahan yang bisa membuatnya tetap dapat beraktivitas. (12) Salah satunya adalah mengonsumsi kurma. (13) Selain rasanya manis, buah ini juga memiliki manfaat untuk menjaga agar tubuh tetap segar dan bugar selama melaksanakan puasa. (Diadaptasi dari https:www.made-blog.com) Pemahaman Umum"
      },
      {
        "prompt": "Konjungsi yang tepat untuk melengkapi bagian yang rumpang pada kalimat 6 adalah ....",
        "options": [
          "Dan",
          "Di sisi lain",
          "Di samping itu",
          "Bahkan",
          "Namun"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 73",
        "passage": "(1) Ramadan merupakan bulan yang mulia untuk segenap umat Islam. (2) Ada banyak sisi yang berbeda saat bulan Ramadan yang tidak sama dengan hari biasa. (3) Ada keseruan tersendiri ketika seseorang menjalankan puasa. (4) Bagi seseorang yang mengaku beragama Islam, maka berpuasa tentu saja menjadi sesuatu yang wajib, kecuali bagi yang berhalangan. (5) Hal mengasyikkan lainnya ketika bulan Puasa adalah saat seseorang membeli aneka ragam jenis makanan dan juga minuman ketika berbuka puasa. (6) [....], tidak jarang ada yang berbagi takjil sehingga di sepanjang jalan akan dijumpai banyak makanan dan minuman yang dibagikan secara gratis. (7) Untuk dapat menjalankan puasa selama satu bulan penuh sesungguhnya itu adalah sesuatu yang sulit. (8) Seseorang harus mampu menahan lapar dan juga haus dan itu menjadi tantangan yang amat berat, terlebih ketika awal- awal pelaksanaan puasa. (9) Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru di mana sebelumnya aktif sarapan di jam sekian, maka di bulan Puasa seseorang harus melaksanakan sahur. (10) Akhirnya, perasaan lesu dan lelah menjadi hal yang lumrah terjadi. (11) Untuk seseorang yang sedang menjalankan ibadah puasa, selain memastikan bahwa ia sudah melaksanakan sahur dan memperbanyak mengonsumsi air putih, ada juga resep tambahan yang bisa membuatnya tetap dapat beraktivitas. (12) Salah satunya adalah mengonsumsi kurma. (13) Selain rasanya manis, buah ini juga memiliki manfaat untuk menjaga agar tubuh tetap segar dan bugar selama melaksanakan puasa. (Diadaptasi dari https:www.made-blog.com) Pemahaman Umum"
      },
      {
        "prompt": "Kalimat 5 dalam teks tersebut tidak efektif. Perbaikan yang tepat untuk kalimat 4 agar menjadi kalimat efektif adalah, kecuali ....",
        "options": [
          "Penulisan kata Puasa seharusnya diganti puasa.",
          "Mengganti kata Puasa dengan Ramadan.",
          "Menghilangkan kata jenis.",
          "Menghilangkan kata juga.",
          "Mengganti konjungsi ketika sebelum kata berbuka dengan kata untuk."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 74",
        "passage": "(1) Ramadan merupakan bulan yang mulia untuk segenap umat Islam. (2) Ada banyak sisi yang berbeda saat bulan Ramadan yang tidak sama dengan hari biasa. (3) Ada keseruan tersendiri ketika seseorang menjalankan puasa. (4) Bagi seseorang yang mengaku beragama Islam, maka berpuasa tentu saja menjadi sesuatu yang wajib, kecuali bagi yang berhalangan. (5) Hal mengasyikkan lainnya ketika bulan Puasa adalah saat seseorang membeli aneka ragam jenis makanan dan juga minuman ketika berbuka puasa. (6) [....], tidak jarang ada yang berbagi takjil sehingga di sepanjang jalan akan dijumpai banyak makanan dan minuman yang dibagikan secara gratis. (7) Untuk dapat menjalankan puasa selama satu bulan penuh sesungguhnya itu adalah sesuatu yang sulit. (8) Seseorang harus mampu menahan lapar dan juga haus dan itu menjadi tantangan yang amat berat, terlebih ketika awal- awal pelaksanaan puasa. (9) Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru di mana sebelumnya aktif sarapan di jam sekian, maka di bulan Puasa seseorang harus melaksanakan sahur. (10) Akhirnya, perasaan lesu dan lelah menjadi hal yang lumrah terjadi. (11) Untuk seseorang yang sedang menjalankan ibadah puasa, selain memastikan bahwa ia sudah melaksanakan sahur dan memperbanyak mengonsumsi air putih, ada juga resep tambahan yang bisa membuatnya tetap dapat beraktivitas. (12) Salah satunya adalah mengonsumsi kurma. (13) Selain rasanya manis, buah ini juga memiliki manfaat untuk menjaga agar tubuh tetap segar dan bugar selama melaksanakan puasa. (Diadaptasi dari https:www.made-blog.com) Pemahaman Umum"
      },
      {
        "prompt": "Hasil penggabungan kalimat 7 dan 8 yang efektif adalah ....",
        "options": [
          "Untuk menjalankan puasa selama satu bulan penuh sesungguhnya adalah sesuatu yang sulit di mana seseorang harus mampu menahan lapar dan haus yang menjadi tantangan berat ketika awal pelaksanaan puasa.",
          "Pelaksanaan puasa selama sebulan penuh sulit dilakukan karena seseorang harus mampu menahan lapar dan haus dan menjadi tantangan yang berat ketika awal-awal pelaksanaan puasa.",
          "Menjalankan puasa selama satu bulan penuh sangat sulit dilakukan karena seseorang harus mampu menahan lapar, haus, dan beberapa tantangan yang ada pada awal pelaksanaan puasa.",
          "Untuk dapat melaksanakan puasa selama satu bulan penuh, seseorang akan kesulitan karena harus menahan lapar dan haus serta beberapa tantangan berat ketika awal pelaksanaan puasa.",
          "Menjalankan puasa selama satu bulan penuh adalah hal yang sulit karena harus mampu menahan lapar dan haus yang menjadi tantangan berat, terlebih ketika awal pelaksanaan puasa."
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 75",
        "passage": "(1) Ramadan merupakan bulan yang mulia untuk segenap umat Islam. (2) Ada banyak sisi yang berbeda saat bulan Ramadan yang tidak sama dengan hari biasa. (3) Ada keseruan tersendiri ketika seseorang menjalankan puasa. (4) Bagi seseorang yang mengaku beragama Islam, maka berpuasa tentu saja menjadi sesuatu yang wajib, kecuali bagi yang berhalangan. (5) Hal mengasyikkan lainnya ketika bulan Puasa adalah saat seseorang membeli aneka ragam jenis makanan dan juga minuman ketika berbuka puasa. (6) [....], tidak jarang ada yang berbagi takjil sehingga di sepanjang jalan akan dijumpai banyak makanan dan minuman yang dibagikan secara gratis. (7) Untuk dapat menjalankan puasa selama satu bulan penuh sesungguhnya itu adalah sesuatu yang sulit. (8) Seseorang harus mampu menahan lapar dan juga haus dan itu menjadi tantangan yang amat berat, terlebih ketika awal- awal pelaksanaan puasa. (9) Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru di mana sebelumnya aktif sarapan di jam sekian, maka di bulan Puasa seseorang harus melaksanakan sahur. (10) Akhirnya, perasaan lesu dan lelah menjadi hal yang lumrah terjadi. (11) Untuk seseorang yang sedang menjalankan ibadah puasa, selain memastikan bahwa ia sudah melaksanakan sahur dan memperbanyak mengonsumsi air putih, ada juga resep tambahan yang bisa membuatnya tetap dapat beraktivitas. (12) Salah satunya adalah mengonsumsi kurma. (13) Selain rasanya manis, buah ini juga memiliki manfaat untuk menjaga agar tubuh tetap segar dan bugar selama melaksanakan puasa. (Diadaptasi dari https:www.made-blog.com) Pemahaman Umum"
      },
      {
        "prompt": "Kalimat manakah yang merupakan perbaikan kalimat 9?",
        "options": [
          "Hal itu adalah wajar karena seseorang tengah beradaptasi dengan sesuatu yang baru ketika sebelumnya sering sarapan maka harus melaksanakan sahur.",
          "Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru, yaitu mengubah waktu sarapan menjadi sahur.",
          "Hal itu sangat wajar karena tubuh sedang beradaptasi dengan perubahan pola makan sarapan menjadi waktu sahur.",
          "Hal itu sangatlah wajar karena tubuh seseorang harus beradaptasi dengan waktu makan yang baru, yaitu melaksanakan sahur.",
          "Hal itu sangatlah wajar karena tubuh seseorang sedang beradaptasi dengan sesuatu yang baru, yaitu harus melaksanakan sahur, bukan lagi sarapan."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 76",
        "passage": "(1) Ramadan merupakan bulan yang mulia untuk segenap umat Islam. (2) Ada banyak sisi yang berbeda saat bulan Ramadan yang tidak sama dengan hari biasa. (3) Ada keseruan tersendiri ketika seseorang menjalankan puasa. (4) Bagi seseorang yang mengaku beragama Islam, maka berpuasa tentu saja menjadi sesuatu yang wajib, kecuali bagi yang berhalangan. (5) Hal mengasyikkan lainnya ketika bulan Puasa adalah saat seseorang membeli aneka ragam jenis makanan dan juga minuman ketika berbuka puasa. (6) [....], tidak jarang ada yang berbagi takjil sehingga di sepanjang jalan akan dijumpai banyak makanan dan minuman yang dibagikan secara gratis. (7) Untuk dapat menjalankan puasa selama satu bulan penuh sesungguhnya itu adalah sesuatu yang sulit. (8) Seseorang harus mampu menahan lapar dan juga haus dan itu menjadi tantangan yang amat berat, terlebih ketika awal- awal pelaksanaan puasa. (9) Hal itu sangatlah wajar karena tubuh seseorang tengah beradaptasi dengan sesuatu yang baru di mana sebelumnya aktif sarapan di jam sekian, maka di bulan Puasa seseorang harus melaksanakan sahur. (10) Akhirnya, perasaan lesu dan lelah menjadi hal yang lumrah terjadi. (11) Untuk seseorang yang sedang menjalankan ibadah puasa, selain memastikan bahwa ia sudah melaksanakan sahur dan memperbanyak mengonsumsi air putih, ada juga resep tambahan yang bisa membuatnya tetap dapat beraktivitas. (12) Salah satunya adalah mengonsumsi kurma. (13) Selain rasanya manis, buah ini juga memiliki manfaat untuk menjaga agar tubuh tetap segar dan bugar selama melaksanakan puasa. (Diadaptasi dari https:www.made-blog.com) Pemahaman Umum"
      },
      {
        "prompt": "Dalam paragraf pertama terdapat kalimat yang tidak koheren, yaitu ....",
        "options": [
          "kalimat 1",
          "kalimat 2",
          "kalimat 3",
          "kalimat 4",
          "kalimat 5"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 79",
        "passage": "(1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kalimat 9 pada teks tersebut tidak efektif. Perbaikan yang tepat untuk kalimat tersebut adalah ....",
        "options": [
          "Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, jadi dia sepakat jika nama RUU diganti.",
          "Sebab dari sebelas klaster hanya satu klaster yang membahas ciptaker, sehingga dia sepakat jika nama RUU diganti.",
          "Jika dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti.",
          "Dari sebelas klaster, hanya satu klaster yang membahas ciptaker sehingga dia sepakat jika nama RUU diganti.",
          "Dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 80",
        "passage": "(1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kalimat 6 dan 7 dapat digabung menjadi satu kalimat. Gabungan kedua kalimat tersebut tanpa mengubah makna dan maksudnya adalah ....",
        "options": [
          "Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker diubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi, maka RUU tersebut tidak diributkan lagi.",
          "Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi sehingga diharapkan RUU tersebut tidak diributkan lagi.",
          "Agar tidak diributkan lagi, Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi.",
          "Sarman dan Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi dengan harapan RUU tersebut tidak diributkan lagi.",
          "Dengan mengharap tidak ada keributan lagi, Sarman dan Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulk an agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi."
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 82",
        "passage": "(1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Penggunaan konjungsi yang tidak tepat dalam teks tersebut adalah ....",
        "options": [
          "konjungsi agar pada kalimat 2",
          "konjungsi karena pada kalimat 4",
          "konjungsi tetapi pada kalimat 5",
          "konjungsi namun pada kalimat 13",
          "konjungsi karena pada kalimat 14"
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 83",
        "passage": "(1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
      }
    ],
    "ide pokok dan simpulan": [
      {
        "prompt": "Judul yang tepat untuk teks tersebut adalah ....",
        "options": [
          "Pembahasan RUU Ciptaker",
          "Usulan Perubahan Nama RUU Ciptaker",
          "Penolakan RUU Ciptaker dari Para Buruh",
          "Perubahan Judul RUU Ciptaker",
          "Nama-Nama Lain RUU Ciptaker"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 78",
        "passage": "(1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Simpulan yang tepat untuk teks tersebut adalah ....",
        "options": [
          "RUU Ciptaker perlu segera dibahas agar tidak terjadi keributan lagi antara para buruh dengan pemerintah.",
          "Muncul berbagai usulan perubahan nama RUU Ciptaker karena adanya penolakan dari para buruh.",
          "Para buruh menolak RUU Ciptaker dan menginginkan adanya pembahasan lebih lanjut.",
          "Pengubahan judul RUU Ciptaker harus segera dilakukan agar suasana kembali kondusif.",
          "RUU Ciptaker memiliki banyak nama lain. Teks berikut digunakan untuk menjawab soal nomor 85 s.d. 88. Secara sederhana, pertumbuhan ekonomi adalah keadaan ekonomi suatu negara selama periode tertentu. Kondisi perekonomian suatu negara dikatakan meningkat jika memenuhi beberapa indikator. Indikator tersebut adalah kenaikan pendapatan nasional dan pendapatan per kapita, jumlah tenaga kerja yang lebih besar dari pengangguran, serta berkurangnya tingkat kemiskinan. Jika kondisi indikator-indikator tersebut menurun dibanding periode sebelumnya, negara tersebut dapat dikatakan mengalami kemunduran atau penurunan ekonomi. Per tumbuhan ekonomi dapat dijadikan sebagai patokan untuk melihat kemajuan suatu negara dan tingkat keberhasilan pembangunan yang dilakukan selama periode tersebut. Jika pembangunan yang dilakukan pemerintah berhasil dengan efektif, akan terlihat pertumbuhan ekonomi yang signifikan dalam masyarakat. Pertumbuhan ekonomi juga menggambarkan kemakmuran rakyat karena dilihat berdasarkan pendapatan per kapita atau pendapatan rata-rata dari penduduk suatu negara. Pada dasarnya pertumbuhan ekonomi dapat diukur dengan membandingkan komponen yang dapat mewakili keadaan ekonomi suatu negara terhadap periode sebelumnya. Komponen tersebut adalah Produk Nasional Bruto (PNB) dan Produk Domestik Bruto (PDB). PNB adalah pendapatan yang diterima negara dalam kurun waktu tertentu berdasarkan pendapatan yang diterima warga negara lain. PDB adalah jumlah produksi baik barang maupun jasa yang telah dihasilkan oleh unit produk di suatu daerah pada saat tertentu. (Diadaptasi dari https://www.simulasikredit.com)"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 84",
        "passage": "(1) Badan Legislatif (Baleg) DPR RI melakukan pembahasan perdana RUU Cipta Kerja (Ciptaker) kemarin. (2) Muncul usul agar peraturan itu dirubah. (3) Sementara itu, fraksi PAN meminta pembahasan ditunda. (4) Usulan perubahan itu muncul karena banyaknya penolakan dari para buruh. (5) Padahal, rancangan regulasi itu tidak hanya membahas pekerja, tetapi ada juga soal investasi, perizinan, masalah tanah, dan poin lainnya. (6) Sarman, Ketua Himpunan Pengusaha Pribumi Indonesia (HPPI) mengusulkan agar RUU Ciptaker dirubah namanya menjadi RUU tentang Kemudahan dan Berinvestasi. (7) Dengan perubahan judul, diharapkan RUU tersebut tidak diributkan lagi. (8) Anggota Baleg DPR, Syamsurizal, juga menilai terlalu sempit jika RUU disebut sebagai cipta kerja. (9) Karena dari sebelas klaster hanya satu klaster yang membahas ciptaker, maka dia sepakat jika nama RUU diganti. (10) Dia mengusulkan agar judulnya diganti RUU Pembangunan Ekonomi Baru Indonesia. (11) M. Ali Taher Parasong, anggota Baleg DPR dari fraksi PAN, mengatakan bahwa judul RUU perlu diperbaiki. (12) Dia mengusulkan namanya diganti menjadi RUU Penguatan Ekonomi Nasional. (13) Namun, partainya mengusulkan agar pembahasan RUU tersebut ditunda sampai wabah corona selesai. (14) Karena, rapat di masa pandemi dengan mengandalkan pertemuan virtual tidak akan maksimal. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Topik yang mungkin dibahas pada paragraf selanjutnya adalah....",
        "options": [
          "konsep PNB dan PDB",
          "cara mengukur pertumbuhan ekonomi dengan PNB dan PDB",
          "dampak pertumbuhan ekonomi bagi negara",
          "solusi untuk mengatasi penurunan ekonomi",
          "faktor-faktor penyebab peningkatan dan penurunan ekonomi suatu negara"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 85",
        "passage": "Secara sederhana, pertumbuhan ekonomi adalah keadaan ekonomi suatu negara selama periode tertentu. Kondisi perekonomian suatu negara dikatakan meningkat jika memenuhi beberapa indikator. Indikator tersebut adalah kenaikan pendapatan nasional dan pendapatan per kapita, jumlah tenaga kerja yang lebih besar dari pengangguran, serta berkurangnya tingkat kemiskinan. Jika kondisi indikator-indikator tersebut menurun dibanding periode sebelumnya, negara tersebut dapat dikatakan mengalami kemunduran atau penurunan ekonomi. Per tumbuhan ekonomi dapat dijadikan sebagai patokan untuk melihat kemajuan suatu negara dan tingkat keberhasilan pembangunan yang dilakukan selama periode tersebut. Jika pembangunan yang dilakukan pemerintah berhasil dengan efektif, akan terlihat pertumbuhan ekonomi yang signifikan dalam masyarakat. Pertumbuhan ekonomi juga menggambarkan kemakmuran rakyat karena dilihat berdasarkan pendapatan per kapita atau pendapatan rata-rata dari penduduk suatu negara. Pada dasarnya pertumbuhan ekonomi dapat diukur dengan membandingkan komponen yang dapat mewakili keadaan ekonomi suatu negara terhadap periode sebelumnya. Komponen tersebut adalah Produk Nasional Bruto (PNB) dan Produk Domestik Bruto (PDB). PNB adalah pendapatan yang diterima negara dalam kurun waktu tertentu berdasarkan pendapatan yang diterima warga negara lain. PDB adalah jumlah produksi baik barang maupun jasa yang telah dihasilkan oleh unit produk di suatu daerah pada saat tertentu. (Diadaptasi dari https://www.simulasikredit.com)"
      },
      {
        "prompt": "Gagasan utama yang dimiliki oleh paragraf di atas yaitu….",
        "options": [
          "Kerusakan yang terjadi pada alam dan lingkungan hidup merupakan akibat dari adanya ulah manusia.",
          "Eksistensi yang ada di bumi semakin terancam karena terjadinya krisis lingkungan.",
          "Banjir tahunan yang terjadi karena adanya kerusakan ekosistem lingkungan hidup.",
          "Krisis lingkungan yang terjadi dalam skala global dan nasional.",
          "Jumlah penduduk setiap tahunnya meningkat dengan cukup pesat."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 89",
        "passage": "(1) Dewasa ini ulah yang dimiliki oleh manusia menyebabkan banyak kerusakan alam dan sistem lingkungan yang semakin terlihat nyata di depan mata. (2) Hal ini berakibat pada krisis lingkungan yang berdampak secara nasional dan global, bahkan tahapannya sudah sampai mengancam eksistensi seluruh isi yang ada di dalam planet bumi sendiri. (3) Salah satu indikator yang menyebabkan adanya kerusakan lingkungan yaitu munculnya degradasi lahan yang terjadi secara nyata di depan mata. (4) Misalnya banyak terjadinya bencana alam seperti banjir yang terjadi setiap tahun dan semakin meluas, tanah longsor, kelangkaan air, dan masih banyak lagi. (5) Polusi terhadap air dan udara, perubahan pada iklim, serta banyaknya muncul penyakit juga menjadi gejala lain yang semakin mengancam kehidupan bumi ini."
      }
    ],
    "informasi tersurat dan tersirat": [
      {
        "prompt": "Menurut bacaan di atas, jika pendapatan per kapita atau pendapatan rata-rata masyarakat mengalami peningkatan ....",
        "options": [
          "pembangunan yang dilakukan oleh pemerintah berhasil",
          "jumlah tenaga kerja lebih besar dari pengangguran",
          "kemakmuran rakyat telah tercapai",
          "Produk Domestik Bruto mengalami peningkatan.",
          "PNB dan PDB telah berbanding seimbang"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 86",
        "passage": "Secara sederhana, pertumbuhan ekonomi adalah keadaan ekonomi suatu negara selama periode tertentu. Kondisi perekonomian suatu negara dikatakan meningkat jika memenuhi beberapa indikator. Indikator tersebut adalah kenaikan pendapatan nasional dan pendapatan per kapita, jumlah tenaga kerja yang lebih besar dari pengangguran, serta berkurangnya tingkat kemiskinan. Jika kondisi indikator-indikator tersebut menurun dibanding periode sebelumnya, negara tersebut dapat dikatakan mengalami kemunduran atau penurunan ekonomi. Per tumbuhan ekonomi dapat dijadikan sebagai patokan untuk melihat kemajuan suatu negara dan tingkat keberhasilan pembangunan yang dilakukan selama periode tersebut. Jika pembangunan yang dilakukan pemerintah berhasil dengan efektif, akan terlihat pertumbuhan ekonomi yang signifikan dalam masyarakat. Pertumbuhan ekonomi juga menggambarkan kemakmuran rakyat karena dilihat berdasarkan pendapatan per kapita atau pendapatan rata-rata dari penduduk suatu negara. Pada dasarnya pertumbuhan ekonomi dapat diukur dengan membandingkan komponen yang dapat mewakili keadaan ekonomi suatu negara terhadap periode sebelumnya. Komponen tersebut adalah Produk Nasional Bruto (PNB) dan Produk Domestik Bruto (PDB). PNB adalah pendapatan yang diterima negara dalam kurun waktu tertentu berdasarkan pendapatan yang diterima warga negara lain. PDB adalah jumlah produksi baik barang maupun jasa yang telah dihasilkan oleh unit produk di suatu daerah pada saat tertentu. (Diadaptasi dari https://www.simulasikredit.com)"
      },
      {
        "prompt": "Pernyataan yang tidak sesuai dengan isi bacaan di atas adalah ....",
        "options": [
          "berkurangnya tingkat kemiskinan menjadi indikator peningkatan ekonomi suatu negara",
          "pertumbuhan ekonomi dapat dilihat dari tingkat pendapatan per kapita",
          "jika jumlah tenaga kerja lebih banyak dari pengangguran, negara tersebut dapat dikatakan mengalami peningkatan perekonomian",
          "negara bertanggung jawab atas kondisi perekonomian rakyatnya",
          "peningkatan pertumbuhan ekonomi dilihat berdasarkan perbandingan angka dengan tahun sebelumnya"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Pengetahuan dan Pemahaman Umum, nomor 87",
        "passage": "Secara sederhana, pertumbuhan ekonomi adalah keadaan ekonomi suatu negara selama periode tertentu. Kondisi perekonomian suatu negara dikatakan meningkat jika memenuhi beberapa indikator. Indikator tersebut adalah kenaikan pendapatan nasional dan pendapatan per kapita, jumlah tenaga kerja yang lebih besar dari pengangguran, serta berkurangnya tingkat kemiskinan. Jika kondisi indikator-indikator tersebut menurun dibanding periode sebelumnya, negara tersebut dapat dikatakan mengalami kemunduran atau penurunan ekonomi. Per tumbuhan ekonomi dapat dijadikan sebagai patokan untuk melihat kemajuan suatu negara dan tingkat keberhasilan pembangunan yang dilakukan selama periode tersebut. Jika pembangunan yang dilakukan pemerintah berhasil dengan efektif, akan terlihat pertumbuhan ekonomi yang signifikan dalam masyarakat. Pertumbuhan ekonomi juga menggambarkan kemakmuran rakyat karena dilihat berdasarkan pendapatan per kapita atau pendapatan rata-rata dari penduduk suatu negara. Pada dasarnya pertumbuhan ekonomi dapat diukur dengan membandingkan komponen yang dapat mewakili keadaan ekonomi suatu negara terhadap periode sebelumnya. Komponen tersebut adalah Produk Nasional Bruto (PNB) dan Produk Domestik Bruto (PDB). PNB adalah pendapatan yang diterima negara dalam kurun waktu tertentu berdasarkan pendapatan yang diterima warga negara lain. PDB adalah jumlah produksi baik barang maupun jasa yang telah dihasilkan oleh unit produk di suatu daerah pada saat tertentu. (Diadaptasi dari https://www.simulasikredit.com)"
      }
    ]
  },
  "lit-id": {
    "menganalisis argumen": [
      {
        "prompt": "Opini penulis dalam tajuk teks editorial tersebut adalah ....",
        "options": [
          "Banyak siswa yang tidak berminat mengikuti kegiatan ekstrakurikuler.",
          "K e g i a t a n e k s t r a k u r i k u l e r d a p a t mengembangkan kreativitas siswa.",
          "Kegiatan ekstrakurikuler dianggap kurang bermanfaat bagi siswa.",
          "Guru harus melakukan tindakan agar siswa tertarik mengikuti kegiatan ekstrakurikuler.",
          "Guru harus melakukan tes bakat dan minat kepada setiap siswa."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 1",
        "passage": "Saat ini setiap sekolah memiliki kegiatan ekstrakurikuler yang cukup banyak. Kegiatan tersebut merupakan salah satu kegiatan yang bermanfaat untuk mengembangkan kreativitas atau hobi yang dimiliki setiap siswa. Ada banyak kategori dalam ekstrakurikuler tersebut, misalnya olahraga, bahasa asing, kesenian, teknologi, dan lainnya. Namun, masih saja terdapat beberapa murid yang malas mengikuti kagiatan ekstrakurikuler. Hal tersebut karena para siswa menganggap ekstrakurikuler tidak terlalu memberikan manfaat. Agar siswa mau mengikuti kegiatan ekstrakurikuler, guru harus memberikan masukan atau nasihat. Caranya dengan melakukan tes bakat dan minat kepada setiap siswa. Selanjutnya guru dapat membantu siswa untuk mengembangkan bakat dan minat yang mereka miliki melalui kategori ekstrakurikuler yang sesuai. (Diadaptasi dari https://voi.co.id)"
      },
      {
        "prompt": "Berdasarkan pernyataan pada poin 3, dapat diasumsikan bahwa ....",
        "options": [
          "buah kalengan atau buah beku tidak dapat dikonsumsi karena berbahaya",
          "buah dengan kandungan gula yang tinggi membahayakan kesehatan tubuh",
          "kandungan yang tidak baik untuk tubuh mungkin terdapat pada buah beku",
          "pengawet atau bahan kimia tambahan menyebabk an buah tidak dapat dikonsumsi",
          "kandungan gula yang tinggi dan pengawet terkandung dalam setiap buah kalengan"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 19",
        "passage": "Mengonsumsi Buah yang Benar dan Sehat 1. Disarankan mengonsumsi buah 20–30 menit sebelum makan. Hal itu akan membuat penyerapan buah oleh tubuh menjadi maksimal. Buah juga akan menjadi detoks yang efektif untuk tubuh jika dikonsumsi dalam keadaan perut kosong. Sementara itu, mengonsumsi buah setelah makan akan membuat penyerapan tubuh atas fruktosa menjadi lebih lambat sehingga memicu begah, bahkan diare atau sakit perut. 2. Disarankan makan buah satu jam sebelum berolahraga karena buah akan menjadi suntikan nutrisi yang baik dan meningkatkan energi tubuh tanpa membuat kekenyangan atau mual. 3. Buah segar jauh lebih baik. Buah-buahan memang kaya akan serat dan berbagai vitamin. Namun, tidak demikian dengan buah kalengan, buah beku, atau buah yang telah diproses. Buah yang seperti ini umumnya memiliki kandungan gula yang sangat tinggi, bahkan dapat pula mengandung pengawet atau bahan kimia tambahan lainnya yang bisa membahayakan tubuh."
      },
      {
        "prompt": "Berdasark an bacaan tersebut, dapat disimpulkan bahwa ....",
        "options": [
          "buah segar harus dikonsumsi karena kaya serat dan berbagai vitamin",
          "konsumsi buah usai makan membuat penyerapan buah oleh tubuh tidak maksimal",
          "buah mengandung vitamin dan merupakan detoks yang efektif bagi tubuh",
          "lambatnya penyerapan fruktosa menyebabkan begah, diare, dan sakit perut",
          "mengonsumsi buah tepat sebelum berolahraga dapat meningkatkan energi Teks berikut digunakan untuk mengerjakan soal nomor 21 s.d. 23. Harimau Terbang Anton Kurnia N a m a k u A m a r. A k u a d a l a h l e l a k i penunggang harimau. Seper ti ayahku, seper ti k akek ku, seper ti k akek buyutku, seper ti ayah k akek buyutku. Harimauku gagah, belang putih-hitam. Namanya Hindu. Aku dan Hindu berteman sejak lama. Sejak aku dan dia masih kecil, hingga kini kami sama- sama remaja. Kami teman setia. Ke mana-mana nyaris selalu berdua. Hindu harimau yang gagah perkasa, tapi ia tunduk kepadaku. Kutunggangi punggungnya. Dia melompat, dia berlari, dia terbang melintasi langit. Aku menunggangi punggungnya, mencengkram rambutnya. Dia menggeram senang, aku tertawa riang. Ayahku tak punya harimau, tapi ia pandai bernyanyi. Suaranya indah sekali. Kalau Ata menyanyi- aku memanggil ayahku Ata dan ibuku Ana, dari bahasa Azeri, bahasa nenek moyang ibuku yang berasal dari Azerbaijan-orang yang halus perasaannya pasti menangis terharu dan lekas-lekas teringat kepada Tuhan yang penuh kasih. Ibuku cantik dan anggun. Dia tak pernah melarangku berteman dengan Hindu. Dia sayang sekali kepadaku. Namaku Amar. Amartya. Nama itu pemberian kakekku. Aku memanggilnya Yazic, disingkat Yaz. Kata Yaz, namaku itu diambil dari nama seorang lelaki pandai yang berhati mulia. Orang pintar yang membaktikan ilmunya untuk kesejahteraan orang banyak, orang-orang miskin yang terpinggirkan. Aku mencintai Yaz yang mencintaiku. Yaz pandai mengarang cerita. Dia seorang penulis terkenal. Dia berjanji akan menuliskan sebuah cerita indah untukku. Aku juga mencintai Yazici, istri Yaz, nenekku yang kupanggil Yazi dan amat mencintaiku. Yazi perempuan cantik dan penuh cinta. Cinta Yazi membuat semua orang bahagia. Ada sebuah cerita rakyat di Lankaran, kampung halaman Ana-ku di Azerbaijan, tentang sebutan Yazic dan Yazici. Kisah ini tentang seorang pangeran kecil yang dilahirkan kembali setelah dibunuh. Ia sudah hampir terlahir ke dunia dengan selamat sebagai seorang putra raja. Tapi kemudian, orang-orang jahat membunuh kedua orang tuanya dan bayi yang hampir lahir itu karena mereka menginginkan takhta kekuasaan. Ajaibnya, si bayi tidak tewas. Mereka mengira telah membunuhnya, tapi setelah mereka meninggalkan ketiga jasad itu, si bayi ternyata masih hidup. Atas kuasa Tuhan, secara ajaib si bayi mampu merayap sendirian ke rumah kakek dan neneknya. Baba dan Nene si bayi-sebutan umum untuk kakek dan nenek dalam bahasa Azeri-merawatnya dengan penuh kasih sayang. Setiap hari si Baba menulis sebuah lagu dan si Nene menyanyikannya agar sang pangeran kecil tidak menangis. Setiap hari terciptalah sebuah lagu. Ditulis oleh si Baba dengan penuh cinta dan dinyanyikan oleh si Nene dengan penuh kasih sayang. Mendengar lagu itu, si bayi menjadi tenang dan tak menangis. Mereka tak boleh membiarkan sang bayi menangis. Sebab, jika bayi itu sampai menangis, orang-orang akan mengetahui keberadaan bayi itu, sehingga orang-orang jahat pasti akan menangkapnya dan membunuhnya. Mereka terus melakukan hal itu sampai sang pangeran berumur 19 tahun dan telah siap merebut kembali takhta kerajaan yang menjadi haknya. Akhirnya, sang pangeran berhasil merebut takhta yang memang haknya dari orang-orang jahat dan kemudian menjadi raja yang adil dan bijaksana sehingga dicintai oleh rakyatnya. Orang-orang menyebut sang Baba dan sang menulis lagu dan menyanyikannya untuk membesarkan Yazi dan Yaz menyukai cerita itu dan memintaku mereka amat mencintaiku seperti kakek dan nenek Aku juga punya Eyang. Eyang adalah kakek bijaksana dan banyak ilmunya. Wajahnya teduh. menyambung dengan cambangnya. Eyanglah yang mengajariku berbagai ilmu kepandaian yang luar Kata Eyang, ilmu harus diamalkan untuk menolong disombong-sombongkan dan mencari keuntungan."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 20",
        "passage": "Mengonsumsi Buah yang Benar dan Sehat 1. Disarankan mengonsumsi buah 20–30 menit sebelum makan. Hal itu akan membuat penyerapan buah oleh tubuh menjadi maksimal. Buah juga akan menjadi detoks yang efektif untuk tubuh jika dikonsumsi dalam keadaan perut kosong. Sementara itu, mengonsumsi buah setelah makan akan membuat penyerapan tubuh atas fruktosa menjadi lebih lambat sehingga memicu begah, bahkan diare atau sakit perut. 2. Disarankan makan buah satu jam sebelum berolahraga karena buah akan menjadi suntikan nutrisi yang baik dan meningkatkan energi tubuh tanpa membuat kekenyangan atau mual. 3. Buah segar jauh lebih baik. Buah-buahan memang kaya akan serat dan berbagai vitamin. Namun, tidak demikian dengan buah kalengan, buah beku, atau buah yang telah diproses. Buah yang seperti ini umumnya memiliki kandungan gula yang sangat tinggi, bahkan dapat pula mengandung pengawet atau bahan kimia tambahan lainnya yang bisa membahayakan tubuh."
      }
    ],
    "memahami teks informatif": [
      {
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 2",
        "prompt": "Teks tersebut ditujukan kepada ....",
        "options": [
          "siswa",
          "guru",
          "sekolah",
          "orang tua",
          "pemerintah"
        ],
        "answer": 1,
        "explanation": "",
        "passage": "Saat ini setiap sekolah memiliki kegiatan ekstrakurikuler yang cukup banyak. Kegiatan tersebut merupakan salah satu kegiatan yang bermanfaat untuk mengembangkan kreativitas atau hobi yang dimiliki setiap siswa. Ada banyak kategori dalam ekstrakurikuler tersebut, misalnya olahraga, bahasa asing, kesenian, teknologi, dan lainnya. Namun, masih saja terdapat beberapa murid yang malas mengikuti kagiatan ekstrakurikuler. Hal tersebut karena para siswa menganggap ekstrakurikuler tidak terlalu memberikan manfaat. Agar siswa mau mengikuti kegiatan ekstrakurikuler, guru harus memberikan masukan atau nasihat. Caranya dengan melakukan tes bakat dan minat kepada setiap siswa. Selanjutnya guru dapat membantu siswa untuk mengembangkan bakat dan minat yang mereka miliki melalui kategori ekstrakurikuler yang sesuai. (Diadaptasi dari https://voi.co.id)"
      },
      {
        "prompt": "Frasa hal tersebut pada paragraf 2 merujuk pada ....",
        "options": [
          "masih saja terdapat beberapa murid yang malas mengikuti kagiatan ekstrakurikuler",
          "terdapat murid yang malas",
          "murid yang malas",
          "malas mengikuti kegiatan ekstrakurikuler",
          "kegiatan ekstrakurikuler"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 3",
        "passage": "Saat ini setiap sekolah memiliki kegiatan ekstrakurikuler yang cukup banyak. Kegiatan tersebut merupakan salah satu kegiatan yang bermanfaat untuk mengembangkan kreativitas atau hobi yang dimiliki setiap siswa. Ada banyak kategori dalam ekstrakurikuler tersebut, misalnya olahraga, bahasa asing, kesenian, teknologi, dan lainnya. Namun, masih saja terdapat beberapa murid yang malas mengikuti kagiatan ekstrakurikuler. Hal tersebut karena para siswa menganggap ekstrakurikuler tidak terlalu memberikan manfaat. Agar siswa mau mengikuti kegiatan ekstrakurikuler, guru harus memberikan masukan atau nasihat. Caranya dengan melakukan tes bakat dan minat kepada setiap siswa. Selanjutnya guru dapat membantu siswa untuk mengembangkan bakat dan minat yang mereka miliki melalui kategori ekstrakurikuler yang sesuai. (Diadaptasi dari https://voi.co.id)"
      },
      {
        "prompt": "Fungsi paragraf 3 adalah ....",
        "options": [
          "menjelaskan cara yang dilakukan oleh guru untuk meningkatkan minat siswa terhadap kegiatan ekstrakurikuler",
          "menjelaskan langkah yang dapat dilakukan guru untuk mengatasi masalah pada paragraf 2",
          "menjelaskan kondisi yang bertentangan dengan topik yag dibahas pada paragraf 1",
          "menggambarkan upaya-upaya yang harus dilakukan oleh guru untuk mengatasi masalah",
          "menginfomasikan pentingnya tes bakat dan minat bagi siswa Teks berikut digunakan untuk menjawab soal nomor 5 s.d. 8. Sehat sering kali dipersepsikan dari segi fisik saja. Padahal, sehat juga berarti tentang kesehatan jiwa. Sayangnya, persoalan kesehatan jiwa masih dianggap kalah penting dibandingkan kesehatan fisik. Padahal, saat ini sudah ada asuransi kesehatan yang [....] perlindungan terkait kesehatan mental. WHO menyebutkan bahwa anak muda alias generasi milenial saat ini lebih rentan terkena gangguan mental. Terlebih masa muda merupakan waktu di mana banyak perubahan dan penyesuaian terjadi baik secara psikologis, emosional, maupun finansial. Misalnya upaya untuk lulus kuliah, mencari pekerjaan, atau mulai mencicil rumah. Selain perubahan hidup, teknologi juga turut berkontribusi terhadap kesehatan mental generasi muda. Salah satunya adalah penggunaan media sosial. Media sosial seakan menciptakan gaya hidup ideal yang sebenarnya tidak seindah kenyataan. Hal inilah yang menciptakan tekanan dan beban pikiran pada generasi muda. (Diadaptasi dari https://www.cigna.co.id)"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 4",
        "passage": "Saat ini setiap sekolah memiliki kegiatan ekstrakurikuler yang cukup banyak. Kegiatan tersebut merupakan salah satu kegiatan yang bermanfaat untuk mengembangkan kreativitas atau hobi yang dimiliki setiap siswa. Ada banyak kategori dalam ekstrakurikuler tersebut, misalnya olahraga, bahasa asing, kesenian, teknologi, dan lainnya. Namun, masih saja terdapat beberapa murid yang malas mengikuti kagiatan ekstrakurikuler. Hal tersebut karena para siswa menganggap ekstrakurikuler tidak terlalu memberikan manfaat. Agar siswa mau mengikuti kegiatan ekstrakurikuler, guru harus memberikan masukan atau nasihat. Caranya dengan melakukan tes bakat dan minat kepada setiap siswa. Selanjutnya guru dapat membantu siswa untuk mengembangkan bakat dan minat yang mereka miliki melalui kategori ekstrakurikuler yang sesuai. (Diadaptasi dari https://voi.co.id)"
      },
      {
        "prompt": "Kata asuransi pada paragraf 1 memiliki makna yang sama dengan kata ....",
        "options": [
          "perlindungan",
          "pertanggungan",
          "pembayaran",
          "perjanjian",
          "penangguhan"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 5",
        "passage": "Sehat sering kali dipersepsikan dari segi fisik saja. Padahal, sehat juga berarti tentang kesehatan jiwa. Sayangnya, persoalan kesehatan jiwa masih dianggap kalah penting dibandingkan kesehatan fisik. Padahal, saat ini sudah ada asuransi kesehatan yang [....] perlindungan terkait kesehatan mental. WHO menyebutkan bahwa anak muda alias generasi milenial saat ini lebih rentan terkena gangguan mental. Terlebih masa muda merupakan waktu di mana banyak perubahan dan penyesuaian terjadi baik secara psikologis, emosional, maupun finansial. Misalnya upaya untuk lulus kuliah, mencari pekerjaan, atau mulai mencicil rumah. Selain perubahan hidup, teknologi juga turut berkontribusi terhadap kesehatan mental generasi muda. Salah satunya adalah penggunaan media sosial. Media sosial seakan menciptakan gaya hidup ideal yang sebenarnya tidak seindah kenyataan. Hal inilah yang menciptakan tekanan dan beban pikiran pada generasi muda. (Diadaptasi dari https://www.cigna.co.id)"
      },
      {
        "prompt": "Kata yang tepat untuk melengkapi bagian yang rumpang pada paragraf 1 adalah ....",
        "options": [
          "memberi",
          "memberikan",
          "menawari",
          "menawarkan",
          "melayani"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 6",
        "passage": "Sehat sering kali dipersepsikan dari segi fisik saja. Padahal, sehat juga berarti tentang kesehatan jiwa. Sayangnya, persoalan kesehatan jiwa masih dianggap kalah penting dibandingkan kesehatan fisik. Padahal, saat ini sudah ada asuransi kesehatan yang [....] perlindungan terkait kesehatan mental. WHO menyebutkan bahwa anak muda alias generasi milenial saat ini lebih rentan terkena gangguan mental. Terlebih masa muda merupakan waktu di mana banyak perubahan dan penyesuaian terjadi baik secara psikologis, emosional, maupun finansial. Misalnya upaya untuk lulus kuliah, mencari pekerjaan, atau mulai mencicil rumah. Selain perubahan hidup, teknologi juga turut berkontribusi terhadap kesehatan mental generasi muda. Salah satunya adalah penggunaan media sosial. Media sosial seakan menciptakan gaya hidup ideal yang sebenarnya tidak seindah kenyataan. Hal inilah yang menciptakan tekanan dan beban pikiran pada generasi muda. (Diadaptasi dari https://www.cigna.co.id)"
      },
      {
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 7",
        "prompt": "Lawan kata rentan pada paragraf 2 adalah ....",
        "options": [
          "mudah",
          "rawan",
          "sulit",
          "kuat",
          "kokoh"
        ],
        "answer": 2,
        "explanation": "",
        "passage": "Sehat sering kali dipersepsikan dari segi fisik saja. Padahal, sehat juga berarti tentang kesehatan jiwa. Sayangnya, persoalan kesehatan jiwa masih dianggap kalah penting dibandingkan kesehatan fisik. Padahal, saat ini sudah ada asuransi kesehatan yang [....] perlindungan terkait kesehatan mental. WHO menyebutkan bahwa anak muda alias generasi milenial saat ini lebih rentan terkena gangguan mental. Terlebih masa muda merupakan waktu di mana banyak perubahan dan penyesuaian terjadi baik secara psikologis, emosional, maupun finansial. Misalnya upaya untuk lulus kuliah, mencari pekerjaan, atau mulai mencicil rumah. Selain perubahan hidup, teknologi juga turut berkontribusi terhadap kesehatan mental generasi muda. Salah satunya adalah penggunaan media sosial. Media sosial seakan menciptakan gaya hidup ideal yang sebenarnya tidak seindah kenyataan. Hal inilah yang menciptakan tekanan dan beban pikiran pada generasi muda. (Diadaptasi dari https://www.cigna.co.id)"
      },
      {
        "prompt": "Topik yang dibahas dalam bacaan di atas adalah....",
        "options": [
          "Persepsi terhadap sehat.",
          "Anggapan terhadap kesehatan jiwa.",
          "Generasi muda rentan terhadap gangguan mental.",
          "Faktor-faktor penyebab gangguan mental pada generasi muda.",
          "Pengaruh teknologi terhadap gangguan mental. Teks berikut digunakan untuk menjawab soal nomor 9 s.d. 11. Kebakaran hutan dan lahan yang terjadi di Sumatra telah menimbulkan dampak kesehatan terhadap warga. Penyakit infeksi saluran pernapasan akut (ISPA) menyerang ratusan ribu warga di daerah yang terdampak. Di Sumatra Selatan, jumlah penderita ISPA mencapai 274.502 orang selama periode Januari— Juni 2019. Jumlah penderita ISPA paling banyak berada di Kota Palembang. Sejak awal tahun, ada 80.162 orang yang terkena ISPA. Selanjutnya, disusul oleh Banyuasi dengan penderita ISPA sebanyak 36.871 orang, Muara Enim sejumlah 35. 405 orang, Musi Banyuasi 21.871 orang, dan Ogan Komering Ilir 13.292 orang. Dampak kesehatan akibat kebakaran hutan dan lahan ini sudah terjadi sejak bencana menimpa beberapa tahun lalu. Jika pengendalian kebakaran hutan dan lahan tidak berjalan maksimal, dalam jangka panjang diprediksi akan terjadi kematian 36 ribu jiwa per tahun akibat ISPA selama 2020 hingga 2030. Karena itu, pemerintah daerah harus bekerja sama dengan pemerintah pusat untuk mengatasi masalah ini. (Diadaptasi dari https://www.republika.co.id)"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 8",
        "passage": "Sehat sering kali dipersepsikan dari segi fisik saja. Padahal, sehat juga berarti tentang kesehatan jiwa. Sayangnya, persoalan kesehatan jiwa masih dianggap kalah penting dibandingkan kesehatan fisik. Padahal, saat ini sudah ada asuransi kesehatan yang [....] perlindungan terkait kesehatan mental. WHO menyebutkan bahwa anak muda alias generasi milenial saat ini lebih rentan terkena gangguan mental. Terlebih masa muda merupakan waktu di mana banyak perubahan dan penyesuaian terjadi baik secara psikologis, emosional, maupun finansial. Misalnya upaya untuk lulus kuliah, mencari pekerjaan, atau mulai mencicil rumah. Selain perubahan hidup, teknologi juga turut berkontribusi terhadap kesehatan mental generasi muda. Salah satunya adalah penggunaan media sosial. Media sosial seakan menciptakan gaya hidup ideal yang sebenarnya tidak seindah kenyataan. Hal inilah yang menciptakan tekanan dan beban pikiran pada generasi muda. (Diadaptasi dari https://www.cigna.co.id)"
      },
      {
        "prompt": "Apakah tujuan penulis dalam tajuk tersebut?",
        "options": [
          "m e n g g a m b a r k a n k o n d i s i a k i b at kebakaran hutan dan lahan di Indonesia.",
          "meyakinkan pembaca bahwa kebakaran hutan memberikan dampak yang buruk bagi kesehatan masyarakat.",
          "memaparkan dampak kesehatan yang ditimbulkan dari kebakaran hutan dan lahan di Sumatra.",
          "memberikan gambaran hal yang akan terjadi jika kebakaran hutan tidak dapat diatasi.",
          "mengajak pemerintah untuk saling bekerja sama mengatasi masalah kebakaran hutan."
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 9",
        "passage": "Kebakaran hutan dan lahan yang terjadi di Sumatra telah menimbulkan dampak kesehatan terhadap warga. Penyakit infeksi saluran pernapasan akut (ISPA) menyerang ratusan ribu warga di daerah yang terdampak. Di Sumatra Selatan, jumlah penderita ISPA mencapai 274.502 orang selama periode Januari— Juni 2019. Jumlah penderita ISPA paling banyak berada di Kota Palembang. Sejak awal tahun, ada 80.162 orang yang terkena ISPA. Selanjutnya, disusul oleh Banyuasi dengan penderita ISPA sebanyak 36.871 orang, Muara Enim sejumlah 35. 405 orang, Musi Banyuasi 21.871 orang, dan Ogan Komering Ilir 13.292 orang. Dampak kesehatan akibat kebakaran hutan dan lahan ini sudah terjadi sejak bencana menimpa beberapa tahun lalu. Jika pengendalian kebakaran hutan dan lahan tidak berjalan maksimal, dalam jangka panjang diprediksi akan terjadi kematian 36 ribu jiwa per tahun akibat ISPA selama 2020 hingga 2030. Karena itu, pemerintah daerah harus bekerja sama dengan pemerintah pusat untuk mengatasi masalah ini. (Diadaptasi dari https://www.republika.co.id)"
      },
      {
        "prompt": "Siapakah pihak yang dituju oleh penulis dalam tajuk tersebut?",
        "options": [
          "masyarakat yang menjadi korban kebakaran hutan.",
          "penderita ISPA akibat kebakaran hutan.",
          "pemerintah daerah.",
          "pemerintah pusat.",
          "pemerintah daerah dan pemerintah pusat."
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 10",
        "passage": "Kebakaran hutan dan lahan yang terjadi di Sumatra telah menimbulkan dampak kesehatan terhadap warga. Penyakit infeksi saluran pernapasan akut (ISPA) menyerang ratusan ribu warga di daerah yang terdampak. Di Sumatra Selatan, jumlah penderita ISPA mencapai 274.502 orang selama periode Januari— Juni 2019. Jumlah penderita ISPA paling banyak berada di Kota Palembang. Sejak awal tahun, ada 80.162 orang yang terkena ISPA. Selanjutnya, disusul oleh Banyuasi dengan penderita ISPA sebanyak 36.871 orang, Muara Enim sejumlah 35. 405 orang, Musi Banyuasi 21.871 orang, dan Ogan Komering Ilir 13.292 orang. Dampak kesehatan akibat kebakaran hutan dan lahan ini sudah terjadi sejak bencana menimpa beberapa tahun lalu. Jika pengendalian kebakaran hutan dan lahan tidak berjalan maksimal, dalam jangka panjang diprediksi akan terjadi kematian 36 ribu jiwa per tahun akibat ISPA selama 2020 hingga 2030. Karena itu, pemerintah daerah harus bekerja sama dengan pemerintah pusat untuk mengatasi masalah ini. (Diadaptasi dari https://www.republika.co.id)"
      },
      {
        "prompt": "Apa fungsi paragraf 2?",
        "options": [
          "menjelaskan akibat dari masalah yang dibahas dalam paragraf 1.",
          "menunjukkan kondisi yang sama dengan masalah yang dibahas dalam paragraf 1.",
          "menginformasikan data mengenai masalah yang dibahas di paragraf 1.",
          "untuk membuktikan pendapat penulis yang telah diungkapkan dalam paragraf 1.",
          "menjabarkan akar permasalahan dari masalah kebaran hutan dan lahan. Teks berikut digunakan untuk mengerjakan soal nomor 12 s.d. 18. (1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 11",
        "passage": "Kebakaran hutan dan lahan yang terjadi di Sumatra telah menimbulkan dampak kesehatan terhadap warga. Penyakit infeksi saluran pernapasan akut (ISPA) menyerang ratusan ribu warga di daerah yang terdampak. Di Sumatra Selatan, jumlah penderita ISPA mencapai 274.502 orang selama periode Januari— Juni 2019. Jumlah penderita ISPA paling banyak berada di Kota Palembang. Sejak awal tahun, ada 80.162 orang yang terkena ISPA. Selanjutnya, disusul oleh Banyuasi dengan penderita ISPA sebanyak 36.871 orang, Muara Enim sejumlah 35. 405 orang, Musi Banyuasi 21.871 orang, dan Ogan Komering Ilir 13.292 orang. Dampak kesehatan akibat kebakaran hutan dan lahan ini sudah terjadi sejak bencana menimpa beberapa tahun lalu. Jika pengendalian kebakaran hutan dan lahan tidak berjalan maksimal, dalam jangka panjang diprediksi akan terjadi kematian 36 ribu jiwa per tahun akibat ISPA selama 2020 hingga 2030. Karena itu, pemerintah daerah harus bekerja sama dengan pemerintah pusat untuk mengatasi masalah ini. (Diadaptasi dari https://www.republika.co.id)"
      },
      {
        "prompt": "Kata indikasinya pada kalimat 7 harus diperbaiki menjadi ....",
        "options": [
          "mengindikasi",
          "mengindikasikan",
          "diindikasi",
          "diindikasikan",
          "terindikasi"
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 12",
        "passage": "(1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kalimat yang tidak diperlukan dalam teks tersebut adalah ....",
        "options": [
          "kalimat 3",
          "kalimat 4",
          "kalimat 6",
          "kalimat 7",
          "kalimat 8"
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 13",
        "passage": "(1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Manakah hasil penggabungan yang tepat untuk kalimat 1 dan 2?",
        "options": [
          "Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace untuk difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok.",
          "Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace dan pengawasan itu difokuskan pada alat- alat kesehatan alias alkes dan kebutuhan pokok.",
          "Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace dengan cara difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok.",
          "Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace yang difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok.",
          "Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace juga difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 14",
        "passage": "(1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kata yang tepat untuk mengisi bagian yang rumpang pada kalimat 6 adalah ....",
        "options": [
          "menghukum",
          "menganalisis",
          "menjaring",
          "mendata",
          "menangkap"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 15",
        "passage": "(1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kalimat 8 dalam teks tersebut tidak efektif. Perbaikan yang tepat adalah ....",
        "options": [
          "mengganti kata sementara itu dengan namun.",
          "menghilangkan kata untuk.",
          "mengganti kata dijual dengan di jual.",
          "penulisan singkatan HET seharusnya Het.",
          "menambahkan tanda koma sebelum kata masker."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 16",
        "passage": "(1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Kalimat yang tepat untuk ditambahkan pada paragraf 3 adalah ....",
        "options": [
          "K e m e n d a g p u n m e n g a n t i s i p a s i pelanggaran dengan meminta operator niaga taat aturan.",
          "Setiap pelaku niaga yang tidak taat aturan akan ditindak tegas.",
          "Secara total, terdapat 132 akun pedagang daring yang diberi sanksi.",
          "Sanksi yang diberikan adalah penutupan akun dan penghilangan tautan dari aplikasi daring.",
          "Produk makanan yang dikemas ulang (repacking) dan daging beku yang dijual melalui lokapasar juga turut diawasi."
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 17",
        "passage": "(1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "prompt": "Hasil rekonstruksi kalimat yang semakna dengan kalimat 4 adalah ....",
        "options": [
          "P e m e r i n t a h i n g i n m e m a s t i k a n masyarakat di tengah pandemi untuk tidak melakukan kecurangan.",
          "Tidak adanya oknum di tengah pandemi ingin dipastikan pemerintah untuk tidak melakukan kecurangan.",
          "Di tengah pandemi, pemerintah ingin memastikan tidak ada masyarakat yang mencurangi oknum.",
          "Tidak adanya oknum yang mencurangi masyarakat di tengah pandemi ingin dipastikan oleh pemerintah.",
          "Di tengah pandemi, oknum mencurangi masyarakat sehingga ingin dipastikan oleh pemerintah. Teks berikut digunakan untuk mengerjakan soal nomor 19 dan 20. Mengonsumsi Buah yang Benar dan Sehat"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 18",
        "passage": "(1) Kementerian Perdagangan semakin ketat mengawasi transaksi jual-beli di lokapasar alias marketplace. (2) Pengawasan itu difokuskan pada alat-alat kesehatan alias alkes dan kebutuhan pokok. (3) Berbagai jenis alkes dan kebutuhan pokok dijual di marketplace. (4) Pemerintah ingin memastikan tidak ada oknum yang mencurangi masyarakat di tengah pandemi. (5) Direktur Jenderal Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan, Veri Anggrijono, menyebut kebijakan itu sebagai bagian dari upaya pemerintah untuk melindungi masyarakat. (6) Sejauh ini, kementerian telah [....] 169 pedagang yang menjual alkes berkualitas rendah dan 143 pedagang yang menjual bahan pangan di atas harga eceran tertinggi (HET). (7) Veri mengungkapkan bahwa produk kesehatan yang indikasinya dijual dengan harga tinggi atau berkualitas rendah, antara lain, hand sanitizar dan masker. (8) Sementara itu, untuk produk pangan yang dijual di atas HET adalah gula kristal putih atau GKP, minyak goreng, dan bawang putih. (Diadaptasi dari harian Jawa Pos)"
      },
      {
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 22",
        "prompt": "Mengapa Amar memanggil kakek dan neneknya dengan nama Yazic dan Yazici?",
        "options": [
          "Karena nama tersebut diambil dari nama seorang lelaki pandai yang berhati mulia.",
          "K a r e n a k a k e k d a n n e n e k A m a r memintanya untuk memanggil mereka dengan nama itu.",
          "Karena Yaz dan Yazici berarti pasangan yang menulis lagu dan menyanyikannya.",
          "Karena Yaz dan Yazici adalah nama asli dari kakek dan nenek Amar.",
          "Karena Amar sangat menyukai nama itu. Nene sebagai Yazic dan Yazici. Artinya, pasangan yang seorang pangeran. memanggil mereka dengan sebutan itu karena dalam cerita itu yang amat mencintai cucu mereka. Yaz, jadi bisa dibilang kakek buyutku. Eyang amat Rambutnya telah putih semua, juga jenggot lebatnya mengajariku menunggang harimau. Eyang juga biasa. orang dan memerangi kejahatan, bukan untuk Sumber: detik.com TIDAK pada pernyataan sesuai dengan isi cerpen YA TIDAK utama, yaitu Amar. dan selalu menggeram buyutnya secara turun- atau Yazic. dilahirkan kembali setelah"
        ],
        "answer": 1,
        "explanation": "",
        "passage": "Harimau Terbang Anton Kurnia Namaku Amar. Aku adalah lelaki penunggang harimau. Seperti ayahku, Seperti kakek ku, Seperti kakek buyutku, Seperti ayah kakek buyutku. Harimauku gagah, belang putih-hitam. Namanya Hindu. Aku dan Hindu berteman sejak lama. Sejak aku dan dia masih kecil, hingga kini kami sama-sama remaja. Kami teman setia. Ke mana-mana nyaris selalu berdua. Hindu harimau yang gagah perkasa, tapi ia tunduk kepadaku. Kutunggangi punggungnya. Dia melompat, dia berlari, dia terbang melintasi langit. Aku menunggangi punggungnya, mencengkram rambutnya. Dia menggeram senang, aku tertawa riang. Ayahku tak punya harimau, tapi ia pandai bernyanyi. Suaranya indah sekali. Kalau Ata menyanyi—aku memanggil ayahku Ata dan ibuku Ana, dari bahasa Azeri, bahasa nenek moyang ibuku yang berasal dari Azerbaijan-orang yang halus perasaannya pasti menangis terharu dan lekas-lekas teringat kepada Tuhan yang penuh kasih. Ibuku cantik dan anggun. Dia tak pernah melarangku berteman dengan Hindu. Dia sayang sekali kepadaku. Namaku Amar. Amartya. Nama itu pemberian kakekku. Aku memanggilnya Yazic, disingkat Yaz. Kata Yaz, namaku itu diambil dari nama seorang lelaki pandai yang berhati mulia. Orang pintar yang membaktikan ilmunya untuk kesejahteraan orang banyak, orang-orang miskin yang terpinggirkan. Aku mencintai Yaz yang mencintaiku. Yaz pandai mengarang cerita. Dia seorang penulis terkenal. Dia berjanji akan menuliskan sebuah cerita indah untukku. Aku juga mencintai Yazici, istri Yaz, nenekku yang kupanggil Yazi dan amat mencintaiku. Yazi perempuan cantik dan penuh cinta. Cinta Yazi membuat semua orang bahagia. Ada sebuah cerita rakyat di Lankaran, kampung halaman Ana-ku di Azerbaijan, tentang sebutan Yazic dan Yazici. Kisah ini tentang seorang pangeran kecil yang dilahirkan kembali setelah dibunuh. Ia sudah hampir terlahir ke dunia dengan selamat sebagai seorang putra raja. Tapi kemudian, orang-orang jahat membunuh kedua orang tuanya dan bayi yang hampir lahir itu karena mereka menginginkan takhta kekuasaan. Ajaibnya, si bayi tidak tewas. Mereka mengira telah membunuhnya, tapi setelah mereka meninggalkan ketiga jasad itu, si bayi ternyata masih hidup. Atas kuasa Tuhan, secara ajaib si bayi mampu merayap sendirian ke rumah kakek dan neneknya. Baba dan Nene si bayi-sebutan umum untuk kakek dan nenek dalam bahasa Azeri-merawatnya dengan penuh kasih sayang. Setiap hari si Baba menulis sebuah lagu dan si Nene menyanyikannya agar sang pangeran kecil tidak menangis. Setiap hari terciptalah sebuah lagu. Ditulis oleh si Baba dengan penuh cinta dan dinyanyikan oleh si Nene dengan penuh kasih sayang. Mendengar lagu itu, si bayi menjadi tenang dan tak menangis. Mereka tak boleh membiarkan sang bayi menangis. Sebab, jika bayi itu sampai menangis, orang-orang akan mengetahui keberadaan bayi itu, sehingga orang-orang jahat pasti akan menangkapnya dan membunuhnya. Mereka terus melakukan hal itu sampai sang pangeran berumur 19 tahun dan telah siap merebut kembali takhta kerajaan yang menjadi haknya. Akhirnya, sang pangeran berhasil merebut takhta yang memang haknya dari orang-orang jahat dan kemudian menjadi raja yang adil dan bijaksana sehingga dicintai oleh rakyatnya. Orang-orang menyebut sang Baba dan sang Nene sebagai Yazic dan Yazici. Artinya, pasangan yang menulis lagu dan menyanyikannya untuk membesarkan seorang pangeran. Yazi dan Yaz menyukai cerita itu dan memintaku memanggil mereka dengan sebutan itu karena mereka amat mencintaiku seperti kakek dan nenek dalam cerita itu yang amat mencintai cucu mereka. Aku juga punya Eyang. Eyang adalah kakek Yaz, jadi bisa dibilang kakek buyutku. Eyang amat bijaksana dan banyak ilmunya. Wajahnya teduh. Rambutnya telah putih semua, juga jenggot lebatnya menyambung dengan cambangnya. Eyanglah yang mengajariku menunggang harimau. Eyang juga mengajariku berbagai ilmu kepandaian yang luar biasa. Kata Eyang, ilmu harus diamalkan untuk menolong orang dan memerangi kejahatan, bukan untuk disombong-sombongkan dan mencari keuntungan."
      },
      {
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 23",
        "prompt": "Topik yang tepat untuk isi cerita di atas adalah...",
        "options": [
          "Sebuah keluarga yang saling menyayangi.",
          "Seorang anak yang bersahabat dengan harimau.",
          "Keluarga yang memiliki nama panggilan unik.",
          "Seorang kakek yang sangat menyayangi cucunya.",
          "Kehidupan sebuah keluarga seorang penulis. Teks berikut digunakan untuk mengerjakan soal"
        ],
        "answer": 0,
        "explanation": "",
        "passage": "Harimau Terbang Anton Kurnia Namaku Amar. Aku adalah lelaki penunggang harimau. Seperti ayahku, Seperti kakek ku, Seperti kakek buyutku, Seperti ayah kakek buyutku. Harimauku gagah, belang putih-hitam. Namanya Hindu. Aku dan Hindu berteman sejak lama. Sejak aku dan dia masih kecil, hingga kini kami sama-sama remaja. Kami teman setia. Ke mana-mana nyaris selalu berdua. Hindu harimau yang gagah perkasa, tapi ia tunduk kepadaku. Kutunggangi punggungnya. Dia melompat, dia berlari, dia terbang melintasi langit. Aku menunggangi punggungnya, mencengkram rambutnya. Dia menggeram senang, aku tertawa riang. Ayahku tak punya harimau, tapi ia pandai bernyanyi. Suaranya indah sekali. Kalau Ata menyanyi—aku memanggil ayahku Ata dan ibuku Ana, dari bahasa Azeri, bahasa nenek moyang ibuku yang berasal dari Azerbaijan-orang yang halus perasaannya pasti menangis terharu dan lekas-lekas teringat kepada Tuhan yang penuh kasih. Ibuku cantik dan anggun. Dia tak pernah melarangku berteman dengan Hindu. Dia sayang sekali kepadaku. Namaku Amar. Amartya. Nama itu pemberian kakekku. Aku memanggilnya Yazic, disingkat Yaz. Kata Yaz, namaku itu diambil dari nama seorang lelaki pandai yang berhati mulia. Orang pintar yang membaktikan ilmunya untuk kesejahteraan orang banyak, orang-orang miskin yang terpinggirkan. Aku mencintai Yaz yang mencintaiku. Yaz pandai mengarang cerita. Dia seorang penulis terkenal. Dia berjanji akan menuliskan sebuah cerita indah untukku. Aku juga mencintai Yazici, istri Yaz, nenekku yang kupanggil Yazi dan amat mencintaiku. Yazi perempuan cantik dan penuh cinta. Cinta Yazi membuat semua orang bahagia. Ada sebuah cerita rakyat di Lankaran, kampung halaman Ana-ku di Azerbaijan, tentang sebutan Yazic dan Yazici. Kisah ini tentang seorang pangeran kecil yang dilahirkan kembali setelah dibunuh. Ia sudah hampir terlahir ke dunia dengan selamat sebagai seorang putra raja. Tapi kemudian, orang-orang jahat membunuh kedua orang tuanya dan bayi yang hampir lahir itu karena mereka menginginkan takhta kekuasaan. Ajaibnya, si bayi tidak tewas. Mereka mengira telah membunuhnya, tapi setelah mereka meninggalkan ketiga jasad itu, si bayi ternyata masih hidup. Atas kuasa Tuhan, secara ajaib si bayi mampu merayap sendirian ke rumah kakek dan neneknya. Baba dan Nene si bayi-sebutan umum untuk kakek dan nenek dalam bahasa Azeri-merawatnya dengan penuh kasih sayang. Setiap hari si Baba menulis sebuah lagu dan si Nene menyanyikannya agar sang pangeran kecil tidak menangis. Setiap hari terciptalah sebuah lagu. Ditulis oleh si Baba dengan penuh cinta dan dinyanyikan oleh si Nene dengan penuh kasih sayang. Mendengar lagu itu, si bayi menjadi tenang dan tak menangis. Mereka tak boleh membiarkan sang bayi menangis. Sebab, jika bayi itu sampai menangis, orang-orang akan mengetahui keberadaan bayi itu, sehingga orang-orang jahat pasti akan menangkapnya dan membunuhnya. Mereka terus melakukan hal itu sampai sang pangeran berumur 19 tahun dan telah siap merebut kembali takhta kerajaan yang menjadi haknya. Akhirnya, sang pangeran berhasil merebut takhta yang memang haknya dari orang-orang jahat dan kemudian menjadi raja yang adil dan bijaksana sehingga dicintai oleh rakyatnya. Orang-orang menyebut sang Baba dan sang Nene sebagai Yazic dan Yazici. Artinya, pasangan yang menulis lagu dan menyanyikannya untuk membesarkan seorang pangeran. Yazi dan Yaz menyukai cerita itu dan memintaku memanggil mereka dengan sebutan itu karena mereka amat mencintaiku seperti kakek dan nenek dalam cerita itu yang amat mencintai cucu mereka. Aku juga punya Eyang. Eyang adalah kakek Yaz, jadi bisa dibilang kakek buyutku. Eyang amat bijaksana dan banyak ilmunya. Wajahnya teduh. Rambutnya telah putih semua, juga jenggot lebatnya menyambung dengan cambangnya. Eyanglah yang mengajariku menunggang harimau. Eyang juga mengajariku berbagai ilmu kepandaian yang luar biasa. Kata Eyang, ilmu harus diamalkan untuk menolong orang dan memerangi kejahatan, bukan untuk disombong-sombongkan dan mencari keuntungan."
      },
      {
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 25",
        "prompt": "Skala rata-rata keinginan masyarakat DKI Jakarta untuk bertanggung jawab pada masalah sampah sebesar 7,6 dari 10 menunjukkan bahwa ....",
        "options": [
          "Masyarakat Jakarta telah sadar akan dampak yang ditimbulkan dari menumpuknya sampah.",
          "Pemerintah telah berhasil dalam memberikan edukasi masalah sampah kepada masyarakat.",
          "M a s y a ra k a t m e m b e r i d u k u n g a n penuh kepada pemerintah untuk menanggulangi permasalahan sampah di Jakarta.",
          "Permasalahan sampah di Jakarta dapat segera diselesaikan.",
          "Ada harapan untuk menuju perubahan yang lebih baik."
        ],
        "answer": 4,
        "explanation": "",
        "passage": "Infografis Sampah Jakarta: setiap hari Jakarta menghasilkan 6.270 ton sampah, setara 25 kali berat paus biru dan dapat menutupi empat lapangan sepak bola. Komposisi sampah per orang per hari: 54% organik, 15% kertas, 14% plastik, 17% kaca/logam/dll. Sebanyak 79% sampah diolah di TPST Bantargebang dan 21% didaur ulang atau tidak terangkut. Sebanyak 65% masyarakat membayar retribusi sampah lebih dari Rp50.000 per bulan; 55% masyarakat tidak memahami ke mana sampah akhirnya dibuang. Dalam pemilahan, 98% memilih kantong kresek dan 2% recycle. Skala rata-rata keinginan masyarakat DKI Jakarta untuk bertanggung jawab atas masalah sampah adalah 7,6 dari 10; ada harapan apabila masyarakat mengelola sampahnya sendiri. Ajakan: mari bersama-sama wujudkan Indonesia Bebas Sampah 2020."
      },
      {
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 26",
        "prompt": "Tujuan penulisan infografis di atas adalah ....",
        "options": [
          "Menggambarkan kondisi produksi sampah harian di Jakarta.",
          "M e n g a j a k m a s y a r a k a t u n t u k mewujudkan Indonesia bebas sampah.",
          "Menunjukkan keprihatinan penulis pada kondisi sampah di Jakarta.",
          "Menjelaskan jenis sampah yang paling banyak dihasilkan oleh masyarakat Jakarta.",
          "Mengimbau pemerintah setempat untuk segera melakukan penanggulangan masalah sampah. Teks berikut digunakan untuk mengerjakan soal nomor 27 s.d. 30. Berenang merupakan salah satu olahraga yang cukup populer dan diminati, terlebih manfaat olahraga renang juga cukup banyak bagi kesehatan tubuh dan mental. Salah satu manfaat berenang adalah melatih otot tubuh hingga menghilangkan stres, dan masih banyak lagi. Nah, bagi Anda yang gemar berenang namun belum mengetahui apa manfaat berenang, yuk simak artikel berikut ini. Mengenal Olahraga Renang Renang merupakan salah satu cabang olahraga akuatik, di mana kecepatan gerakan kaki dan tangan menjadi kunci utamanya agar tubuh tetap mengapung. Manfaat berenang cukup beragam, hingga olahraga ini menjadi salah satu olahraga populer di seluruh dunia. Menariknya, olahraga ini dapat dilakukan oleh semua usia, bahkan mulai dari bayi. Anda pasti sering melihat seorang bayi sudah berlatih renang bukan? Berenang juga termasuk olahraga air yang cukup menyegarkan, sehingga sangat cocok dilakukan di musim panas. Salah satu manfaat renang bagi tubuh adalah meningkatkan metabolisme, sehingga membantu tubuh membakar kalori lebih banyak. Sehingga, olahraga ini juga dapat menjadi pilihan bagi Anda yang sedang dalam proses menurunkan berat badan. Manfaat Berenang Bagi Tubuh dan Mental Selain meningkatkan metabolisme, renang diketahui dapat membantu memperbaiki masalah postur tubuh sekaligus melatih ketahanan otot. Namun, tidak hanya sampai disitu, manfaat berenang adalah hal yang tak boleh terlewatkan, karena bukan hanya untuk kesehatan tubuh saja, tetapi juga mental. Pasalnya, renang juga berguna sebagai pengalihan dari stres. Untuk manfaat renang selengkapnya akan dibahas berikut ini."
        ],
        "answer": 1,
        "explanation": "",
        "passage": "Infografis Sampah Jakarta: setiap hari Jakarta menghasilkan 6.270 ton sampah, setara 25 kali berat paus biru dan dapat menutupi empat lapangan sepak bola. Komposisi sampah per orang per hari: 54% organik, 15% kertas, 14% plastik, 17% kaca/logam/dll. Sebanyak 79% sampah diolah di TPST Bantargebang dan 21% didaur ulang atau tidak terangkut. Sebanyak 65% masyarakat membayar retribusi sampah lebih dari Rp50.000 per bulan; 55% masyarakat tidak memahami ke mana sampah akhirnya dibuang. Dalam pemilahan, 98% memilih kantong kresek dan 2% recycle. Skala rata-rata keinginan masyarakat DKI Jakarta untuk bertanggung jawab atas masalah sampah adalah 7,6 dari 10; ada harapan apabila masyarakat mengelola sampahnya sendiri. Ajakan: mari bersama-sama wujudkan Indonesia Bebas Sampah 2020."
      },
      {
        "prompt": "Mengapa orang yang sedang menurunkan berat badan disarank an untuk rutin berolahraga renang?",
        "options": [
          "Karena berenang selama 1 jam dapat membakar lebih dari 700 kalori.",
          "Karena renang dapat membuat tubuh menjadi bugar.",
          "Karena renang dapat meningkatkan kualitas tidur.",
          "Karena renang dapat mengurangi jaringan lemak.",
          "Karena renang dapat membangun massa otot."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 29",
        "passage": "Berenang merupakan salah satu olahraga yang cukup populer dan diminati, terlebih manfaat olahraga renang juga cukup banyak bagi kesehatan tubuh dan mental. Salah satu manfaat berenang adalah melatih otot tubuh hingga menghilangkan stres, dan masih banyak lagi. Nah, bagi Anda yang gemar berenang namun belum mengetahui apa manfaat berenang, yuk simak artikel berikut ini. Mengenal Olahraga Renang Renang merupakan salah satu cabang olahraga akuatik, di mana kecepatan gerakan kaki dan tangan menjadi kunci utamanya agar tubuh tetap mengapung. Manfaat berenang cukup beragam, hingga olahraga ini menjadi salah satu olahraga populer di seluruh dunia. Menariknya, olahraga ini dapat dilakukan oleh semua usia, bahkan mulai dari bayi. Anda pasti sering melihat seorang bayi sudah berlatih renang bukan? Berenang juga termasuk olahraga air yang cukup menyegarkan, sehingga sangat cocok dilakukan di musim panas. Salah satu manfaat renang bagi tubuh adalah meningkatkan metabolisme, sehingga membantu tubuh membakar kalori lebih banyak. Sehingga, olahraga ini juga dapat menjadi pilihan bagi Anda yang sedang dalam proses menurunkan berat badan. Manfaat Berenang Bagi Tubuh dan Mental Selain meningkatkan metabolisme, renang diketahui dapat membantu memperbaiki masalah postur tubuh sekaligus melatih ketahanan otot. Namun, tidak hanya sampai disitu, manfaat berenang adalah hal yang tak boleh terlewatkan, karena bukan hanya untuk kesehatan tubuh saja, tetapi juga mental. Pasalnya, renang juga berguna sebagai pengalihan dari stres. Untuk manfaat renang selengkapnya akan dibahas berikut ini. 1. Membangun Massa Otot Manfaat renang yang pertama adalah membangun massa otot, hal ini karena dalam gerakan renang, hampir seluruh otot tubuh bergerak melawan tekanan air. Dari situlah, kekuatan dan kelenturan massa otot tubuh terlatih. Renang juga baik dilakukan untuk mengecilkan betis dan membuatnya lebih kencang. 2. Menurunkan Berat Badan Selanjutnya, manfaat berenang adalah menurunkan berat badan. Diketahui bahwa berenang selama satu jam mampu membakar sekitar 400–700 kalori, tergantung pada intensitas renang yang dilakukan. Nah, bagi Anda yang sedang dalam masa diet dan ingin menurunkan berat badan lebih cepat, maka bisa menjadikan renang sebagai pilihan olahraga rutin. Selain itu, manfaat berenang bagi tubuh adalah mengurangi jaringan lemak di perut sehingga dapat membantu mengecilkan perut. 3. Kesehatan Jantung dan Paru-paru Meski tidak seberat ketika Anda berlari atau senam aerobik, namun manfaat berenang adalah setara dengan olahraga kardio lainnya. Jenis olahraga ini akan membantu melancarkan aliran oksigen dan darah sehingga baik untuk kesehatan jantung dan paru-paru. Hal tersebut didukung oleh sebuah penelitian yang menunjukkan bahwa perenang cenderung mempunyai paru-paru lebih sehat dibandingkan atlet lain. 4. Mengendalikan Stres Tidak hanya untuk kebugaran jasmani saja, tetapi yang dapat Anda peroleh dari manfaat berenang adalah kesehatan mental. Pasalnya, berenang terbukti mampu memperbaiki suasana hati serta menurunkan risiko stres dan depresi. Selain itu, manfaat renang juga dapat memperlambat demensia hingga penurunan fungsi berpikir. Bagi pengidap gangguan kecemasan dan depresi, renang diketahui dapat membantu mengurangi gejala stres dan membuat pikiran lebih tenang jika dilakukan secara rutin. 5. Mengatasi Saraf Kejepit Saraf kejepit merupakan kondisi yang cukup mengganggu dan dapat menghambat aktivitas Anda sehari-hari. Akibatnya, pengidap saraf kejepit tidak bisa banyak bergerak dan lebih sering beraktivitas di tempat tidur, di mana hal ini justru dapat melemahkan otot. Nah, salah satu manfaat berenang adalah untuk mengatasi saraf kejepit. Gerakan dalam renang dapat membuat tulang belakang dan otot-otot punggung lebih rileks. Anda dapat berkonsultasi dengan pelatih atau dokter guna mendapatkan saran mengenai gaya berenang yang tepat. 6. Mengurangi Nyeri Sendi Renang termasuk olahraga yang dianjurkan bagi pengidap arthritis, karena olahraga ini dapat mengurangi rasa nyeri akibat peradangan sendi. Dalam penelitian lain juga ditemukan bahwa pengidap osteoporosis yang berenang dengan rutin mengalami penurunan nyeri sendi. 7. Mengatasi Insomnia Renang termasuk salah satu jenis olahraga tersebut dapat menjadikan tubuh lebih bugar dan membuat tidur lebih nyenyak, sehingga cocok untuk mengatasi insomnia. Rutin berenang akan meningkatkan kualitas tidur seseorang. Hal tersebut karena, berenang dapat mengurangi stres yang sering kali dapat menyebabkan insomnia. 8. Baik bagi Penderita Asma Selanjutnya, manfaat berenang adalah meningkatkan kapasitas paru-paru dan melatih mengontrol pernapasan. Dengan begitu, olahraga ini sangat baik bila dilakukan secara rutin oleh penderita asma untuk melatih pernapasan. Namun, hal ini perlu konsultasi lebih lanjut dengan dokter, pasalnya beberapa studi menyebutkan bawah kolam renang yang mengandung kaporit justru dapat memicu asma. Seperti yang sudah dijelaskan, manfaat berenang adalah hal yang sangat sayang dilewatkan. Karena itu, tidak ada salahnya Anda rutin melakukan olahraga renang 2–3 kali seminggu. Rutin berenang akan membantu Anda menjaga kesehatan, terlebih melatih otot yang dapat melemah seiring berjalannya usia. Selain berolahraga, menjaga kesehatan juga dapat dimaksimalkan dengan rutin melakukan medical check up. Sumber: siloamhospital.com"
      },
      {
        "prompt": "Tujuan yang ingin disampaikan penulis melalui bacaan di atas adalah ....",
        "options": [
          "Menjelaskan pentingnya berenang secara rutin bagi orang-orang yang memiliki masalah kesehatan.",
          "Menguraikan hubungan antara olahraga renang dengan pentingnya menjaga kesehatan tubuh. atau TIDAK SETUJU pada pernyataan yang sesuai TIDAK SETUJU SETUJU seluruh dunia. sedang diet. bergerak melawan menjadi tenang dan akan membuat otot kesehatan.",
          "Mengajak pembaca untuk melakukan olahraga renang secara rutin agar kesehatan tubuh tetap terjaga.",
          "Menjelaskan berbagai manfaat yang diperoleh dari rutin melakukan olahraga renang.",
          "Menjelaskan berbagai penyakit yang dapat disembuhkan dengan melakukan renang."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 30",
        "passage": "Berenang merupakan salah satu olahraga yang cukup populer dan diminati, terlebih manfaat olahraga renang juga cukup banyak bagi kesehatan tubuh dan mental. Salah satu manfaat berenang adalah melatih otot tubuh hingga menghilangkan stres, dan masih banyak lagi. Nah, bagi Anda yang gemar berenang namun belum mengetahui apa manfaat berenang, yuk simak artikel berikut ini. Mengenal Olahraga Renang Renang merupakan salah satu cabang olahraga akuatik, di mana kecepatan gerakan kaki dan tangan menjadi kunci utamanya agar tubuh tetap mengapung. Manfaat berenang cukup beragam, hingga olahraga ini menjadi salah satu olahraga populer di seluruh dunia. Menariknya, olahraga ini dapat dilakukan oleh semua usia, bahkan mulai dari bayi. Anda pasti sering melihat seorang bayi sudah berlatih renang bukan? Berenang juga termasuk olahraga air yang cukup menyegarkan, sehingga sangat cocok dilakukan di musim panas. Salah satu manfaat renang bagi tubuh adalah meningkatkan metabolisme, sehingga membantu tubuh membakar kalori lebih banyak. Sehingga, olahraga ini juga dapat menjadi pilihan bagi Anda yang sedang dalam proses menurunkan berat badan. Manfaat Berenang Bagi Tubuh dan Mental Selain meningkatkan metabolisme, renang diketahui dapat membantu memperbaiki masalah postur tubuh sekaligus melatih ketahanan otot. Namun, tidak hanya sampai disitu, manfaat berenang adalah hal yang tak boleh terlewatkan, karena bukan hanya untuk kesehatan tubuh saja, tetapi juga mental. Pasalnya, renang juga berguna sebagai pengalihan dari stres. Untuk manfaat renang selengkapnya akan dibahas berikut ini. 1. Membangun Massa Otot Manfaat renang yang pertama adalah membangun massa otot, hal ini karena dalam gerakan renang, hampir seluruh otot tubuh bergerak melawan tekanan air. Dari situlah, kekuatan dan kelenturan massa otot tubuh terlatih. Renang juga baik dilakukan untuk mengecilkan betis dan membuatnya lebih kencang. 2. Menurunkan Berat Badan Selanjutnya, manfaat berenang adalah menurunkan berat badan. Diketahui bahwa berenang selama satu jam mampu membakar sekitar 400–700 kalori, tergantung pada intensitas renang yang dilakukan. Nah, bagi Anda yang sedang dalam masa diet dan ingin menurunkan berat badan lebih cepat, maka bisa menjadikan renang sebagai pilihan olahraga rutin. Selain itu, manfaat berenang bagi tubuh adalah mengurangi jaringan lemak di perut sehingga dapat membantu mengecilkan perut. 3. Kesehatan Jantung dan Paru-paru Meski tidak seberat ketika Anda berlari atau senam aerobik, namun manfaat berenang adalah setara dengan olahraga kardio lainnya. Jenis olahraga ini akan membantu melancarkan aliran oksigen dan darah sehingga baik untuk kesehatan jantung dan paru-paru. Hal tersebut didukung oleh sebuah penelitian yang menunjukkan bahwa perenang cenderung mempunyai paru-paru lebih sehat dibandingkan atlet lain. 4. Mengendalikan Stres Tidak hanya untuk kebugaran jasmani saja, tetapi yang dapat Anda peroleh dari manfaat berenang adalah kesehatan mental. Pasalnya, berenang terbukti mampu memperbaiki suasana hati serta menurunkan risiko stres dan depresi. Selain itu, manfaat renang juga dapat memperlambat demensia hingga penurunan fungsi berpikir. Bagi pengidap gangguan kecemasan dan depresi, renang diketahui dapat membantu mengurangi gejala stres dan membuat pikiran lebih tenang jika dilakukan secara rutin. 5. Mengatasi Saraf Kejepit Saraf kejepit merupakan kondisi yang cukup mengganggu dan dapat menghambat aktivitas Anda sehari-hari. Akibatnya, pengidap saraf kejepit tidak bisa banyak bergerak dan lebih sering beraktivitas di tempat tidur, di mana hal ini justru dapat melemahkan otot. Nah, salah satu manfaat berenang adalah untuk mengatasi saraf kejepit. Gerakan dalam renang dapat membuat tulang belakang dan otot-otot punggung lebih rileks. Anda dapat berkonsultasi dengan pelatih atau dokter guna mendapatkan saran mengenai gaya berenang yang tepat. 6. Mengurangi Nyeri Sendi Renang termasuk olahraga yang dianjurkan bagi pengidap arthritis, karena olahraga ini dapat mengurangi rasa nyeri akibat peradangan sendi. Dalam penelitian lain juga ditemukan bahwa pengidap osteoporosis yang berenang dengan rutin mengalami penurunan nyeri sendi. 7. Mengatasi Insomnia Renang termasuk salah satu jenis olahraga tersebut dapat menjadikan tubuh lebih bugar dan membuat tidur lebih nyenyak, sehingga cocok untuk mengatasi insomnia. Rutin berenang akan meningkatkan kualitas tidur seseorang. Hal tersebut karena, berenang dapat mengurangi stres yang sering kali dapat menyebabkan insomnia. 8. Baik bagi Penderita Asma Selanjutnya, manfaat berenang adalah meningkatkan kapasitas paru-paru dan melatih mengontrol pernapasan. Dengan begitu, olahraga ini sangat baik bila dilakukan secara rutin oleh penderita asma untuk melatih pernapasan. Namun, hal ini perlu konsultasi lebih lanjut dengan dokter, pasalnya beberapa studi menyebutkan bawah kolam renang yang mengandung kaporit justru dapat memicu asma. Seperti yang sudah dijelaskan, manfaat berenang adalah hal yang sangat sayang dilewatkan. Karena itu, tidak ada salahnya Anda rutin melakukan olahraga renang 2–3 kali seminggu. Rutin berenang akan membantu Anda menjaga kesehatan, terlebih melatih otot yang dapat melemah seiring berjalannya usia. Selain berolahraga, menjaga kesehatan juga dapat dimaksimalkan dengan rutin melakukan medical check up. Sumber: siloamhospital.com"
      }
    ],
    "mengevaluasi bukti": [
      {
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 24",
        "prompt": "Informasi yang tidak tepat berdasarkan infografis di atas adalah ....",
        "options": [
          "Produksi sampah di Jakarta setiap hari mencapai 6.270 ton yang setara dengan 25 kali berat paus biru.",
          "Setiap hari per orang menghasilkan 54% sampah organik.",
          "Produksi sampah harian Jakarta dapat menutupi empat lapangan sepak bola. nomor 24 s.d. 26. Sumber: nawasis.org",
          "Metode pengurangan sampah dapat dilakukan dengan memilih produk kemasan yang berumur pakai pendek.",
          "Plastik, kresek, kertas, kardus, logam, dan kaca merupakan sampah yang sulit membusuk."
        ],
        "answer": 3,
        "explanation": "",
        "passage": "Infografis Sampah Jakarta: setiap hari Jakarta menghasilkan 6.270 ton sampah, setara 25 kali berat paus biru dan dapat menutupi empat lapangan sepak bola. Komposisi sampah per orang per hari: 54% organik, 15% kertas, 14% plastik, 17% kaca/logam/dll. Sebanyak 79% sampah diolah di TPST Bantargebang dan 21% didaur ulang atau tidak terangkut. Sebanyak 65% masyarakat membayar retribusi sampah lebih dari Rp50.000 per bulan; 55% masyarakat tidak memahami ke mana sampah akhirnya dibuang. Dalam pemilahan, 98% memilih kantong kresek dan 2% recycle. Skala rata-rata keinginan masyarakat DKI Jakarta untuk bertanggung jawab atas masalah sampah adalah 7,6 dari 10; ada harapan apabila masyarakat mengelola sampahnya sendiri. Ajakan: mari bersama-sama wujudkan Indonesia Bebas Sampah 2020."
      },
      {
        "prompt": "Berikut ini adalah manfaat yang dapat diperoleh dengan rutin berolahraga renang, kecuali ....",
        "options": [
          "menurunkan risiko depresi",
          "menurunkan kapasitas paru-paru",
          "mengatasi insomnia",
          "meningkatkan kebugaran tubuh",
          "membuat pikiran menjadi lebih tenang"
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Indonesia, nomor 28",
        "passage": "Berenang merupakan salah satu olahraga yang cukup populer dan diminati, terlebih manfaat olahraga renang juga cukup banyak bagi kesehatan tubuh dan mental. Salah satu manfaat berenang adalah melatih otot tubuh hingga menghilangkan stres, dan masih banyak lagi. Nah, bagi Anda yang gemar berenang namun belum mengetahui apa manfaat berenang, yuk simak artikel berikut ini. Mengenal Olahraga Renang Renang merupakan salah satu cabang olahraga akuatik, di mana kecepatan gerakan kaki dan tangan menjadi kunci utamanya agar tubuh tetap mengapung. Manfaat berenang cukup beragam, hingga olahraga ini menjadi salah satu olahraga populer di seluruh dunia. Menariknya, olahraga ini dapat dilakukan oleh semua usia, bahkan mulai dari bayi. Anda pasti sering melihat seorang bayi sudah berlatih renang bukan? Berenang juga termasuk olahraga air yang cukup menyegarkan, sehingga sangat cocok dilakukan di musim panas. Salah satu manfaat renang bagi tubuh adalah meningkatkan metabolisme, sehingga membantu tubuh membakar kalori lebih banyak. Sehingga, olahraga ini juga dapat menjadi pilihan bagi Anda yang sedang dalam proses menurunkan berat badan. Manfaat Berenang Bagi Tubuh dan Mental Selain meningkatkan metabolisme, renang diketahui dapat membantu memperbaiki masalah postur tubuh sekaligus melatih ketahanan otot. Namun, tidak hanya sampai disitu, manfaat berenang adalah hal yang tak boleh terlewatkan, karena bukan hanya untuk kesehatan tubuh saja, tetapi juga mental. Pasalnya, renang juga berguna sebagai pengalihan dari stres. Untuk manfaat renang selengkapnya akan dibahas berikut ini. 1. Membangun Massa Otot Manfaat renang yang pertama adalah membangun massa otot, hal ini karena dalam gerakan renang, hampir seluruh otot tubuh bergerak melawan tekanan air. Dari situlah, kekuatan dan kelenturan massa otot tubuh terlatih. Renang juga baik dilakukan untuk mengecilkan betis dan membuatnya lebih kencang. 2. Menurunkan Berat Badan Selanjutnya, manfaat berenang adalah menurunkan berat badan. Diketahui bahwa berenang selama satu jam mampu membakar sekitar 400–700 kalori, tergantung pada intensitas renang yang dilakukan. Nah, bagi Anda yang sedang dalam masa diet dan ingin menurunkan berat badan lebih cepat, maka bisa menjadikan renang sebagai pilihan olahraga rutin. Selain itu, manfaat berenang bagi tubuh adalah mengurangi jaringan lemak di perut sehingga dapat membantu mengecilkan perut. 3. Kesehatan Jantung dan Paru-paru Meski tidak seberat ketika Anda berlari atau senam aerobik, namun manfaat berenang adalah setara dengan olahraga kardio lainnya. Jenis olahraga ini akan membantu melancarkan aliran oksigen dan darah sehingga baik untuk kesehatan jantung dan paru-paru. Hal tersebut didukung oleh sebuah penelitian yang menunjukkan bahwa perenang cenderung mempunyai paru-paru lebih sehat dibandingkan atlet lain. 4. Mengendalikan Stres Tidak hanya untuk kebugaran jasmani saja, tetapi yang dapat Anda peroleh dari manfaat berenang adalah kesehatan mental. Pasalnya, berenang terbukti mampu memperbaiki suasana hati serta menurunkan risiko stres dan depresi. Selain itu, manfaat renang juga dapat memperlambat demensia hingga penurunan fungsi berpikir. Bagi pengidap gangguan kecemasan dan depresi, renang diketahui dapat membantu mengurangi gejala stres dan membuat pikiran lebih tenang jika dilakukan secara rutin. 5. Mengatasi Saraf Kejepit Saraf kejepit merupakan kondisi yang cukup mengganggu dan dapat menghambat aktivitas Anda sehari-hari. Akibatnya, pengidap saraf kejepit tidak bisa banyak bergerak dan lebih sering beraktivitas di tempat tidur, di mana hal ini justru dapat melemahkan otot. Nah, salah satu manfaat berenang adalah untuk mengatasi saraf kejepit. Gerakan dalam renang dapat membuat tulang belakang dan otot-otot punggung lebih rileks. Anda dapat berkonsultasi dengan pelatih atau dokter guna mendapatkan saran mengenai gaya berenang yang tepat. 6. Mengurangi Nyeri Sendi Renang termasuk olahraga yang dianjurkan bagi pengidap arthritis, karena olahraga ini dapat mengurangi rasa nyeri akibat peradangan sendi. Dalam penelitian lain juga ditemukan bahwa pengidap osteoporosis yang berenang dengan rutin mengalami penurunan nyeri sendi. 7. Mengatasi Insomnia Renang termasuk salah satu jenis olahraga tersebut dapat menjadikan tubuh lebih bugar dan membuat tidur lebih nyenyak, sehingga cocok untuk mengatasi insomnia. Rutin berenang akan meningkatkan kualitas tidur seseorang. Hal tersebut karena, berenang dapat mengurangi stres yang sering kali dapat menyebabkan insomnia. 8. Baik bagi Penderita Asma Selanjutnya, manfaat berenang adalah meningkatkan kapasitas paru-paru dan melatih mengontrol pernapasan. Dengan begitu, olahraga ini sangat baik bila dilakukan secara rutin oleh penderita asma untuk melatih pernapasan. Namun, hal ini perlu konsultasi lebih lanjut dengan dokter, pasalnya beberapa studi menyebutkan bawah kolam renang yang mengandung kaporit justru dapat memicu asma. Seperti yang sudah dijelaskan, manfaat berenang adalah hal yang sangat sayang dilewatkan. Karena itu, tidak ada salahnya Anda rutin melakukan olahraga renang 2–3 kali seminggu. Rutin berenang akan membantu Anda menjaga kesehatan, terlebih melatih otot yang dapat melemah seiring berjalannya usia. Selain berolahraga, menjaga kesehatan juga dapat dimaksimalkan dengan rutin melakukan medical check up. Sumber: siloamhospital.com"
      }
    ]
  },
  "lit-en": {
    "purpose, tone and structure": [
      {
        "prompt": "The fundamental purpose of the International Day of Peace is ….",
        "options": [
          "To create a more peaceful world for everyone.",
          "To stop the ongoing war in particular parts of the world.",
          "To build a more peaceful world for all of the victims of war.",
          "To stop violence and bullying among the students in school.",
          "To commemorate the fallen heroes of all nations in the world."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 31",
        "passage": "The International Day of Peace is on 21 September. It’s a day that aims to reduce violence and to strengthen the ideals of peace around the world. With so many people around the world suffering as a result of war and violence, the International Day of Peace is as important as ever. This special day, which was declared by the United Nations in 1981, is observed on 21 September every year. On International Peace Day, the United Nations asks for a 24-hour ceasefire of all hostilities around the world. It also asks people to observe one minute of silence at noon to honour victims of war and violence. The day begins with the Peace Bell Ceremony at the United Nations headquarters. The Peace Bell was donated by the United Nations Association of Japan in June 1954 and is made of metal that includes coins contributed by people from 65 member countries. The bell is a symbol of hope for peace and is rung several times a year, including on International Peace Day. After the bell has been rung, the UN Secretary-General delivers a message. The International Day of Peace is for ‘commemorating and strengthening the ideals of peace within and among all nations and peoples’. Put simply, it aims to build a more peaceful world for everyone who lives in it. Peace affects almost every aspect of our lives. Each year, the United Nations chooses a different theme for this special day, for example ‘End racism: build peace’ or ‘Climate action for peace’. This helps us to see that true peace can only be achieved when all people are treated equally, or that we must combat the climate emergency, which threatens all of our lives. As well as taking part in a one-minute silence at midday (local time), people in cities, towns and villages worldwide can get involved in many different events on this special day. This could be in the field of the arts, with photography, Bahasa Inggris film, music or dance. It could be sports activities such as a football match for peace. Or it could be yoga, meditation and prayer. Children and teenagers also take part in a wide range of activities related to peace and unity, often focusing on preventing school violence and bullying. With the internet and social media, there is a lot more awareness of International Peace Day than back in 1981. Social media posts sharing information, ideas and peace messages reach millions of people all over the globe. There are many online events which people can register for on the day, such as live shows, conferences and workshops. The International Day of Peace isn’t just about ending international conflicts. It is also about changing our behaviour towards each other and our environment. For example, we can try to bring peace to our personal lives by saying sorry and making peace with someone we know. Individual actions add up to great things when they are multiplied by millions of people all over the planet, and we can all contribute to making the world a more peaceful place. https://learnenglish.britishcouncil.org/general-english/ magazine-zone/the-international-day-of-peace"
      },
      {
        "prompt": "What is the purpose of the passage?",
        "options": [
          "To persuade the readers to have a certain eating habit.",
          "To explain to the readers why they should not skip breakfast.",
          "To describe to the readers what a healthy breakfast should be.",
          "To explain to the readers the benefits of having big breakfast.",
          "To persuade the reader to have big meal portion in the morning. Passage 3 for questions 41–46. Infant Education In recent years, researchers have come to understand the importance of early childhood development. Babies and toddlers are constantly learning about themselves and the world around them but structuring that learning can be difficult. Parents and educators have a great responsibility for the young lives that have been placed in their care. This can be overwhelming to new parents and they are left with many questions. Below we answer five frequently asked questions about infant education. How important is infant education? Infant education is essential for the success of your baby’s adult life. The first eight years of a child’s life can directly impact the developmental heights they will reach in adulthood. It is during this time that children are introduced to essential mental, emotional, and social skills. The first 24 months have proven to be of particular importance to cognitive development. Research conducted by the National Association for the Education of Young Children (NAEYC) and the National Institute for Early Education Research (NIEER) have devoted years of study to understanding the impact of early learning on children’s lives. The evidence presented in the last decade has been convincing enough for governments to design programs like the Voluntary Prekindergarten (VPK) to encourage parents to invest in their children’s education from a young age. How early can I start teaching my baby? Infant education starts before babies are born. This sounds surprising but research has shown that early exposure to music is linked to good memory, focus and advanced math skills in children. At 20 weeks old, a baby’s hearing is fully developed, and they are able to hear music and your voice. Playing gentle music, reading and speaking to your baby regularly can stimulate the baby’s brain development. How do I start teaching my newborn? Although it could feel like your newborn baby is just eating and sleeping, they are learning constantly too. Your newborn is learning critical communication skills by learning to communicate their needs to others. When reading stories and directing speech to your baby, focus on using different voices to keep them intrigued. This will help with their cognitive development. Sitting up and visual tracking are just two of the many skills that your child will be learning during their infancy. It is important to use creative and stimulating ways to encourage your child to engage with you, in a way that meets their development stages. How can I play with my baby to encourage development? Apart from reading and speaking to your child, a creative way to encourage your child’s development is through play. Children learn through play. The toys your infant is exposed to during infancy should be used for more than entertainment. Toys that encourage curiosity and stimulate their sense allow for cognitive and motor development too. Rice rattles, building blocks and plush toys are ideal to teach your infant about the world around them. A good toy paired with an enthusiastic adult can do wonders for your child’s development. What should I look for in a good infant daycare? Infant daycare fosters the development of social skills. When children are first separated from their primary caregiver, it can be overwhelming for the parent and baby, but experienced daycare teachers can help you through the process. A good daycare center will have fewer children per teacher, small group sizes and qualified teachers. Missing even one of these could limit your child’s development as they could miss out on quality, personalized care. https://www.providencechildrensacademy.com/the- importance-of-early-infant-education"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 40",
        "passage": "Scientists precisely controlled people’s meals to compare the impact of a large breakfast or a large dinner. The University of Aberdeen team found people burned the same calories whenever they had their biggest meal of the day. But appetite was noticeably smaller after big breakfasts, which could make it easier to stick to a diet. The researchers were investigating the world of “chrono-nutrition” and how the food we eat is affected by the rhythms of our body’s internal clock. One idea is the evening is a bad time to eat, because the body clock shifts our metabolism towards sleep. The 30 volunteers had all their meals prepared for them for more than two months with breakfast, lunch and dinner adding up to about 1,700 calories a day. They spent one month having a huge breakfast using up nearly half their daily calories, followed by a smaller lunch and an even smaller evening meal. In the other month the volunteers had their big meal in the evening rather than the morning. People’s metabolism was precisely measured using doubly labelled water, which is denser than normal water and can be tracked as it leaves the body. The results found the timing of a big meal made no difference to how many calories were burned, to people’s resting metabolic rate or the amount of weight they lost. The key difference was to appetite or hunger levels, which were suppressed by the large breakfast. Prof Alexandra Johnstone said that was likely to be crucial in the real world when the amount of food available was not being controlled. “The studies suggest, for appetite control, the big breakfast was a winner. If you can start your day with a healthy big breakfast, you are more likely to maintain physical activity levels and maintain that control over appetite for the remainder of the day,” said Prof Johnstone. The breakfasts in the study included smoothies, yoghurts, eggs, sausages and mushrooms, and all contained plenty of protein which helps people feel full. It is not clear why a bigger breakfast lowers appetite. The researchers say it is more complicated than having a full stomach in the morning and then sleeping when it is empty. Prof Johnstone said there were ideas around the brain’s appetite and reward systems being “more in tune for the first meal of the day” as it breaks the overnight fast. However, the results are in contrast to most people’s eating habits. “People are trying to maximize their sleep and don’t have time in the morning to either prepare or sit down and eat a larger meal, and therefore, by default, eat a larger evening meal,” said Prof Johnstone. The scientists are now investigating what happens when shift workers eat in the middle of the night, and trying to establish whether people should eat according to chronotype (whether they are naturally a morning or evening person). Dr Duane Mellor, a dietitian at Aston University, said: “If you are thinking about changing your diet, think about times when you get hungry and may go for an extra snack. If that is in the morning, then having a bigger breakfast may help. Equally if you are an evening nibbler, having a more substantial evening meal instead and eating smaller meals in the day could help.” https://www.bbc.com/news/health-62797773"
      },
      {
        "prompt": "What is the purpose of the text?",
        "options": [
          "To report baby’s development in early life.",
          "To amuse the readers of the development of a baby.",
          "To persuade the readers to enroll their baby in a baby daycare center.",
          "To explain to the readers the importance of education for infant.",
          "To describe to the readers what a good baby daycare center should be."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 45",
        "passage": "Infant Education In recent years, researchers have come to understand the importance of early childhood development. Babies and toddlers are constantly learning about themselves and the world around them but structuring that learning can be difficult. Parents and educators have a great responsibility for the young lives that have been placed in their care. This can be overwhelming to new parents and they are left with many questions. Below we answer five frequently asked questions about infant education. How important is infant education? Infant education is essential for the success of your baby’s adult life. The first eight years of a child’s life can directly impact the developmental heights they will reach in adulthood. It is during this time that children are introduced to essential mental, emotional, and social skills. The first 24 months have proven to be of particular importance to cognitive development. Research conducted by the National Association for the Education of Young Children (NAEYC) and the National Institute for Early Education Research (NIEER) have devoted years of study to understanding the impact of early learning on children’s lives. The evidence presented in the last decade has been convincing enough for governments to design programs like the Voluntary Prekindergarten (VPK) to encourage parents to invest in their children’s education from a young age. How early can I start teaching my baby? Infant education starts before babies are born. This sounds surprising but research has shown that early exposure to music is linked to good memory, focus and advanced math skills in children. At 20 weeks old, a baby’s hearing is fully developed, and they are able to hear music and your voice. Playing gentle music, reading and speaking to your baby regularly can stimulate the baby’s brain development. How do I start teaching my newborn? Although it could feel like your newborn baby is just eating and sleeping, they are learning constantly too. Your newborn is learning critical communication skills by learning to communicate their needs to others. When reading stories and directing speech to your baby, focus on using different voices to keep them intrigued. This will help with their cognitive development. Sitting up and visual tracking are just two of the many skills that your child will be learning during their infancy. It is important to use creative and stimulating ways to encourage your child to engage with you, in a way that meets their development stages. How can I play with my baby to encourage development? Apart from reading and speaking to your child, a creative way to encourage your child’s development is through play. Children learn through play. The toys your infant is exposed to during infancy should be used for more than entertainment. Toys that encourage curiosity and stimulate their sense allow for cognitive and motor development too. Rice rattles, building blocks and plush toys are ideal to teach your infant about the world around them. A good toy paired with an enthusiastic adult can do wonders for your child’s development. What should I look for in a good infant daycare? Infant daycare fosters the development of social skills. When children are first separated from their primary caregiver, it can be overwhelming for the parent and baby, but experienced daycare teachers can help you through the process. A good daycare center will have fewer children per teacher, small group sizes and qualified teachers. Missing even one of these could limit your child’s development as they could miss out on quality, personalized care. https://www.providencechildrensacademy.com/the- importance-of-early-infant-education"
      }
    ],
    "evidence and comparison": [
      {
        "prompt": "These real simple things we can do as contributions to support the idea of the International Day of peace, EXCEPT ….",
        "options": [
          "To be brave to say sorry whenever we made mistake.",
          "To make friend and be kind to everybody.",
          "To participate in a friendly football match.",
          "To give support to friends who became victim of bullying.",
          "To curse the nation and the leader who starts the war."
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 32",
        "passage": "The International Day of Peace is on 21 September. It’s a day that aims to reduce violence and to strengthen the ideals of peace around the world. With so many people around the world suffering as a result of war and violence, the International Day of Peace is as important as ever. This special day, which was declared by the United Nations in 1981, is observed on 21 September every year. On International Peace Day, the United Nations asks for a 24-hour ceasefire of all hostilities around the world. It also asks people to observe one minute of silence at noon to honour victims of war and violence. The day begins with the Peace Bell Ceremony at the United Nations headquarters. The Peace Bell was donated by the United Nations Association of Japan in June 1954 and is made of metal that includes coins contributed by people from 65 member countries. The bell is a symbol of hope for peace and is rung several times a year, including on International Peace Day. After the bell has been rung, the UN Secretary-General delivers a message. The International Day of Peace is for ‘commemorating and strengthening the ideals of peace within and among all nations and peoples’. Put simply, it aims to build a more peaceful world for everyone who lives in it. Peace affects almost every aspect of our lives. Each year, the United Nations chooses a different theme for this special day, for example ‘End racism: build peace’ or ‘Climate action for peace’. This helps us to see that true peace can only be achieved when all people are treated equally, or that we must combat the climate emergency, which threatens all of our lives. As well as taking part in a one-minute silence at midday (local time), people in cities, towns and villages worldwide can get involved in many different events on this special day. This could be in the field of the arts, with photography, Bahasa Inggris film, music or dance. It could be sports activities such as a football match for peace. Or it could be yoga, meditation and prayer. Children and teenagers also take part in a wide range of activities related to peace and unity, often focusing on preventing school violence and bullying. With the internet and social media, there is a lot more awareness of International Peace Day than back in 1981. Social media posts sharing information, ideas and peace messages reach millions of people all over the globe. There are many online events which people can register for on the day, such as live shows, conferences and workshops. The International Day of Peace isn’t just about ending international conflicts. It is also about changing our behaviour towards each other and our environment. For example, we can try to bring peace to our personal lives by saying sorry and making peace with someone we know. Individual actions add up to great things when they are multiplied by millions of people all over the planet, and we can all contribute to making the world a more peaceful place. https://learnenglish.britishcouncil.org/general-english/ magazine-zone/the-international-day-of-peace"
      },
      {
        "prompt": "Which one is the correct statement according to the passage?",
        "options": [
          "The USA declared the International Day of Peace for the first time in 1981.",
          "Japan is the first country that donated some money to commemorate the International Day of Peace.",
          "A constant idea is chosen for the International Day of Peace’s theme every year.",
          "To end international conflicts is one of the concerns of the International Day of Peace.",
          "To honour victims of war and violence can be done only on 21 September every year."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 33",
        "passage": "The International Day of Peace is on 21 September. It’s a day that aims to reduce violence and to strengthen the ideals of peace around the world. With so many people around the world suffering as a result of war and violence, the International Day of Peace is as important as ever. This special day, which was declared by the United Nations in 1981, is observed on 21 September every year. On International Peace Day, the United Nations asks for a 24-hour ceasefire of all hostilities around the world. It also asks people to observe one minute of silence at noon to honour victims of war and violence. The day begins with the Peace Bell Ceremony at the United Nations headquarters. The Peace Bell was donated by the United Nations Association of Japan in June 1954 and is made of metal that includes coins contributed by people from 65 member countries. The bell is a symbol of hope for peace and is rung several times a year, including on International Peace Day. After the bell has been rung, the UN Secretary-General delivers a message. The International Day of Peace is for ‘commemorating and strengthening the ideals of peace within and among all nations and peoples’. Put simply, it aims to build a more peaceful world for everyone who lives in it. Peace affects almost every aspect of our lives. Each year, the United Nations chooses a different theme for this special day, for example ‘End racism: build peace’ or ‘Climate action for peace’. This helps us to see that true peace can only be achieved when all people are treated equally, or that we must combat the climate emergency, which threatens all of our lives. As well as taking part in a one-minute silence at midday (local time), people in cities, towns and villages worldwide can get involved in many different events on this special day. This could be in the field of the arts, with photography, Bahasa Inggris film, music or dance. It could be sports activities such as a football match for peace. Or it could be yoga, meditation and prayer. Children and teenagers also take part in a wide range of activities related to peace and unity, often focusing on preventing school violence and bullying. With the internet and social media, there is a lot more awareness of International Peace Day than back in 1981. Social media posts sharing information, ideas and peace messages reach millions of people all over the globe. There are many online events which people can register for on the day, such as live shows, conferences and workshops. The International Day of Peace isn’t just about ending international conflicts. It is also about changing our behaviour towards each other and our environment. For example, we can try to bring peace to our personal lives by saying sorry and making peace with someone we know. Individual actions add up to great things when they are multiplied by millions of people all over the planet, and we can all contribute to making the world a more peaceful place. https://learnenglish.britishcouncil.org/general-english/ magazine-zone/the-international-day-of-peace"
      },
      {
        "prompt": "Which statement is not true about the Peace Bell according to the passage?",
        "options": [
          "The Peace Bell was donated by the United Nations Association of Japan.",
          "The United Nations Association of Japan donated the Peace Bell in June 1964.",
          "The bell is made of metal that includes coins contributed by people from 65 member countries.",
          "The bell is rung on the International Day of Peace and in some important events.",
          "The bell is a symbol of hope for peace and is rung several times a year."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 34",
        "passage": "The International Day of Peace is on 21 September. It’s a day that aims to reduce violence and to strengthen the ideals of peace around the world. With so many people around the world suffering as a result of war and violence, the International Day of Peace is as important as ever. This special day, which was declared by the United Nations in 1981, is observed on 21 September every year. On International Peace Day, the United Nations asks for a 24-hour ceasefire of all hostilities around the world. It also asks people to observe one minute of silence at noon to honour victims of war and violence. The day begins with the Peace Bell Ceremony at the United Nations headquarters. The Peace Bell was donated by the United Nations Association of Japan in June 1954 and is made of metal that includes coins contributed by people from 65 member countries. The bell is a symbol of hope for peace and is rung several times a year, including on International Peace Day. After the bell has been rung, the UN Secretary-General delivers a message. The International Day of Peace is for ‘commemorating and strengthening the ideals of peace within and among all nations and peoples’. Put simply, it aims to build a more peaceful world for everyone who lives in it. Peace affects almost every aspect of our lives. Each year, the United Nations chooses a different theme for this special day, for example ‘End racism: build peace’ or ‘Climate action for peace’. This helps us to see that true peace can only be achieved when all people are treated equally, or that we must combat the climate emergency, which threatens all of our lives. As well as taking part in a one-minute silence at midday (local time), people in cities, towns and villages worldwide can get involved in many different events on this special day. This could be in the field of the arts, with photography, Bahasa Inggris film, music or dance. It could be sports activities such as a football match for peace. Or it could be yoga, meditation and prayer. Children and teenagers also take part in a wide range of activities related to peace and unity, often focusing on preventing school violence and bullying. With the internet and social media, there is a lot more awareness of International Peace Day than back in 1981. Social media posts sharing information, ideas and peace messages reach millions of people all over the globe. There are many online events which people can register for on the day, such as live shows, conferences and workshops. The International Day of Peace isn’t just about ending international conflicts. It is also about changing our behaviour towards each other and our environment. For example, we can try to bring peace to our personal lives by saying sorry and making peace with someone we know. Individual actions add up to great things when they are multiplied by millions of people all over the planet, and we can all contribute to making the world a more peaceful place. https://learnenglish.britishcouncil.org/general-english/ magazine-zone/the-international-day-of-peace"
      },
      {
        "prompt": "Which statement is true according to the text?",
        "options": [
          "More calories will be burned when you have a bigger breakfast.",
          "Our metabolism system works harder during the bedtime.",
          "Eating healthy big breakfast helps you control your appetite.",
          "Having big breakfast means eating meal contained 1700 calories at a time.",
          "Evening meal must be bigger than any other meal of the day."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 36",
        "passage": "Scientists precisely controlled people’s meals to compare the impact of a large breakfast or a large dinner. The University of Aberdeen team found people burned the same calories whenever they had their biggest meal of the day. But appetite was noticeably smaller after big breakfasts, which could make it easier to stick to a diet. The researchers were investigating the world of “chrono-nutrition” and how the food we eat is affected by the rhythms of our body’s internal clock. One idea is the evening is a bad time to eat, because the body clock shifts our metabolism towards sleep. The 30 volunteers had all their meals prepared for them for more than two months with breakfast, lunch and dinner adding up to about 1,700 calories a day. They spent one month having a huge breakfast using up nearly half their daily calories, followed by a smaller lunch and an even smaller evening meal. In the other month the volunteers had their big meal in the evening rather than the morning. People’s metabolism was precisely measured using doubly labelled water, which is denser than normal water and can be tracked as it leaves the body. The results found the timing of a big meal made no difference to how many calories were burned, to people’s resting metabolic rate or the amount of weight they lost. The key difference was to appetite or hunger levels, which were suppressed by the large breakfast. Prof Alexandra Johnstone said that was likely to be crucial in the real world when the amount of food available was not being controlled. “The studies suggest, for appetite control, the big breakfast was a winner. If you can start your day with a healthy big breakfast, you are more likely to maintain physical activity levels and maintain that control over appetite for the remainder of the day,” said Prof Johnstone. The breakfasts in the study included smoothies, yoghurts, eggs, sausages and mushrooms, and all contained plenty of protein which helps people feel full. It is not clear why a bigger breakfast lowers appetite. The researchers say it is more complicated than having a full stomach in the morning and then sleeping when it is empty. Prof Johnstone said there were ideas around the brain’s appetite and reward systems being “more in tune for the first meal of the day” as it breaks the overnight fast. However, the results are in contrast to most people’s eating habits. “People are trying to maximize their sleep and don’t have time in the morning to either prepare or sit down and eat a larger meal, and therefore, by default, eat a larger evening meal,” said Prof Johnstone. The scientists are now investigating what happens when shift workers eat in the middle of the night, and trying to establish whether people should eat according to chronotype (whether they are naturally a morning or evening person). Dr Duane Mellor, a dietitian at Aston University, said: “If you are thinking about changing your diet, think about times when you get hungry and may go for an extra snack. If that is in the morning, then having a bigger breakfast may help. Equally if you are an evening nibbler, having a more substantial evening meal instead and eating smaller meals in the day could help.” https://www.bbc.com/news/health-62797773"
      },
      {
        "prompt": "Which of the following statement is NOT correct according to the passage?",
        "options": [
          "A good daycare center has more qualified teachers and less children.",
          "A successful adult life can be built from a good education since young age.",
          "The baby’s brain development can be stimulated by playing gentle music.",
          "Good simultaneous and creative way of teaching can boost child’s development.",
          "Babies directly can hear voice and sound well right after they were born."
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 42",
        "passage": "Infant Education In recent years, researchers have come to understand the importance of early childhood development. Babies and toddlers are constantly learning about themselves and the world around them but structuring that learning can be difficult. Parents and educators have a great responsibility for the young lives that have been placed in their care. This can be overwhelming to new parents and they are left with many questions. Below we answer five frequently asked questions about infant education. How important is infant education? Infant education is essential for the success of your baby’s adult life. The first eight years of a child’s life can directly impact the developmental heights they will reach in adulthood. It is during this time that children are introduced to essential mental, emotional, and social skills. The first 24 months have proven to be of particular importance to cognitive development. Research conducted by the National Association for the Education of Young Children (NAEYC) and the National Institute for Early Education Research (NIEER) have devoted years of study to understanding the impact of early learning on children’s lives. The evidence presented in the last decade has been convincing enough for governments to design programs like the Voluntary Prekindergarten (VPK) to encourage parents to invest in their children’s education from a young age. How early can I start teaching my baby? Infant education starts before babies are born. This sounds surprising but research has shown that early exposure to music is linked to good memory, focus and advanced math skills in children. At 20 weeks old, a baby’s hearing is fully developed, and they are able to hear music and your voice. Playing gentle music, reading and speaking to your baby regularly can stimulate the baby’s brain development. How do I start teaching my newborn? Although it could feel like your newborn baby is just eating and sleeping, they are learning constantly too. Your newborn is learning critical communication skills by learning to communicate their needs to others. When reading stories and directing speech to your baby, focus on using different voices to keep them intrigued. This will help with their cognitive development. Sitting up and visual tracking are just two of the many skills that your child will be learning during their infancy. It is important to use creative and stimulating ways to encourage your child to engage with you, in a way that meets their development stages. How can I play with my baby to encourage development? Apart from reading and speaking to your child, a creative way to encourage your child’s development is through play. Children learn through play. The toys your infant is exposed to during infancy should be used for more than entertainment. Toys that encourage curiosity and stimulate their sense allow for cognitive and motor development too. Rice rattles, building blocks and plush toys are ideal to teach your infant about the world around them. A good toy paired with an enthusiastic adult can do wonders for your child’s development. What should I look for in a good infant daycare? Infant daycare fosters the development of social skills. When children are first separated from their primary caregiver, it can be overwhelming for the parent and baby, but experienced daycare teachers can help you through the process. A good daycare center will have fewer children per teacher, small group sizes and qualified teachers. Missing even one of these could limit your child’s development as they could miss out on quality, personalized care. https://www.providencechildrensacademy.com/the- importance-of-early-infant-education"
      },
      {
        "prompt": "It is clearly stated in the passage that, at a not too distant date, ….",
        "options": [
          "the world will face severe famine.",
          "the rate of growth in the world population will have been slowed down.",
          "the world’s food production will decline tremendously despite the population growth.",
          "methods of advertising food products will change drastically.",
          "our traditional eating habits will have been completely replaced."
        ],
        "answer": 4,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 47",
        "passage": "It is to be expected-that, by the year 2050, people’s eating habits will have changed beyond recognition. With a world-wide growth in population very many new mechanical and scientific methods will come into being, to step up food production. There may well be an end to food as we know it today. In fact, meals, as we know them, may become a thing of the past. Food constituents and vitamins may be taken in the form of capsules, tablets and pills. The thought of these highly artificial food constituents replacing present day foods may not be very relishing, but they may be the answer to food shortage and world famine."
      }
    ],
    "inference and reference": [
      {
        "prompt": "“The International Day of Peace isn’t just about ending international conflicts.” The underlined word in the sentence has the same meaning as the word ….",
        "options": [
          "Avoidance.",
          "Enemy.",
          "Competition.",
          "Dispute.",
          "Obstruction. Passage 2 for questions 36–40. Scientists precisely controlled people’s meals to compare the impact of a large breakfast or a large dinner. The University of Aberdeen team found people burned the same calories whenever they had their biggest meal of the day. But appetite was noticeably smaller after big breakfasts, which could make it easier to stick to a diet. The researchers were investigating the world of “chrono-nutrition” and how the food we eat is affected by the rhythms of our body’s internal clock. One idea is the evening is a bad time to eat, because the body clock shifts our metabolism towards sleep. The 30 volunteers had all their meals prepared for them for more than two months with breakfast, lunch and dinner adding up to about 1,700 calories a day. They spent one month having a huge breakfast using up nearly half their daily calories, followed by a smaller lunch and an even smaller evening meal. In the other month the volunteers had their big meal in the evening rather than the morning. People’s metabolism was precisely measured using doubly labelled water, which is denser than normal water and can be tracked as it leaves the body. The results found the timing of a big meal made no difference to how many calories were burned, to people’s resting metabolic rate or the amount of weight they lost. The key difference was to appetite or hunger levels, which were suppressed by the large breakfast. Prof Alexandra Johnstone said that was likely to be crucial in the real world when the amount of food available was not being controlled. “The studies suggest, for appetite control, the big breakfast was a winner. If you can start your day with a healthy big breakfast, you are more likely to maintain physical activity levels and maintain that control over appetite for the remainder of the day,” said Prof Johnstone. The breakfasts in the study included smoothies, yoghurts, eggs, sausages and mushrooms, and all contained plenty of protein which helps people feel full. It is not clear why a bigger breakfast lowers appetite. The researchers say it is more complicated than having a full stomach in the morning and then sleeping when it is empty. Prof Johnstone said there were ideas around the brain’s appetite and reward systems being “more in tune for the first meal of the day” as it breaks the overnight fast. However, the results are in contrast to most people’s eating habits. “People are trying to maximize their sleep and don’t have time in the morning to either prepare or sit down and eat a larger meal, and therefore, by default, eat a larger evening meal,” said Prof Johnstone. The scientists are now investigating what happens when shift workers eat in the middle of the night, and trying to establish whether people should eat according to chronotype (whether they are naturally a morning or evening person). Dr Duane Mellor, a dietitian at Aston University, said: “If you are thinking about changing your diet, think about times when you get hungry and may go for an extra snack. If that is in the morning, then having a bigger breakfast may help. Equally if you are an evening nibbler, having a more substantial evening meal instead and eating smaller meals in the day could help.” https://www.bbc.com/news/health-62797773"
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 35",
        "passage": "The International Day of Peace is on 21 September. It’s a day that aims to reduce violence and to strengthen the ideals of peace around the world. With so many people around the world suffering as a result of war and violence, the International Day of Peace is as important as ever. This special day, which was declared by the United Nations in 1981, is observed on 21 September every year. On International Peace Day, the United Nations asks for a 24-hour ceasefire of all hostilities around the world. It also asks people to observe one minute of silence at noon to honour victims of war and violence. The day begins with the Peace Bell Ceremony at the United Nations headquarters. The Peace Bell was donated by the United Nations Association of Japan in June 1954 and is made of metal that includes coins contributed by people from 65 member countries. The bell is a symbol of hope for peace and is rung several times a year, including on International Peace Day. After the bell has been rung, the UN Secretary-General delivers a message. The International Day of Peace is for ‘commemorating and strengthening the ideals of peace within and among all nations and peoples’. Put simply, it aims to build a more peaceful world for everyone who lives in it. Peace affects almost every aspect of our lives. Each year, the United Nations chooses a different theme for this special day, for example ‘End racism: build peace’ or ‘Climate action for peace’. This helps us to see that true peace can only be achieved when all people are treated equally, or that we must combat the climate emergency, which threatens all of our lives. As well as taking part in a one-minute silence at midday (local time), people in cities, towns and villages worldwide can get involved in many different events on this special day. This could be in the field of the arts, with photography, Bahasa Inggris film, music or dance. It could be sports activities such as a football match for peace. Or it could be yoga, meditation and prayer. Children and teenagers also take part in a wide range of activities related to peace and unity, often focusing on preventing school violence and bullying. With the internet and social media, there is a lot more awareness of International Peace Day than back in 1981. Social media posts sharing information, ideas and peace messages reach millions of people all over the globe. There are many online events which people can register for on the day, such as live shows, conferences and workshops. The International Day of Peace isn’t just about ending international conflicts. It is also about changing our behaviour towards each other and our environment. For example, we can try to bring peace to our personal lives by saying sorry and making peace with someone we know. Individual actions add up to great things when they are multiplied by millions of people all over the planet, and we can all contribute to making the world a more peaceful place. https://learnenglish.britishcouncil.org/general-english/ magazine-zone/the-international-day-of-peace"
      },
      {
        "prompt": "What can we conclude from the passage?",
        "options": [
          "We should have large breakfast to maintain our good health.",
          "Having big breakfast could aid weight loss by making you feel less hungry.",
          "Healthy breakfast should contain smoothies, yoghurts, eggs, sausages and mushrooms.",
          "Having big breakfast is more beneficial than having big dinner.",
          "Having big breakfast is not related to any weight loss and diet."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 37",
        "passage": "Scientists precisely controlled people’s meals to compare the impact of a large breakfast or a large dinner. The University of Aberdeen team found people burned the same calories whenever they had their biggest meal of the day. But appetite was noticeably smaller after big breakfasts, which could make it easier to stick to a diet. The researchers were investigating the world of “chrono-nutrition” and how the food we eat is affected by the rhythms of our body’s internal clock. One idea is the evening is a bad time to eat, because the body clock shifts our metabolism towards sleep. The 30 volunteers had all their meals prepared for them for more than two months with breakfast, lunch and dinner adding up to about 1,700 calories a day. They spent one month having a huge breakfast using up nearly half their daily calories, followed by a smaller lunch and an even smaller evening meal. In the other month the volunteers had their big meal in the evening rather than the morning. People’s metabolism was precisely measured using doubly labelled water, which is denser than normal water and can be tracked as it leaves the body. The results found the timing of a big meal made no difference to how many calories were burned, to people’s resting metabolic rate or the amount of weight they lost. The key difference was to appetite or hunger levels, which were suppressed by the large breakfast. Prof Alexandra Johnstone said that was likely to be crucial in the real world when the amount of food available was not being controlled. “The studies suggest, for appetite control, the big breakfast was a winner. If you can start your day with a healthy big breakfast, you are more likely to maintain physical activity levels and maintain that control over appetite for the remainder of the day,” said Prof Johnstone. The breakfasts in the study included smoothies, yoghurts, eggs, sausages and mushrooms, and all contained plenty of protein which helps people feel full. It is not clear why a bigger breakfast lowers appetite. The researchers say it is more complicated than having a full stomach in the morning and then sleeping when it is empty. Prof Johnstone said there were ideas around the brain’s appetite and reward systems being “more in tune for the first meal of the day” as it breaks the overnight fast. However, the results are in contrast to most people’s eating habits. “People are trying to maximize their sleep and don’t have time in the morning to either prepare or sit down and eat a larger meal, and therefore, by default, eat a larger evening meal,” said Prof Johnstone. The scientists are now investigating what happens when shift workers eat in the middle of the night, and trying to establish whether people should eat according to chronotype (whether they are naturally a morning or evening person). Dr Duane Mellor, a dietitian at Aston University, said: “If you are thinking about changing your diet, think about times when you get hungry and may go for an extra snack. If that is in the morning, then having a bigger breakfast may help. Equally if you are an evening nibbler, having a more substantial evening meal instead and eating smaller meals in the day could help.” https://www.bbc.com/news/health-62797773"
      },
      {
        "prompt": "The word “complicated” is closest in meaning to ....",
        "options": [
          "Intricate.",
          "Meaningful.",
          "Challenging.",
          "Obvious.",
          "Crucial."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 38",
        "passage": "Scientists precisely controlled people’s meals to compare the impact of a large breakfast or a large dinner. The University of Aberdeen team found people burned the same calories whenever they had their biggest meal of the day. But appetite was noticeably smaller after big breakfasts, which could make it easier to stick to a diet. The researchers were investigating the world of “chrono-nutrition” and how the food we eat is affected by the rhythms of our body’s internal clock. One idea is the evening is a bad time to eat, because the body clock shifts our metabolism towards sleep. The 30 volunteers had all their meals prepared for them for more than two months with breakfast, lunch and dinner adding up to about 1,700 calories a day. They spent one month having a huge breakfast using up nearly half their daily calories, followed by a smaller lunch and an even smaller evening meal. In the other month the volunteers had their big meal in the evening rather than the morning. People’s metabolism was precisely measured using doubly labelled water, which is denser than normal water and can be tracked as it leaves the body. The results found the timing of a big meal made no difference to how many calories were burned, to people’s resting metabolic rate or the amount of weight they lost. The key difference was to appetite or hunger levels, which were suppressed by the large breakfast. Prof Alexandra Johnstone said that was likely to be crucial in the real world when the amount of food available was not being controlled. “The studies suggest, for appetite control, the big breakfast was a winner. If you can start your day with a healthy big breakfast, you are more likely to maintain physical activity levels and maintain that control over appetite for the remainder of the day,” said Prof Johnstone. The breakfasts in the study included smoothies, yoghurts, eggs, sausages and mushrooms, and all contained plenty of protein which helps people feel full. It is not clear why a bigger breakfast lowers appetite. The researchers say it is more complicated than having a full stomach in the morning and then sleeping when it is empty. Prof Johnstone said there were ideas around the brain’s appetite and reward systems being “more in tune for the first meal of the day” as it breaks the overnight fast. However, the results are in contrast to most people’s eating habits. “People are trying to maximize their sleep and don’t have time in the morning to either prepare or sit down and eat a larger meal, and therefore, by default, eat a larger evening meal,” said Prof Johnstone. The scientists are now investigating what happens when shift workers eat in the middle of the night, and trying to establish whether people should eat according to chronotype (whether they are naturally a morning or evening person). Dr Duane Mellor, a dietitian at Aston University, said: “If you are thinking about changing your diet, think about times when you get hungry and may go for an extra snack. If that is in the morning, then having a bigger breakfast may help. Equally if you are an evening nibbler, having a more substantial evening meal instead and eating smaller meals in the day could help.” https://www.bbc.com/news/health-62797773"
      },
      {
        "prompt": "The word “engage” in the fourth paragraph has the same meaning as the word ….",
        "options": [
          "Participate.",
          "Expert.",
          "Memorize.",
          "Justify.",
          "Combine. Passage 4 for questions 47–50. It is to be expected-that, by the year 2050, people’s eating habits will have changed beyond recognition. With a world-wide growth in population very many new mechanical and scientific methods will come into being, to step up food production. There may well be an end to food as we know it today. In fact, meals, as we know them, may become a thing of the past. Food constituents and vitamins may be taken in the form of capsules, tablets and pills. The thought of these highly artificial food constituents replacing present day foods may not be very relishing, but they may be the answer to food shortage and world famine."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 46",
        "passage": "Infant Education In recent years, researchers have come to understand the importance of early childhood development. Babies and toddlers are constantly learning about themselves and the world around them but structuring that learning can be difficult. Parents and educators have a great responsibility for the young lives that have been placed in their care. This can be overwhelming to new parents and they are left with many questions. Below we answer five frequently asked questions about infant education. How important is infant education? Infant education is essential for the success of your baby’s adult life. The first eight years of a child’s life can directly impact the developmental heights they will reach in adulthood. It is during this time that children are introduced to essential mental, emotional, and social skills. The first 24 months have proven to be of particular importance to cognitive development. Research conducted by the National Association for the Education of Young Children (NAEYC) and the National Institute for Early Education Research (NIEER) have devoted years of study to understanding the impact of early learning on children’s lives. The evidence presented in the last decade has been convincing enough for governments to design programs like the Voluntary Prekindergarten (VPK) to encourage parents to invest in their children’s education from a young age. How early can I start teaching my baby? Infant education starts before babies are born. This sounds surprising but research has shown that early exposure to music is linked to good memory, focus and advanced math skills in children. At 20 weeks old, a baby’s hearing is fully developed, and they are able to hear music and your voice. Playing gentle music, reading and speaking to your baby regularly can stimulate the baby’s brain development. How do I start teaching my newborn? Although it could feel like your newborn baby is just eating and sleeping, they are learning constantly too. Your newborn is learning critical communication skills by learning to communicate their needs to others. When reading stories and directing speech to your baby, focus on using different voices to keep them intrigued. This will help with their cognitive development. Sitting up and visual tracking are just two of the many skills that your child will be learning during their infancy. It is important to use creative and stimulating ways to encourage your child to engage with you, in a way that meets their development stages. How can I play with my baby to encourage development? Apart from reading and speaking to your child, a creative way to encourage your child’s development is through play. Children learn through play. The toys your infant is exposed to during infancy should be used for more than entertainment. Toys that encourage curiosity and stimulate their sense allow for cognitive and motor development too. Rice rattles, building blocks and plush toys are ideal to teach your infant about the world around them. A good toy paired with an enthusiastic adult can do wonders for your child’s development. What should I look for in a good infant daycare? Infant daycare fosters the development of social skills. When children are first separated from their primary caregiver, it can be overwhelming for the parent and baby, but experienced daycare teachers can help you through the process. A good daycare center will have fewer children per teacher, small group sizes and qualified teachers. Missing even one of these could limit your child’s development as they could miss out on quality, personalized care. https://www.providencechildrensacademy.com/the- importance-of-early-infant-education"
      },
      {
        "prompt": "“….these highly artificial food constituents replacing…” The underlined word can be replaced with the word ….",
        "options": [
          "beneficial",
          "nutritious",
          "synthetic",
          "delicious",
          "organic"
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 50",
        "passage": "It is to be expected-that, by the year 2050, people’s eating habits will have changed beyond recognition. With a world-wide growth in population very many new mechanical and scientific methods will come into being, to step up food production. There may well be an end to food as we know it today. In fact, meals, as we know them, may become a thing of the past. Food constituents and vitamins may be taken in the form of capsules, tablets and pills. The thought of these highly artificial food constituents replacing present day foods may not be very relishing, but they may be the answer to food shortage and world famine."
      }
    ],
    "gagasan utama dan detail": [
      {
        "prompt": "What is the real effect of people who had bigger portion of breakfast?",
        "options": [
          "They tend to have lower blood pressure.",
          "They have more energy to do activities for the rest of the day.",
          "They can control their appetite and hunger level.",
          "They will have a better quality of sleep.",
          "Their metabolism can burn more calories."
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 39",
        "passage": "Scientists precisely controlled people’s meals to compare the impact of a large breakfast or a large dinner. The University of Aberdeen team found people burned the same calories whenever they had their biggest meal of the day. But appetite was noticeably smaller after big breakfasts, which could make it easier to stick to a diet. The researchers were investigating the world of “chrono-nutrition” and how the food we eat is affected by the rhythms of our body’s internal clock. One idea is the evening is a bad time to eat, because the body clock shifts our metabolism towards sleep. The 30 volunteers had all their meals prepared for them for more than two months with breakfast, lunch and dinner adding up to about 1,700 calories a day. They spent one month having a huge breakfast using up nearly half their daily calories, followed by a smaller lunch and an even smaller evening meal. In the other month the volunteers had their big meal in the evening rather than the morning. People’s metabolism was precisely measured using doubly labelled water, which is denser than normal water and can be tracked as it leaves the body. The results found the timing of a big meal made no difference to how many calories were burned, to people’s resting metabolic rate or the amount of weight they lost. The key difference was to appetite or hunger levels, which were suppressed by the large breakfast. Prof Alexandra Johnstone said that was likely to be crucial in the real world when the amount of food available was not being controlled. “The studies suggest, for appetite control, the big breakfast was a winner. If you can start your day with a healthy big breakfast, you are more likely to maintain physical activity levels and maintain that control over appetite for the remainder of the day,” said Prof Johnstone. The breakfasts in the study included smoothies, yoghurts, eggs, sausages and mushrooms, and all contained plenty of protein which helps people feel full. It is not clear why a bigger breakfast lowers appetite. The researchers say it is more complicated than having a full stomach in the morning and then sleeping when it is empty. Prof Johnstone said there were ideas around the brain’s appetite and reward systems being “more in tune for the first meal of the day” as it breaks the overnight fast. However, the results are in contrast to most people’s eating habits. “People are trying to maximize their sleep and don’t have time in the morning to either prepare or sit down and eat a larger meal, and therefore, by default, eat a larger evening meal,” said Prof Johnstone. The scientists are now investigating what happens when shift workers eat in the middle of the night, and trying to establish whether people should eat according to chronotype (whether they are naturally a morning or evening person). Dr Duane Mellor, a dietitian at Aston University, said: “If you are thinking about changing your diet, think about times when you get hungry and may go for an extra snack. If that is in the morning, then having a bigger breakfast may help. Equally if you are an evening nibbler, having a more substantial evening meal instead and eating smaller meals in the day could help.” https://www.bbc.com/news/health-62797773"
      },
      {
        "prompt": "What is being discussed in the passage?",
        "options": [
          "The importance of education in early baby’s life.",
          "Activities that can improve baby’s cognitive development.",
          "Developing infant’s thinking skill can only be done in a good infant daycare.",
          "The advantages of choosing a good toy for kids.",
          "How playing can affect baby’s success in adult life."
        ],
        "answer": 0,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 41",
        "passage": "Infant Education In recent years, researchers have come to understand the importance of early childhood development. Babies and toddlers are constantly learning about themselves and the world around them but structuring that learning can be difficult. Parents and educators have a great responsibility for the young lives that have been placed in their care. This can be overwhelming to new parents and they are left with many questions. Below we answer five frequently asked questions about infant education. How important is infant education? Infant education is essential for the success of your baby’s adult life. The first eight years of a child’s life can directly impact the developmental heights they will reach in adulthood. It is during this time that children are introduced to essential mental, emotional, and social skills. The first 24 months have proven to be of particular importance to cognitive development. Research conducted by the National Association for the Education of Young Children (NAEYC) and the National Institute for Early Education Research (NIEER) have devoted years of study to understanding the impact of early learning on children’s lives. The evidence presented in the last decade has been convincing enough for governments to design programs like the Voluntary Prekindergarten (VPK) to encourage parents to invest in their children’s education from a young age. How early can I start teaching my baby? Infant education starts before babies are born. This sounds surprising but research has shown that early exposure to music is linked to good memory, focus and advanced math skills in children. At 20 weeks old, a baby’s hearing is fully developed, and they are able to hear music and your voice. Playing gentle music, reading and speaking to your baby regularly can stimulate the baby’s brain development. How do I start teaching my newborn? Although it could feel like your newborn baby is just eating and sleeping, they are learning constantly too. Your newborn is learning critical communication skills by learning to communicate their needs to others. When reading stories and directing speech to your baby, focus on using different voices to keep them intrigued. This will help with their cognitive development. Sitting up and visual tracking are just two of the many skills that your child will be learning during their infancy. It is important to use creative and stimulating ways to encourage your child to engage with you, in a way that meets their development stages. How can I play with my baby to encourage development? Apart from reading and speaking to your child, a creative way to encourage your child’s development is through play. Children learn through play. The toys your infant is exposed to during infancy should be used for more than entertainment. Toys that encourage curiosity and stimulate their sense allow for cognitive and motor development too. Rice rattles, building blocks and plush toys are ideal to teach your infant about the world around them. A good toy paired with an enthusiastic adult can do wonders for your child’s development. What should I look for in a good infant daycare? Infant daycare fosters the development of social skills. When children are first separated from their primary caregiver, it can be overwhelming for the parent and baby, but experienced daycare teachers can help you through the process. A good daycare center will have fewer children per teacher, small group sizes and qualified teachers. Missing even one of these could limit your child’s development as they could miss out on quality, personalized care. https://www.providencechildrensacademy.com/the- importance-of-early-infant-education"
      },
      {
        "prompt": "....has/have a great responsibility for educating babies in their early life.",
        "options": [
          "The governments.",
          "The babies themselves.",
          "The parents.",
          "The daycare center.",
          "The researcher."
        ],
        "answer": 2,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 43",
        "passage": "Infant Education In recent years, researchers have come to understand the importance of early childhood development. Babies and toddlers are constantly learning about themselves and the world around them but structuring that learning can be difficult. Parents and educators have a great responsibility for the young lives that have been placed in their care. This can be overwhelming to new parents and they are left with many questions. Below we answer five frequently asked questions about infant education. How important is infant education? Infant education is essential for the success of your baby’s adult life. The first eight years of a child’s life can directly impact the developmental heights they will reach in adulthood. It is during this time that children are introduced to essential mental, emotional, and social skills. The first 24 months have proven to be of particular importance to cognitive development. Research conducted by the National Association for the Education of Young Children (NAEYC) and the National Institute for Early Education Research (NIEER) have devoted years of study to understanding the impact of early learning on children’s lives. The evidence presented in the last decade has been convincing enough for governments to design programs like the Voluntary Prekindergarten (VPK) to encourage parents to invest in their children’s education from a young age. How early can I start teaching my baby? Infant education starts before babies are born. This sounds surprising but research has shown that early exposure to music is linked to good memory, focus and advanced math skills in children. At 20 weeks old, a baby’s hearing is fully developed, and they are able to hear music and your voice. Playing gentle music, reading and speaking to your baby regularly can stimulate the baby’s brain development. How do I start teaching my newborn? Although it could feel like your newborn baby is just eating and sleeping, they are learning constantly too. Your newborn is learning critical communication skills by learning to communicate their needs to others. When reading stories and directing speech to your baby, focus on using different voices to keep them intrigued. This will help with their cognitive development. Sitting up and visual tracking are just two of the many skills that your child will be learning during their infancy. It is important to use creative and stimulating ways to encourage your child to engage with you, in a way that meets their development stages. How can I play with my baby to encourage development? Apart from reading and speaking to your child, a creative way to encourage your child’s development is through play. Children learn through play. The toys your infant is exposed to during infancy should be used for more than entertainment. Toys that encourage curiosity and stimulate their sense allow for cognitive and motor development too. Rice rattles, building blocks and plush toys are ideal to teach your infant about the world around them. A good toy paired with an enthusiastic adult can do wonders for your child’s development. What should I look for in a good infant daycare? Infant daycare fosters the development of social skills. When children are first separated from their primary caregiver, it can be overwhelming for the parent and baby, but experienced daycare teachers can help you through the process. A good daycare center will have fewer children per teacher, small group sizes and qualified teachers. Missing even one of these could limit your child’s development as they could miss out on quality, personalized care. https://www.providencechildrensacademy.com/the- importance-of-early-infant-education"
      },
      {
        "prompt": "What skill of a baby can be developed in an infant daycare?",
        "options": [
          "Emotional skill.",
          "Social skill.",
          "Negotiating skill.",
          "Communication skill.",
          "Math skill."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 44",
        "passage": "Infant Education In recent years, researchers have come to understand the importance of early childhood development. Babies and toddlers are constantly learning about themselves and the world around them but structuring that learning can be difficult. Parents and educators have a great responsibility for the young lives that have been placed in their care. This can be overwhelming to new parents and they are left with many questions. Below we answer five frequently asked questions about infant education. How important is infant education? Infant education is essential for the success of your baby’s adult life. The first eight years of a child’s life can directly impact the developmental heights they will reach in adulthood. It is during this time that children are introduced to essential mental, emotional, and social skills. The first 24 months have proven to be of particular importance to cognitive development. Research conducted by the National Association for the Education of Young Children (NAEYC) and the National Institute for Early Education Research (NIEER) have devoted years of study to understanding the impact of early learning on children’s lives. The evidence presented in the last decade has been convincing enough for governments to design programs like the Voluntary Prekindergarten (VPK) to encourage parents to invest in their children’s education from a young age. How early can I start teaching my baby? Infant education starts before babies are born. This sounds surprising but research has shown that early exposure to music is linked to good memory, focus and advanced math skills in children. At 20 weeks old, a baby’s hearing is fully developed, and they are able to hear music and your voice. Playing gentle music, reading and speaking to your baby regularly can stimulate the baby’s brain development. How do I start teaching my newborn? Although it could feel like your newborn baby is just eating and sleeping, they are learning constantly too. Your newborn is learning critical communication skills by learning to communicate their needs to others. When reading stories and directing speech to your baby, focus on using different voices to keep them intrigued. This will help with their cognitive development. Sitting up and visual tracking are just two of the many skills that your child will be learning during their infancy. It is important to use creative and stimulating ways to encourage your child to engage with you, in a way that meets their development stages. How can I play with my baby to encourage development? Apart from reading and speaking to your child, a creative way to encourage your child’s development is through play. Children learn through play. The toys your infant is exposed to during infancy should be used for more than entertainment. Toys that encourage curiosity and stimulate their sense allow for cognitive and motor development too. Rice rattles, building blocks and plush toys are ideal to teach your infant about the world around them. A good toy paired with an enthusiastic adult can do wonders for your child’s development. What should I look for in a good infant daycare? Infant daycare fosters the development of social skills. When children are first separated from their primary caregiver, it can be overwhelming for the parent and baby, but experienced daycare teachers can help you through the process. A good daycare center will have fewer children per teacher, small group sizes and qualified teachers. Missing even one of these could limit your child’s development as they could miss out on quality, personalized care. https://www.providencechildrensacademy.com/the- importance-of-early-infant-education"
      },
      {
        "prompt": "The author points out that artificial food ….",
        "options": [
          "will unfortunately be deficient in vitamins.",
          "can be economically and easily produced.",
          "is not practical but it is delicious.",
          "may provide a solution to the problem of a world food shortage.",
          "will appeal greatly to the majority of people."
        ],
        "answer": 3,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 48",
        "passage": "It is to be expected-that, by the year 2050, people’s eating habits will have changed beyond recognition. With a world-wide growth in population very many new mechanical and scientific methods will come into being, to step up food production. There may well be an end to food as we know it today. In fact, meals, as we know them, may become a thing of the past. Food constituents and vitamins may be taken in the form of capsules, tablets and pills. The thought of these highly artificial food constituents replacing present day foods may not be very relishing, but they may be the answer to food shortage and world famine."
      },
      {
        "prompt": "The main point emphasized in the passage is that ….",
        "options": [
          "present-day eating habits must be preserved.",
          "in the twenty-first century the wide- spread use of artificial food will be inevitable.",
          "famine and food shortage in the world can only be overcome by reducing the population growth rate.",
          "artificial foods need not conflict with traditional eating habits.",
          "mechanical and scientific methods are indispensable for the production of vitamins."
        ],
        "answer": 1,
        "explanation": "",
        "source": "SNBT 2026, Literasi Bahasa Inggris, nomor 49",
        "passage": "It is to be expected-that, by the year 2050, people’s eating habits will have changed beyond recognition. With a world-wide growth in population very many new mechanical and scientific methods will come into being, to step up food production. There may well be an end to food as we know it today. In fact, meals, as we know them, may become a thing of the past. Food constituents and vitamins may be taken in the form of capsules, tablets and pills. The thought of these highly artificial food constituents replacing present day foods may not be very relishing, but they may be the answer to food shortage and world famine."
      }
    ]
  }
}

export function getSnbtQuestions(courseId: string, chapter: string): SnbtQuestion[] | null {
  const list = SNBT_BANK[courseId]?.[chapter.trim().toLowerCase()]
  return list && list.length ? list : null
}
