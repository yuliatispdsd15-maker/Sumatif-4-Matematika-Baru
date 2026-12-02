import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 6) Mata Pelajaran Matematika
 * SDN 2 Cupel - Tahun Ajaran 2026/2027
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 20 butir soal Kurikulum Merdeka (Matematika Kelas 6)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membaca, membandingkan, dan menghitung selisih bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan ilustrasi papan informasi jumlah penduduk tiga desa, peserta didik dapat menentukan selisih penduduk desa terbanyak dan tersedikit dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan masalah operasi hitung campuran bilangan cacah sampai 1.000.000 dalam konteks keuangan sekolah.',
    indikatorSoal:
      'Disajikan soal cerita pembelian paket buku dan perlengkapan olahraga koperasi sekolah, peserta didik dapat menghitung sisa saldo kas dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat melakukan operasi penjumlahan pecahan berbeda penyebut melalui model gambar.',
    indikatorSoal:
      'Disajikan gambar dua loyang kue yang menunjukkan pecahan 5/8 dan 3/4, peserta didik dapat menentukan jumlah gabungan sisa kue dalam bentuk pecahan campuran.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan masalah pembagian pecahan campuran dengan pecahan biasa dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan soal cerita pembagian 4 1/2 kg gula pasir ke dalam kemasan 3/4 kg, peserta didik dapat menghitung banyak kantong plastik yang diperlukan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat melakukan operasi hitung penjumlahan dan pembagian bilangan desimal dalam konteks pengukuran volume.',
    indikatorSoal:
      'Disajikan gambar tiga gelas ukur berisi jus dalam satuan liter desimal, peserta didik dapat menentukan banyak gelas saji berukuran 0,25 liter yang terisi penuh.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memecahkan masalah penalaran bertingkat yang melibatkan pecahan, pengurangan, dan pembagian desimal.',
    indikatorSoal:
      'Disajikan soal cerita hasil panen jeruk 24,5 kg yang sebagian dijual dan dibagikan, peserta didik dapat menentukan berat rata-rata sisa jeruk per keranjang.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan dan menyederhanakan rasio dua besaran berdasarkan stimulus visual.',
    indikatorSoal:
      'Disajikan gambar keranjang berisi 6 apel dan 6 jeruk, peserta didik dapat menentukan rasio paling sederhana setelah terjadi penambahan jumlah apel.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan konsep rasio skala peta untuk menentukan jarak sebenarnya.',
    indikatorSoal:
      'Disajikan gambar denah rute SDN 2 Cupel ke Perpustakaan dengan jarak peta 6 cm dan skala 1 : 50.000, peserta didik dapat menghitung jarak sebenarnya dalam km.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan masalah perbandingan rasio yang diketahui selisih nilainya.',
    indikatorSoal:
      'Disajikan soal cerita rasio tabungan dua siswa (3 : 5) beserta selisih nominalnya, peserta didik dapat menghitung jumlah total tabungan kedua siswa.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis dan menerapkan perbandingan senilai multi-bahan pada masalah kontekstual.',
    indikatorSoal:
      'Disajikan informasi kebutuhan tepung dan mentega untuk 4 loyang kue, peserta didik dapat menentukan banyak loyang dan mentega untuk 1,5 kg tepung.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi operasi hitung serta nilai tempat bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan gambar data lumbung padi desa (485.000 kg) dan 3 pilihan pernyataan, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan dan mengoperasikan pecahan campuran serta desimal pada pengukuran panjang.',
    indikatorSoal:
      'Disajikan gambar tiga pita berukuran 2 1/2 m, 1,75 m, dan 3/4 m beserta 3 pernyataan, peserta didik dapat memilih semua pernyataan yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memecahkan masalah penalaran konversi pecahan campuran ke desimal serta pembagian desimal.',
    indikatorSoal:
      'Disajikan soal cerita pengemasan dua karung beras ke paket 1,25 kg beserta 3 pernyataan, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi dan mengevaluasi rasio ekuivalen (senilai) dalam konteks campuran.',
    indikatorSoal:
      'Disajikan gambar pencampuran cat biru dan putih (2 : 5) beserta 3 pernyataan kombinasi takaran, peserta didik dapat memilih semua campuran yang senilai.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis perubahan rasio bagian terhadap keseluruhan akibat penambahan anggota kelompok.',
    indikatorSoal:
      'Disajikan soal cerita rasio siswa laki-laki dan perempuan pramuka (4 : 5) berjumlah 36 anak beserta 3 pernyataan, peserta didik dapat memilih semua pernyataan benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi hasil penjumlahan dan pengurangan bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan data jumlah pengunjung perpustakaan dua semester beserta 2 pernyataan, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan dan menghitung selisih pecahan biasa, desimal, dan persen.',
    indikatorSoal:
      'Disajikan catatan jarak lari tiga siswa dalam bentuk 3/4, 0,8, dan 70% beserta 2 pernyataan, peserta didik dapat menentukan nilai Benar/Salah tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi perkalian dan penjumlahan bilangan desimal dalam konteks resep minuman.',
    indikatorSoal:
      'Disajikan gambar botol sirup dan gelas ukur air (0,25 L sirup dan 1,5 L air per teko) beserta 2 pernyataan, peserta didik dapat menilai Benar/Salah tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan kebenaran perbandingan senilai dalam konteks pembuatan larutan.',
    indikatorSoal:
      'Disajikan gambar larutan gula (3 gelas air : 4 sendok gula) beserta 2 pernyataan takaran baru, peserta didik dapat menentukan nilai Benar/Salah tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi rasio jarak terhadap waktu (kecepatan rata-rata) dan jarak tempuh lanjutan.',
    indikatorSoal:
      'Disajikan soal cerita perjalanan sejauh 96 km dalam 1,5 jam beserta 2 pernyataan, peserta didik dapat menentukan nilai Benar/Salah tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep matematika pada materi ${q.topic}.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan permasalahan kontekstual tentang ${q.topic}, peserta didik dapat menentukan penyelesaian yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('rasio') || t.includes('skala') || t.includes('perbandingan')) {
    return 'Aljabar';
  }
  if (t.includes('luas') || t.includes('volume') || t.includes('ukur')) {
    return 'Pengukuran';
  }
  if (t.includes('bangun') || t.includes('sudut') || t.includes('geometri')) {
    return 'Geometri';
  }
  return 'Bilangan';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
