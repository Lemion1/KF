import type { EventCategory } from './catalog';

export type ProofStage = 'Hasil Jadi Workshop' | 'Terpasang di Lokasi';

export interface GalleryItem {
  id: string;
  title: string;
  category: EventCategory;
  stage: ProofStage;
  locationArea: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'wide';
  image: string;
  localImagePath: string;
  imagePositionClass?: string;
  alt: string;
  caption: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-gandeng-wedding',
    title: 'Papan Bunga Styrofoam Gandeng Wedding VIP',
    category: 'Wedding',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Gedung Resepsi, Pekanbaru',
    aspect: 'wide',
    image: '/images/catalog/sample-styrofoam-gandeng-wedding.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-gandeng-wedding.jpg',
    imagePositionClass: 'object-[60%_50%]',
    alt: 'Dokumentasi papan bunga styrofoam gandeng Kaciow Florist ucapan wedding bernuansa hijau emas terpasang di lokasi acara',
    caption:
      'Terpasang rapi di halaman lokasi resepsi dengan rangkaian bunga penuh atas, samping, dan bawah.',
  },
  {
    id: 'gal-01',
    title: 'Papan Bunga Styrofoam Wedding Custom Logo',
    category: 'Wedding',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Hotel Grand Elite, Pekanbaru',
    aspect: 'landscape',
    image: '/images/catalog/sample-styrofoam-wedding.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-wedding.jpg',
    imagePositionClass: 'object-[50%_38%]',
    alt: 'Dokumentasi papan bunga styrofoam wedding dengan logo perusahaan terpasang di lokasi acara Pekanbaru',
    caption: 'Terpasang rapi di halaman hotel lokasi resepsi lengkap dengan logo perusahaan pengirim.',
  },
  {
    id: 'gal-02',
    title: 'Papan Bunga Styrofoam Duka Cita Workshop',
    category: 'Duka Cita',
    stage: 'Hasil Jadi Workshop',
    locationArea: 'Workshop Jl. Paus, Marpoyan Damai',
    aspect: 'landscape',
    image: '/images/catalog/sample-styrofoam-dukacita-workshop.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-dukacita-workshop.jpg',
    imagePositionClass: 'object-[50%_46%]',
    alt: 'Dokumentasi hasil jadi papan bunga styrofoam duka cita di depan workshop Kaciow Florist Jl. Paus Pekanbaru',
    caption: 'Foto hasil jadi di depan workshop Jl. Paus sebelum armada pengiriman berangkat.',
  },
  {
    id: 'gal-08',
    title: 'Papan Bunga Suyok Pelantikan Dekan UMRI',
    category: 'Wisuda',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Kampus UMRI, Pekanbaru',
    aspect: 'wide',
    image: '/images/catalog/sample-suyok-pelantikan.jpg',
    localImagePath: '/images/catalog/sample-suyok-pelantikan.jpg',
    imagePositionClass: 'object-[27%_50%]',
    alt: 'Dokumentasi papan bunga suyok Kaciow Florist ucapan selamat sukses pelantikan terpasang di Pekanbaru',
    caption: 'Terpasang rapi di lokasi acara pelantikan beserta foto konfirmasi ke pemesan.',
  },
  {
    id: 'gal-03',
    title: 'Papan Bunga Suyok Milad BRK Syariah',
    category: 'Grand Opening',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Menara Dang Merdu, Jl. Sudirman, Pekanbaru',
    aspect: 'landscape',
    image: '/images/catalog/sample-suyok-milad-brks.jpg',
    localImagePath: '/images/catalog/sample-suyok-milad-brks.jpg',
    imagePositionClass: 'object-center',
    alt: 'Dokumentasi papan bunga suyok Kaciow Florist ucapan selamat sukses milad BRK Syariah terpasang di Jl. Sudirman Pekanbaru',
    caption:
      'Terpasang rapi di halaman Menara Dang Merdu Jl. Sudirman, Pekanbaru lengkap dengan bukti foto lokasi.',
  },
  {
    id: 'gal-05',
    title: 'Papan Bunga Styrofoam Pelantikan Kejari',
    category: 'Wisuda',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Pelantikan Resmi, Riau',
    aspect: 'landscape',
    image: '/images/catalog/sample-styrofoam-pelantikan.jpg',
    localImagePath: '/images/catalog/sample-styrofoam-pelantikan.jpg',
    imagePositionClass: 'object-[50%_32%]',
    alt: 'Dokumentasi papan bunga styrofoam Kaciow Florist ucapan pelantikan terpasang di lokasi acara',
    caption:
      'Terpasang rapi di lokasi acara pelantikan resmi dengan rangkaian bunga penuh dan tata huruf tegas.',
  },
  {
    id: 'gal-06',
    title: 'Papan Bunga Suyok Duka Cita VIP',
    category: 'Duka Cita',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Rumah Duka, Pekanbaru',
    aspect: 'landscape',
    image: '/images/catalog/sample-suyok-dukacita.jpg',
    localImagePath: '/images/catalog/sample-suyok-dukacita.jpg',
    imagePositionClass: 'object-[42%_50%]',
    alt: 'Dokumentasi papan bunga suyok duka cita Kaciow Florist terpasang di lokasi rumah duka Pekanbaru',
    caption:
      'Terpasang rapi di lokasi acara duka cita dengan tata huruf khidmat dan penanda resmi Kaciow Florist.',
  },
];
