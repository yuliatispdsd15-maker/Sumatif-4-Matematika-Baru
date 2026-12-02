import { Question } from '../types';
import imgPendudukDesa from '../assets/images/mat_cacah_penduduk_1796189084983.jpg';
import imgPanenPadi from '../assets/images/mat_cacah_panen_padi_1796189085975.jpg';
import imgKuePecahan from '../assets/images/mat_pecahan_pizza_kue_1796189086004.jpg';
import imgBotolDesimal from '../assets/images/mat_desimal_botol_ukur_1796189087226.jpg';
import imgPitaUkur from '../assets/images/mat_pecahan_pita_ukur_1796189087969.jpg';
import imgPetaSkala from '../assets/images/mat_rasio_peta_skala_1796189088074.jpg';
import imgApelJeruk from '../assets/images/rasio_apel_jeruk_1795665443610.jpg';
import imgCatWarna from '../assets/images/rasio_cat_warna_1795665445387.jpg';
import imgSirupAir from '../assets/images/rasio_sirup_air_1795665443687.jpg';
import imgLarutanGula from '../assets/images/rasio_larutan_gula_1795665445586.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. PILIHAN GANDA (10 SOAL: No. 1 - 10)
  // =========================================================================

  // --- Bilangan Cacah sampai 1.000.000 (Soal 1 [BERGAMBAR] - 2) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Bilangan Cacah sampai 1.000.000',
    difficulty: 'Mudah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    imageUrl: imgPendudukDesa,
    imageCaption: 'Papan Informasi Jumlah Penduduk Desa Cupel (124.500), Desa Tegalbadeng (142.050), dan Desa Pengambengan (128.450)',
    text: 'Perhatikan papan informasi jumlah penduduk tiga desa pada gambar di atas!\n\nSelisih jumlah penduduk antara desa yang berpenduduk paling banyak dan desa yang berpenduduk paling sedikit adalah...',
    options: [
      { id: 'A', text: '13.600 jiwa' },
      { id: 'B', text: '17.550 jiwa' },
      { id: 'C', text: '24.550 jiwa' },
      { id: 'D', text: '39.500 jiwa' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dari papan informasi: Desa Tegalbadeng = 142.050 jiwa (paling banyak), Desa Pengambengan = 128.450 jiwa, dan Desa Cupel = 124.500 jiwa (paling sedikit). Selisihnya = 142.050 - 124.500 = 17.550 jiwa.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Bilangan Cacah sampai 1.000.000',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    text: 'Koperasi SDN 2 Cupel memiliki saldo kas sebesar Rp875.000. Pada awal semester, koperasi membeli 15 paket buku matematika seharga Rp28.500 per paket dan perlengkapan olahraga seharga Rp195.000.\n\nSisa saldo kas koperasi setelah seluruh pembelian tersebut adalah...',
    options: [
      { id: 'A', text: 'Rp242.500' },
      { id: 'B', text: 'Rp252.500' },
      { id: 'C', text: 'Rp262.500' },
      { id: 'D', text: 'Rp280.000' },
    ],
    correctAnswer: 'B',
    explanation:
      'Harga 15 paket buku = 15 × Rp28.500 = Rp427.500. Total pengeluaran = Rp427.500 + Rp195.000 = Rp622.500. Sisa saldo = Rp875.000 - Rp622.500 = Rp252.500.',
  },

  // --- Pecahan dan Desimal (Soal 3 [BERGAMBAR] - 6) ---
  {
    id: 3,
    type: 'pg',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    imageUrl: imgKuePecahan,
    imageCaption: 'Dua loyang kue bolu berukuran sama: Loyang A tersisa 5/8 bagian dan Loyang B tersisa 3/4 bagian',
    text: 'Ibu membuat dua loyang kue bolu dengan ukuran yang sama seperti tampak pada gambar. Loyang A masih tersisa 5/8 bagian dan Loyang B masih tersisa 3/4 bagian.\n\nJika seluruh sisa kue dari kedua loyang tersebut digabungkan menjadi satu, banyak kue seluruhnya adalah...',
    options: [
      { id: 'A', text: '8/12 bagian' },
      { id: 'B', text: '1 1/8 bagian' },
      { id: 'C', text: '1 3/8 bagian' },
      { id: 'D', text: '1 5/8 bagian' },
    ],
    correctAnswer: 'C',
    explanation:
      'Samakan penyebut menjadi 8: 3/4 = 6/8. Jumlah sisa kue = 5/8 + 6/8 = 11/8 = 1 3/8 bagian.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    text: 'Bu Yuliati menyiapkan 4 1/2 kg gula pasir untuk kegiatan praktik memasak siswa kelas 6. Gula pasir tersebut dibagi rata ke dalam beberapa kantong plastik kecil yang masing-masing berisi 3/4 kg.\n\nBanyak kantong plastik kecil yang diperlukan Bu Yuliati adalah...',
    options: [
      { id: 'A', text: '4 kantong' },
      { id: 'B', text: '5 kantong' },
      { id: 'C', text: '6 kantong' },
      { id: 'D', text: '8 kantong' },
    ],
    correctAnswer: 'C',
    explanation:
      '4 1/2 ÷ 3/4 = 9/2 ÷ 3/4 = 9/2 × 4/3 = 36/6 = 6 kantong plastik.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    imageUrl: imgBotolDesimal,
    imageCaption: 'Takaran jus pada tiga gelas ukur: Jus Jeruk 0,75 L, Jus Jeruk Nipis 1,25 L, dan Jus Berry 0,50 L',
    text: 'Perhatikan takaran masing-masing jus yang tertera di bawah gelas ukur pada gambar (Jus Jeruk 0,75 L, Jus Jeruk Nipis 1,25 L, dan Jus Berry 0,50 L).\n\nSeluruh jus tersebut dicampur menjadi satu ke dalam wadah besar, kemudian dituangkan ke dalam gelas-gelas saji berukuran 0,25 liter hingga habis. Banyak gelas saji yang terisi penuh adalah...',
    options: [
      { id: 'A', text: '8 gelas' },
      { id: 'B', text: '10 gelas' },
      { id: 'C', text: '12 gelas' },
      { id: 'D', text: '15 gelas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Total volume jus = 0,75 + 1,25 + 0,50 = 2,50 liter. Banyak gelas saji = 2,50 ÷ 0,25 = 10 gelas.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sukar',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    text: 'Pak Komang memanen 24,5 kg jeruk dari kebunnya. Sebanyak 2/5 bagian dari hasil panen dijual ke pasar, 4,2 kg dibagikan kepada tetangga, dan sisanya dikemas rata ke dalam 4 keranjang kecil.\n\nBerat jeruk pada setiap keranjang kecil adalah...',
    options: [
      { id: 'A', text: '2,125 kg' },
      { id: 'B', text: '2,425 kg' },
      { id: 'C', text: '2,625 kg' },
      { id: 'D', text: '3,500 kg' },
    ],
    correctAnswer: 'C',
    explanation:
      'Jeruk yang dijual = 2/5 × 24,5 = 0,4 × 24,5 = 9,8 kg. Sisa jeruk = 24,5 - 9,8 - 4,2 = 10,5 kg. Dibagi 4 keranjang = 10,5 ÷ 4 = 2,625 kg per keranjang.',
  },

  // --- Rasio (Soal 7 [BERGAMBAR] - 10) ---
  {
    id: 7,
    type: 'pg',
    topic: 'Rasio',
    difficulty: 'Mudah',
    elemen: 'Aljabar',
    levelKognitif: 'L1',
    imageUrl: imgApelJeruk,
    imageCaption: 'Keranjang buah berisi 6 buah apel merah dan 6 buah jeruk',
    text: 'Perhatikan keranjang buah pada gambar yang berisi 6 apel merah dan 6 jeruk.\n\nJika Ibu menambahkan 3 buah apel merah lagi ke dalam keranjang tersebut sementara jumlah jeruk tetap, rasio paling sederhana antara banyak apel merah dan banyak jeruk sekarang adalah...',
    options: [
      { id: 'A', text: '2 : 3' },
      { id: 'B', text: '3 : 2' },
      { id: 'C', text: '3 : 4' },
      { id: 'D', text: '9 : 15' },
    ],
    correctAnswer: 'B',
    explanation:
      'Apel mula-mula = 6, ditambah 3 menjadi 9 buah. Jeruk tetap 6 buah. Rasio apel : jeruk = 9 : 6. Disederhanakan dengan membagi keduanya dengan 3 menjadi 3 : 2.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Rasio',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    imageUrl: imgPetaSkala,
    imageCaption: 'Denah rute dari SDN 2 Cupel menuju Perpustakaan dengan jarak pada peta 6 cm dan skala 1 : 50.000',
    text: 'Perhatikan denah rute perjalanan siswa dari SDN 2 Cupel menuju Perpustakaan pada gambar!\n\nJika jarak pada denah adalah 6 cm dengan skala 1 : 50.000, jarak sebenarnya antara SDN 2 Cupel dan Perpustakaan adalah...',
    options: [
      { id: 'A', text: '0,3 km' },
      { id: 'B', text: '3 km' },
      { id: 'C', text: '30 km' },
      { id: 'D', text: '300 km' },
    ],
    correctAnswer: 'B',
    explanation:
      'Jarak sebenarnya = Jarak peta × Penyebut skala = 6 cm × 50.000 = 300.000 cm. Karena 1 km = 100.000 cm, maka 300.000 cm = 3 km.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Rasio',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    text: 'Perbandingan uang tabungan Raka dan Sinta adalah 3 : 5. Jika selisih uang tabungan mereka adalah Rp24.000, maka jumlah uang tabungan Raka dan Sinta seluruhnya adalah...',
    options: [
      { id: 'A', text: 'Rp60.000' },
      { id: 'B', text: 'Rp72.000' },
      { id: 'C', text: 'Rp84.000' },
      { id: 'D', text: 'Rp96.000' },
    ],
    correctAnswer: 'D',
    explanation:
      'Selisih perbandingan = 5 - 3 = 2 bagian bernilai Rp24.000, sehingga 1 bagian = Rp12.000. Jumlah perbandingan = 3 + 5 = 8 bagian = 8 × Rp12.000 = Rp96.000.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Rasio',
    difficulty: 'Sukar',
    elemen: 'Aljabar',
    levelKognitif: 'L3',
    text: 'Untuk membuat 4 loyang kue kering, Ibu membutuhkan 600 gram tepung terigu dan 240 gram mentega. Jika Ibu memiliki persediaan 1,5 kg tepung terigu yang semuanya akan dihabiskan dengan perbandingan resep yang sama, banyak loyang kue yang dapat dibuat dan mentega yang diperlukan berturut-turut adalah...',
    options: [
      { id: 'A', text: '8 loyang dan 480 gram mentega' },
      { id: 'B', text: '10 loyang dan 500 gram mentega' },
      { id: 'C', text: '10 loyang dan 600 gram mentega' },
      { id: 'D', text: '12 loyang dan 720 gram mentega' },
    ],
    correctAnswer: 'C',
    explanation:
      '1,5 kg = 1.500 gram. Setiap 1 loyang membutuhkan 600 ÷ 4 = 150 gram tepung dan 240 ÷ 4 = 60 gram mentega. Dengan 1.500 gram tepung dapat dibuat 1.500 ÷ 150 = 10 loyang kue, yang membutuhkan mentega sebanyak 10 × 60 = 600 gram.',
  },

  // =========================================================================
  // 2. PILIHAN GANDA KOMPLEKS / PGK (5 SOAL: No. 11 - 15) — 3 Opsi Jawaban
  // =========================================================================

  // --- Bilangan Cacah sampai 1.000.000 (Soal 11 [BERGAMBAR]) ---
  {
    id: 11,
    type: 'pgk',
    topic: 'Bilangan Cacah sampai 1.000.000',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    imageUrl: imgPanenPadi,
    imageCaption: 'Data Lumbung Padi Desa Sari Makmur: Hasil Panen 485.000 kg, Terjual 237.500 kg, Cadangan Desa 42.500 kg',
    text: 'Perhatikan data hasil panen pada gambar Lumbung Padi Desa Sari Makmur!\n\nPilihlah SEMUA pernyataan yang BENAR sesuai data pada gambar! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Jumlah padi yang terjual dan disimpan sebagai cadangan desa seluruhnya adalah 280.000 kg' },
      { id: 'B', text: 'Sisa hasil panen padi yang belum terjual dan bukan cadangan desa adalah 205.000 kg' },
      { id: 'C', text: 'Angka 8 pada bilangan hasil panen 485.000 menempati nilai tempat ratusan ribu' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '- Opsi A benar: 237.500 + 42.500 = 280.000 kg.\n- Opsi B benar: 485.000 - 280.000 = 205.000 kg.\n- Opsi C salah: Pada bilangan 485.000, angka 4 menempati ratusan ribu dan angka 8 menempati puluhan ribu.',
  },

  // --- Pecahan dan Desimal (Soal 12 [BERGAMBAR] & 13) ---
  {
    id: 12,
    type: 'pgk',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    imageUrl: imgPitaUkur,
    imageCaption: 'Tiga potongan pita berwarna: Pita Merah 2 1/2 m, Pita Biru 1,75 m, dan Pita Hijau 3/4 m',
    text: 'Perhatikan panjang ketiga pita warna pada gambar di atas (Pita Merah 2 1/2 m, Pita Biru 1,75 m, dan Pita Hijau 3/4 m)!\n\nPilihlah SEMUA pernyataan yang TEPAT berdasarkan panjang pita tersebut! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Jika ketiga pita disambungkan memanjang, total panjang seluruhnya adalah 5 meter' },
      { id: 'B', text: 'Selisih panjang pita merah dan pita hijau sama dengan panjang pita biru' },
      { id: 'C', text: 'Pita hijau lebih panjang daripada setengah panjang pita biru' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '- Opsi A benar: 2,5 m + 1,75 m + 0,75 m = 5,00 meter.\n- Opsi B benar: Selisih pita merah dan hijau = 2,5 - 0,75 = 1,75 meter (tepat sama dengan panjang pita biru).\n- Opsi C salah: Setengah pita biru = 1,75 ÷ 2 = 0,875 m, lebih panjang daripada pita hijau (0,75 m).',
  },
  {
    id: 13,
    type: 'pgk',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sukar',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    text: 'Di koperasi sekolah tersedia persediaan beras sebanyak 11,25 kg pada karung pertama dan 8 3/4 kg pada karung kedua. Seluruh beras tersebut akan dikemas ulang menjadi paket kecil berisi 1,25 kg per bungkus untuk kegiatan bakti sosial.\n\nPilihlah SEMUA pernyataan yang BENAR! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Total seluruh persediaan beras dari kedua karung adalah 19,5 kg' },
      { id: 'B', text: 'Selisih berat beras antara karung pertama dan karung kedua adalah 2,5 kg' },
      { id: 'C', text: 'Banyak paket beras berukuran 1,25 kg yang dapat dibuat adalah 16 bungkus' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      '- Karung pertama = 11,25 kg, karung kedua = 8 3/4 kg = 8,75 kg.\n- Opsi A salah: Total beras = 11,25 + 8,75 = 20 kg.\n- Opsi B benar: Selisih = 11,25 - 8,75 = 2,5 kg.\n- Opsi C benar: Banyak paket = 20 ÷ 1,25 = 16 bungkus.',
  },

  // --- Rasio (Soal 14 [BERGAMBAR] & 15) ---
  {
    id: 14,
    type: 'pgk',
    topic: 'Rasio',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    imageUrl: imgCatWarna,
    imageCaption: 'Pencampuran cat biru dan cat putih dengan rasio 2 : 5 untuk menghasilkan warna biru muda',
    text: 'Untuk mengecat dinding kelas 6 SDN 2 Cupel dengan warna biru muda seperti pada gambar, setiap 2 liter cat biru harus dicampur dengan 5 liter cat putih.\n\nPilihlah SEMUA pernyataan campuran yang menghasilkan warna biru muda yang sama! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Menggunakan 6 liter cat biru dan 15 liter cat putih akan menghasilkan 21 liter cat biru muda' },
      { id: 'B', text: 'Jika tersedia 20 liter cat putih, maka cat biru yang harus dicampurkan adalah 10 liter' },
      { id: 'C', text: 'Dalam 35 liter cat biru muda siap pakai, terkandung 10 liter cat biru dan 25 liter cat putih' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '- Opsi A benar: 6 : 15 disederhanakan (dibagi 3) menjadi 2 : 5, dengan total 6 + 15 = 21 liter.\n- Opsi B salah: Untuk 20 liter cat putih (4 × 5), diperlukan 4 × 2 = 8 liter cat biru, bukan 10 liter.\n- Opsi C benar: 10 : 25 = 2 : 5, dan jumlahnya 10 + 25 = 35 liter.',
  },
  {
    id: 15,
    type: 'pgk',
    topic: 'Rasio',
    difficulty: 'Sukar',
    elemen: 'Aljabar',
    levelKognitif: 'L3',
    text: 'Dalam kegiatan ekstrakurikuler pramuka kelas 6 SDN 2 Cupel, rasio banyak siswa laki-laki terhadap siswa perempuan adalah 4 : 5. Diketahui jumlah seluruh peserta pramuka saat ini adalah 36 anak.\n\nPilihlah SEMUA pernyataan yang BENAR mengenai peserta pramuka tersebut! (Bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Banyak siswa perempuan yang mengikuti pramuka saat ini adalah 20 anak' },
      { id: 'B', text: 'Selisih banyak siswa perempuan dan siswa laki-laki adalah 4 anak' },
      { id: 'C', text: 'Jika ada 4 siswa laki-laki baru yang bergabung, rasio siswa laki-laki terhadap perempuan menjadi 1 : 1' },
    ],
    correctAnswer: ['A', 'B', 'C'],
    explanation:
      'Total bagian rasio = 4 + 5 = 9 bagian untuk 36 anak (1 bagian = 4 anak). Maka laki-laki = 4 × 4 = 16 anak dan perempuan = 5 × 4 = 20 anak.\n- Opsi A benar (20 siswa perempuan).\n- Opsi B benar (selisih = 20 - 16 = 4 anak).\n- Opsi C benar (16 + 4 = 20 anak laki-laki, sehingga 20 : 20 = 1 : 1).',
  },

  // =========================================================================
  // 3. PGK KATEGORI BENAR / SALAH (5 SOAL: No. 16 - 20) — 2 Pernyataan
  // =========================================================================

  // --- Bilangan Cacah sampai 1.000.000 (Soal 16) ---
  {
    id: 16,
    type: 'pgk_kategori',
    topic: 'Bilangan Cacah sampai 1.000.000',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    text: 'Bacalah informasi berikut!\n\nSelama tahun 2026, Perpustakaan Daerah Kabupaten Jembrana mencatat jumlah pengunjung pada semester pertama sebanyak 348.750 orang dan pada semester kedua sebanyak 412.250 orang.\n\nTentukan apakah masing-masing pernyataan berikut bernilai BENAR atau SALAH!',
    statements: [
      {
        id: 's1',
        text: 'Total pengunjung perpustakaan sepanjang tahun 2026 adalah 761.000 orang.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Selisih jumlah pengunjung antara semester kedua dan semester pertama adalah 73.500 orang.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1) Total pengunjung = 348.750 + 412.250 = 761.000 orang (Benar).\n2) Selisih = 412.250 - 348.750 = 63.500 orang, bukan 73.500 orang (Salah).',
  },

  // --- Pecahan dan Desimal (Soal 17 & 18 [BERGAMBAR]) ---
  {
    id: 17,
    type: 'pgk_kategori',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sedang',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    text: 'Cermatilah soal cerita berikut!\n\nTiga orang siswa mengikuti latihan lari dengan catatan jarak lintasan yang ditempuh dalam 10 menit pertama: Ayu menempuh 3/4 bagian lintasan, Bagus menempuh 0,8 bagian lintasan, dan Candra menempuh 70% bagian lintasan.\n\nTentukan nilai kebenaran (BENAR atau SALAH) untuk setiap pernyataan di bawah ini!',
    statements: [
      {
        id: 's1',
        text: 'Siswa yang menempuh jarak paling jauh dalam 10 menit pertama adalah Bagus.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Selisih bagian lintasan yang ditempuh Bagus dan Candra adalah 0,1 bagian lintasan.',
        correctAnswer: true,
      },
    ],
    explanation:
      'Ubah semua ke desimal: Ayu = 3/4 = 0,75; Bagus = 0,80; Candra = 70% = 0,70.\n1) Bagus (0,80) paling besar, sehingga jaraknya paling jauh (Benar).\n2) Selisih Bagus dan Candra = 0,80 - 0,70 = 0,10 = 0,1 bagian lintasan (Benar).',
  },
  {
    id: 18,
    type: 'pgk_kategori',
    topic: 'Pecahan dan Desimal',
    difficulty: 'Sukar',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    imageUrl: imgSirupAir,
    imageCaption: 'Botol sirup jeruk dan gelas ukur air untuk meracik 1 teko minuman (0,25 L sirup + 1,5 L air)',
    text: 'Perhatikan gambar bahan minuman segar di atas!\n\nUntuk acara perpisahan kelas 6, setiap 1 teko minuman segar dibuat dengan mencampurkan 0,25 liter sirup jeruk dan 1,5 liter air mineral. Ibu guru akan membuat tepat 4 teko minuman segar.\n\nTentukan apakah setiap pernyataan berikut BENAR atau SALAH!',
    statements: [
      {
        id: 's1',
        text: 'Total sirup jeruk yang dibutuhkan untuk membuat 4 teko minuman adalah 1 liter.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Total volume campuran sirup dan air untuk 4 teko minuman adalah 6 liter.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1) Sirup untuk 4 teko = 4 × 0,25 liter = 1 liter (Benar).\n2) Air untuk 4 teko = 4 × 1,5 liter = 6 liter, sehingga total volume campuran = 1 + 6 = 7 liter, bukan 6 liter (Salah).',
  },

  // --- Rasio (Soal 19 [BERGAMBAR] & 20) ---
  {
    id: 19,
    type: 'pgk_kategori',
    topic: 'Rasio',
    difficulty: 'Sedang',
    elemen: 'Aljabar',
    levelKognitif: 'L2',
    imageUrl: imgLarutanGula,
    imageCaption: 'Takaran larutan manis: 3 gelas air putih dipasangkan dengan 4 sendok makan gula pasir',
    text: 'Perhatikan gambar 3 gelas air dan gula pasir di atas meja!\n\nUntuk membuat larutan manis dengan rasa yang pas, setiap 3 gelas air dilarutkan dengan 4 sendok makan gula pasir.\n\nTentukan nilai BENAR atau SALAH untuk kedua pernyataan berikut!',
    statements: [
      {
        id: 's1',
        text: 'Jika menggunakan 6 gelas air dengan rasa yang sama, dibutuhkan 10 sendok makan gula pasir.',
        correctAnswer: false,
      },
      {
        id: 's2',
        text: 'Jika menggunakan 12 sendok makan gula pasir, dibutuhkan 9 gelas air agar rasa manisnya tetap sama.',
        correctAnswer: true,
      },
    ],
    explanation:
      'Rasio air : gula = 3 gelas : 4 sendok.\n1) Untuk 6 gelas air (2 × 3), dibutuhkan 2 × 4 = 8 sendok gula, bukan 10 sendok (Salah).\n2) Untuk 12 sendok gula (3 × 4), dibutuhkan 3 × 3 = 9 gelas air (Benar).',
  },
  {
    id: 20,
    type: 'pgk_kategori',
    topic: 'Rasio',
    difficulty: 'Sukar',
    elemen: 'Aljabar',
    levelKognitif: 'L3',
    text: 'Bacalah masalah penalaran rasio jarak dan waktu berikut!\n\nSebuah mobil keluarga menempuh perjalanan dari Jembrana ke Denpasar sejauh 96 km dalam waktu 1,5 jam dengan kecepatan tetap.\n\nTentukan kebenaran (BENAR atau SALAH) untuk setiap pernyataan di bawah ini!',
    statements: [
      {
        id: 's1',
        text: 'Rasio jarak terhadap waktu tempuh (kecepatan rata-rata mobil tersebut) adalah 60 km per jam.',
        correctAnswer: false,
      },
      {
        id: 's2',
        text: 'Dengan kecepatan tetap tersebut, jarak yang dapat ditempuh mobil selama 2,5 jam adalah 160 km.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1) Kecepatan rata-rata = 96 km ÷ 1,5 jam = 64 km/jam, bukan 60 km/jam (Salah).\n2) Jarak selama 2,5 jam = 64 km/jam × 2,5 jam = 160 km (Benar).',
  },
];
