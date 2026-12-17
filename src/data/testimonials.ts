import { siteConfig } from './siteConfig';

export interface TestimonialSlot {
  id: string;
  reviewerLabel: string;
  categoryContext: string;
  rating: number;
  quote: string;
  sourceLabel: string;
  isPlaceholder: boolean;
}

export const googleMapsSummary = {
  score: siteConfig.reputation.score,
  maxScore: siteConfig.reputation.maxScore,
  reviewCount: siteConfig.reputation.reviewCount,
  mapsUrl: siteConfig.googleMapsUrl,
  note: 'Skor dan jumlah ulasan diambil dari profil Google Maps Kaciow Florist.',
};

// Honest placeholder slots awaiting verbatim customer reviews copied from Google Maps.
export const testimonialSlots: TestimonialSlot[] = [
  {
    id: 'review-slot-1',
    reviewerLabel: 'Slot Ulasan Pelanggan #1',
    categoryContext: 'Order Wedding / Pekanbaru',
    rating: 5,
    quote:
      '[REAL DATA: Tempel kutipan ulasan asli pelanggan Google Maps Kaciow Florist di sini sebelum publikasi akhir.]',
    sourceLabel: 'Google Maps (Menunggu salinan ulasan asli)',
    isPlaceholder: true,
  },
  {
    id: 'review-slot-2',
    reviewerLabel: 'Slot Ulasan Pelanggan #2',
    categoryContext: 'Order Grand Opening & Logo Instansi',
    rating: 5,
    quote:
      '[REAL DATA: Tempel kutipan ulasan asli pelanggan mengenai ketepatan kirim dan hasil pemasangan logo.]',
    sourceLabel: 'Google Maps (Menunggu salinan ulasan asli)',
    isPlaceholder: true,
  },
  {
    id: 'review-slot-3',
    reviewerLabel: 'Slot Ulasan Pelanggan #3',
    categoryContext: 'Order Tengah Malam / Duka Cita',
    rating: 5,
    quote:
      '[REAL DATA: Tempel kutipan ulasan asli pelanggan terkait respons cepat layanan 24 jam dan bukti foto terpasang.]',
    sourceLabel: 'Google Maps (Menunggu salinan ulasan asli)',
    isPlaceholder: true,
  },
  {
    id: 'review-slot-4',
    reviewerLabel: 'Slot Ulasan Pelanggan #4',
    categoryContext: 'Order Papan Bunga Styrofoam',
    rating: 5,
    quote:
      '[REAL DATA: Tempel kutipan ulasan asli pelanggan tentang kerapian huruf dan kondisi bunga saat tiba di lokasi.]',
    sourceLabel: 'Google Maps (Menunggu salinan ulasan asli)',
    isPlaceholder: true,
  },
];
