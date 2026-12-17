export type EventCategory =
  | 'Wedding'
  | 'Grand Opening'
  | 'Duka Cita'
  | 'Wisuda';

export type BoardType = 'Papan Bunga Suyok' | 'Papan Bunga Styrofoam';

export interface CatalogProduct {
  id: string;
  name: string;
  category: EventCategory;
  boardType: BoardType;
  startingPrice: string;
  summary: string;
  features: string[];
  // Replace image with localImagePath once WebP assets are placed in public/images/catalog/.
  image: string;
  localImagePath: string;
  imagePositionClass?: string;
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

export const boardTypeOptions: BoardType[] = [
  'Papan Bunga Suyok',
  'Papan Bunga Styrofoam',
];

export const catalogProducts: CatalogProduct[] = [
  {
    id: 'sample-wedding-styrofoam-gandeng',
    name: 'Sample Papan Bunga Styrofoam Gandeng Wedding',
    category: 'Wedding',
    boardType: 'Papan Bunga Styrofoam',
    startingPrice: 'Mulai Rp 500.000 (custom gandeng)',
    summary:
      'Format styrofoam gandeng berwibawa untuk tamu VIP atau pejabat, tampil menonjol dengan bunga penuh di pintu acara.',
    features: ['Format styrofoam gandeng', 'Bunga penuh atas dan samping', 'Foto jadi & terpasang'],
    image: '/images/catalog/sample-styrofoam-gandeng-wedding.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-gandeng-wedding.jpg',
    imagePositionClass: 'object-[60%_50%]',
    alt: 'Sample papan bunga styrofoam gandeng Kaciow Florist ucapan wedding bernuansa hijau emas di Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-wisuda-suyok',
    name: 'Sample Papan Bunga Suyok Wisuda & Pelantikan',
    category: 'Wisuda',
    boardType: 'Papan Bunga Suyok',
    startingPrice: 'Mulai Rp 300.000',
    summary:
      'Warna segar dan tata huruf rapi agar penerima merasa bangga melihat nama serta gelarnya terpasang jelas.',
    features: ['Cocok kampus & hotel', 'Cek ulang gelar', 'Foto terpasang'],
    image: '/images/catalog/sample-suyok-pelantikan.jpg',
    localImagePath: '/images/catalog/sample-suyok-pelantikan.jpg',
    imagePositionClass: 'object-[27%_50%]',
    alt: 'Sample papan bunga suyok Kaciow Florist ucapan selamat sukses pelantikan di Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-dukacita-styrofoam',
    name: 'Sample Papan Bunga Styrofoam Duka Cita',
    category: 'Duka Cita',
    boardType: 'Papan Bunga Styrofoam',
    startingPrice: 'Mulai Rp 500.000',
    summary:
      'Tata letak bersih untuk belasungkawa keluarga besar atau instansi dengan ejaan nama dan gelar terjaga.',
    features: ['Ejaan nama teliti', 'Dukung logo instansi', 'Layanan 24 jam'],
    image: '/images/catalog/sample-styrofoam-dukacita-workshop.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-dukacita-workshop.jpg',
    imagePositionClass: 'object-[50%_46%]',
    alt: 'Sample papan bunga styrofoam duka cita Kaciow Florist hasil jadi di workshop Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-opening-suyok',
    name: 'Sample Papan Bunga Suyok Grand Opening & Milad',
    category: 'Grand Opening',
    boardType: 'Papan Bunga Suyok',
    startingPrice: 'Mulai Rp 300.000',
    summary:
      'Warna cerah dan bunga penuh yang pantas diletakkan pemilik usaha tepat di pintu masuk acara.',
    features: ['Nuansa warna cerah', 'Teks mudah terbaca', 'Siap pesan 24 jam'],
    image: '/images/catalog/sample-suyok-milad-brks.jpg',
    localImagePath: '/images/catalog/sample-suyok-milad-brks.jpg',
    imagePositionClass: 'object-center',
    alt: 'Sample papan bunga suyok Kaciow Florist ucapan selamat sukses milad BRK Syariah di Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-wedding-styrofoam',
    name: 'Sample Papan Bunga Styrofoam Wedding',
    category: 'Wedding',
    boardType: 'Papan Bunga Styrofoam',
    startingPrice: 'Mulai Rp 500.000',
    summary:
      'Permukaan styrofoam bersih dengan ruang lega untuk nama keluarga besar, layak jadi latar foto tamu.',
    features: ['Styrofoam rapi', 'Bisa pasang logo', 'Bukti foto 2 tahap'],
    image: '/images/catalog/sample-styrofoam-wedding.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-wedding.jpg',
    imagePositionClass: 'object-[50%_38%]',
    alt: 'Sample papan bunga styrofoam wedding dengan custom logo perusahaan terpasang di Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-wedding-suyok',
    name: 'Sample Papan Bunga Suyok Wedding',
    category: 'Wedding',
    boardType: 'Papan Bunga Suyok',
    startingPrice: 'Mulai Rp 300.000',
    summary:
      'Huruf suyok tegas dengan warna lembut agar ucapan hangat Anda tampil serasi di gedung resepsi.',
    features: ['Huruf suyok rapi', 'Custom warna dan teks', 'Foto jadi & terpasang'],
    image: '/images/catalog/sample-suyok-wedding.jpg',
    localImagePath: '/images/catalog/sample-suyok-wedding.jpg',
    imagePositionClass: 'object-[52%_50%]',
    alt: 'Sample papan bunga suyok wedding Kaciow Florist bernuansa merah marun terpasang di Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-opening-styrofoam',
    name: 'Sample Papan Bunga Styrofoam Grand Opening',
    category: 'Grand Opening',
    boardType: 'Papan Bunga Styrofoam',
    startingPrice: 'Mulai Rp 500.000',
    summary:
      'Tampilan formal dengan logo instansi jelas dari jalan untuk memperkuat kesan profesional di mata tuan rumah.',
    features: ['Custom warna & logo', 'Tampilan formal', 'Kirim tepat waktu'],
    image: '/images/catalog/sample-styrofoam-opening-workshop.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-opening-workshop.jpg',
    imagePositionClass: 'object-[50%_48%]',
    alt: 'Sample papan bunga styrofoam grand opening dengan logo perusahaan hasil jadi di workshop Kaciow Florist Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-dukacita-suyok',
    name: 'Sample Papan Bunga Suyok Duka Cita',
    category: 'Duka Cita',
    boardType: 'Papan Bunga Suyok',
    startingPrice: 'Mulai Rp 300.000',
    summary:
      'Nuansa tenang dan khidmat agar keluarga yang berduka merasakan simpati tulus, diprioritaskan 24 jam.',
    features: ['Nuansa khidmat', 'Prioritas 24 jam', 'Bukti foto lokasi'],
    image: '/images/catalog/sample-suyok-dukacita.jpg',
    localImagePath: '/images/catalog/sample-suyok-dukacita.jpg',
    imagePositionClass: 'object-[42%_50%]',
    alt: 'Sample papan bunga suyok duka cita Kaciow Florist bernuansa biru tua khidmat terpasang di Pekanbaru',
    supportsCustomLogo: true,
  },
  {
    id: 'sample-wisuda-styrofoam',
    name: 'Sample Papan Bunga Styrofoam Wisuda & Pelantikan',
    category: 'Wisuda',
    boardType: 'Papan Bunga Styrofoam',
    startingPrice: 'Mulai Rp 500.000',
    summary:
      'Kesan resmi dan berwibawa untuk pelantikan atau kelulusan, dengan ruang bersih bagi lambang lembaga.',
    features: ['Kesan berwibawa', 'Custom lambang', 'Foto di lokasi'],
    image: '/images/catalog/sample-styrofoam-pelantikan.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-pelantikan.jpg',
    imagePositionClass: 'object-[50%_38%]',
    alt: 'Sample papan bunga styrofoam Kaciow Florist ucapan selamat sukses pelantikan bernuansa hijau emas',
    supportsCustomLogo: true,
  },
];
