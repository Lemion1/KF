import type { EventCategory } from './catalog';

export type ProofStage = 'Hasil Jadi Workshop' | 'Terpasang di Lokasi';

export interface GalleryItem {
  id: string;
  title: string;
  category: EventCategory;
  stage: ProofStage;
  locationArea: string;
  aspect: 'portrait' | 'landscape' | 'square';
  image: string;
  localImagePath: string;
  alt: string;
  caption: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Papan Gandeng 2 Wedding Nuansa Marun',
    category: 'Wedding',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Gedung Pertemuan Pekanbaru',
    aspect: 'landscape',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-01.webp',
    alt: 'Dokumentasi papan bunga ucapan pernikahan bernuansa hangat di lokasi acara',
    caption: 'Dokumentasi terpasang di halaman gedung acara sebelum tamu berdatangan.',
  },
  {
    id: 'gal-02',
    title: 'Detail Rangkaian Bunga Papan Segar',
    category: 'Grand Opening',
    stage: 'Hasil Jadi Workshop',
    locationArea: 'Workshop Jl. Paus, Marpoyan Damai',
    aspect: 'portrait',
    image:
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-02.webp',
    alt: 'Detail bunga potong segar pada rangkaian jambul papan bunga di workshop',
    caption: 'Foto hasil jadi dari workshop Jl. Paus sebelum armada pengiriman berangkat.',
  },
  {
    id: 'gal-03',
    title: 'Papan Ucapan Peresmian Ruko & Kantor',
    category: 'Grand Opening',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Koridor Jl. Sudirman, Pekanbaru',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-03.webp',
    alt: 'Rangkaian floral cerah untuk ucapan grand opening usaha di Pekanbaru',
    caption: 'Pemasangan pagi hari tepat sebelum acara pengguntingan pita dimulai.',
  },
  {
    id: 'gal-04',
    title: 'Papan Duka Cita Pengiriman Dini Hari',
    category: 'Duka Cita',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Tangkerang, Pekanbaru',
    aspect: 'portrait',
    image:
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-04.webp',
    alt: 'Rangkaian bunga putih khidmat untuk papan duka cita',
    caption: 'Diproses dari order tengah malam dan dikirimkan bukti foto setelah berdiri rapi.',
  },
  {
    id: 'gal-05',
    title: 'Ucapan Wisuda & Kelulusan Gelar',
    category: 'Wisuda',
    stage: 'Hasil Jadi Workshop',
    locationArea: 'Workshop Jl. Paus, Marpoyan Damai',
    aspect: 'landscape',
    image:
      'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-05.webp',
    alt: 'Komposisi bunga cerah untuk ucapan selamat wisuda dan pelantikan',
    caption: 'Pengecekan ejaan nama, gelar akademik, dan tata letak sebelum diberangkatkan.',
  },
  {
    id: 'gal-06',
    title: 'Papan Gandeng 3 Custom Logo Instansi',
    category: 'Grand Opening',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Panam, Pekanbaru',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-06.webp',
    alt: 'Rangkaian bunga formal dengan komposisi warna perusahaan',
    caption: 'Penempatan logo perusahaan di bagian atas papan agar terbaca jelas dari jalan.',
  },
  {
    id: 'gal-07',
    title: 'Papan Single Wedding Minimalis',
    category: 'Wedding',
    stage: 'Hasil Jadi Workshop',
    locationArea: 'Workshop Jl. Paus, Marpoyan Damai',
    aspect: 'portrait',
    image:
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-07.webp',
    alt: 'Rangkaian bunga lembut untuk papan ucapan pernikahan single',
    caption: 'Persiapan akhir di workshop sebelum dikirim menuju lokasi resepsi.',
  },
  {
    id: 'gal-08',
    title: 'Ucapan Pelantikan & Serah Terima Jabatan',
    category: 'Wisuda',
    stage: 'Terpasang di Lokasi',
    locationArea: 'Area Gobah, Pekanbaru',
    aspect: 'landscape',
    image:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/images/gallery/gal-08.webp',
    alt: 'Rangkaian floral acara resmi untuk ucapan pelantikan di Pekanbaru',
    caption: 'Terpasang rapi di halaman lokasi acara beserta foto konfirmasi ke pemesan.',
  },
];
