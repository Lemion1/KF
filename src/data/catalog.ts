export type EventCategory =
  | 'Wedding'
  | 'Grand Opening'
  | 'Duka Cita'
  | 'Wisuda';

export type BoardType = 'Papan Single' | 'Papan Gandeng 2' | 'Papan Gandeng 3';

export interface CatalogProduct {
  id: string;
  code: string;
  name: string;
  category: EventCategory;
  boardType: BoardType;
  dimensions: string;
  // Placeholder price estimates; replace with actual store rates anytime.
  priceRange: string;
  isPricePlaceholder: boolean;
  summary: string;
  features: string[];
  // Replace image with localImagePath once WebP assets are placed in public/images/catalog/.
  image: string;
  localImagePath: string;
  alt: string;
  supportsCustomLogo: boolean;
}

export const catalogCategories: Array<'Semua' | EventCategory> = [
  'Semua',
  'Wedding',
  'Grand Opening',
  'Duka Cita',
  'Wisuda',
];

export const catalogProducts: CatalogProduct[] = [
  {
    id: 'kf-s01',
    code: 'KF-S01',
    name: 'Papan Bunga Wedding Elegan',
    category: 'Wedding',
    boardType: 'Papan Single',
    dimensions: '2 x 1,25 m',
    priceRange: 'Mulai Rp 350.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Komposisi bunga bernuansa pastel dan merah marun dengan huruf kontras untuk ucapan pernikahan di gedung maupun kediaman.',
    features: ['Rangka Single Kokoh', 'Huruf Suyok Rapi', 'Foto Jadi & Terpasang'],
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-s01.webp',
    alt: 'Rangkaian papan bunga ucapan pernikahan bernuansa hangat dan elegan',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-g201',
    code: 'KF-G201',
    name: 'Papan Gandeng 2 Wedding Klasik',
    category: 'Wedding',
    boardType: 'Papan Gandeng 2',
    dimensions: '4 x 1,25 m',
    priceRange: 'Mulai Rp 700.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Bentangan dua papan sambung untuk ucapan pernikahan keluarga besar atau pimpinan perusahaan agar tampil lebih menonjol di pintu masuk.',
    features: ['Lebar 4 Meter', 'Custom Logo Perusahaan', 'Prioritas Kirim Cepat'],
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-g201.webp',
    alt: 'Rangkaian bunga pernikahan berukuran lebar dengan nuansa krem dan hijau',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-g301',
    code: 'KF-G301',
    name: 'Papan Gandeng 3 Wedding VIP',
    category: 'Wedding',
    boardType: 'Papan Gandeng 3',
    dimensions: '6 x 1,25 m',
    priceRange: 'Mulai Rp 1.050.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Format tiga papan sambung untuk undangan kehormatan, pejabat, atau korporasi dengan ruang ekstra untuk logo dan gelar lengkap.',
    features: ['Bentangan 6 Meter', 'Tata Huruf Presisi', 'Bukti Foto 2 Tahap'],
    image:
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-g301.webp',
    alt: 'Dekorasi bunga pernikahan megah untuk tampilan papan gandeng tiga',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-s02',
    code: 'KF-S02',
    name: 'Papan Single Grand Opening Cerah',
    category: 'Grand Opening',
    boardType: 'Papan Single',
    dimensions: '2 x 1,25 m',
    priceRange: 'Mulai Rp 350.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Palet warna cerah dan jambul bunga penuh untuk peresmian toko, kafe, klinik, atau kantor cabang baru di Pekanbaru.',
    features: ['Palet Warna Brand', 'Bisa Pasang Logo', 'Siap Order 24 Jam'],
    image:
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-s02.webp',
    alt: 'Rangkaian bunga segar berwarna cerah untuk ucapan peresmian usaha',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-g202',
    code: 'KF-G202',
    name: 'Papan Gandeng 2 Corporate Opening',
    category: 'Grand Opening',
    boardType: 'Papan Gandeng 2',
    dimensions: '4 x 1,25 m',
    priceRange: 'Mulai Rp 750.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Dirancang khusus untuk ucapan selamat peresmian instansi, bank, atau mitra bisnis dengan penempatan logo perusahaan yang jelas.',
    features: ['Custom Warna Latar', 'Logo Cetak Tajam', 'Kirim Tepat Waktu'],
    image:
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-g202.webp',
    alt: 'Karangan bunga peresmian bisnis bernuansa cerah dan formal',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-g302',
    code: 'KF-G302',
    name: 'Papan Gandeng 3 Grand Launching',
    category: 'Grand Opening',
    boardType: 'Papan Gandeng 3',
    dimensions: '6 x 1,25 m',
    priceRange: 'Mulai Rp 1.100.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Papan tiga rangka dengan bunga penuh atas-bawah untuk acara peresmian berskala besar di area pusat kota maupun pinggiran Pekanbaru.',
    features: ['Bunga Penuh Atas-Bawah', 'Custom Desain & Logo', 'Foto Sebelum Kirim'],
    image:
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-g302.webp',
    alt: 'Rangkaian bunga warna-warni berukuran besar untuk acara peresmian',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-s03',
    code: 'KF-S03',
    name: 'Papan Single Duka Cita Khidmat',
    category: 'Duka Cita',
    boardType: 'Papan Single',
    dimensions: '2 x 1,25 m',
    priceRange: 'Mulai Rp 350.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Desain tenang dengan dominasi putih, kuning lembut, atau biru tua. Prioritas pengerjaan cepat termasuk order malam dan dini hari.',
    features: ['Prioritas Cepat 24 Jam', 'Nuansa Khidmat', 'Bukti Foto di Lokasi'],
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-s03.webp',
    alt: 'Bunga putih dan kuning lembut untuk ungkapan belasungkawa yang khidmat',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-g203',
    code: 'KF-G203',
    name: 'Papan Gandeng 2 Duka Cita Instansi',
    category: 'Duka Cita',
    boardType: 'Papan Gandeng 2',
    dimensions: '4 x 1,25 m',
    priceRange: 'Mulai Rp 700.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Menampung nama lengkap almarhum beserta jajaran direksi atau nama instansi pengirim dengan tata letak bersih dan mudah dibaca.',
    features: ['Muat Nama & Gelar Panjang', 'Logo Instansi Rapi', 'Proses Kilat 24 Jam'],
    image:
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-g203.webp',
    alt: 'Susunan bunga putih bersih untuk papan ucapan duka cita instansi',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-s04',
    code: 'KF-S04',
    name: 'Papan Single Wisuda & Selamat',
    category: 'Wisuda',
    boardType: 'Papan Single',
    dimensions: '2 x 1,25 m',
    priceRange: 'Mulai Rp 350.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Cocok untuk ucapan kelulusan sarjana, pelantikan jabatan, atau promosi kenaikan pangkat dengan pilihan warna segar.',
    features: ['Cocok Area Kampus & Hotel', 'Bisa Tulis Gelar Lengkap', 'Foto Terpasang'],
    image:
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-s04.webp',
    alt: 'Rangkaian bunga segar berwarna cerah untuk ucapan wisuda dan selamat',
    supportsCustomLogo: true,
  },
  {
    id: 'kf-g303',
    code: 'KF-G303',
    name: 'Papan Gandeng 3 Pelantikan & Serah Terima',
    category: 'Wisuda',
    boardType: 'Papan Gandeng 3',
    dimensions: '6 x 1,25 m',
    priceRange: 'Mulai Rp 1.050.000 (estimasi)',
    isPricePlaceholder: true,
    summary:
      'Format maksimal tiga papan untuk ucapan pelantikan pejabat, sertijab, atau kelulusan doktor dengan tampilan formal dan berwibawa.',
    features: ['Format 3 Papan Sambung', 'Custom Lambang Lembaga', 'Garansi Foto Lokasi'],
    image:
      'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/catalog/kf-g303.webp',
    alt: 'Rangkaian bunga elegan untuk ucapan selamat pelantikan dan wisuda',
    supportsCustomLogo: true,
  },
];
