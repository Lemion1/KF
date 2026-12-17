export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: 'Kaciow Florist',
  brandTagline: 'Florist Papan Bunga Premium Pekanbaru',
  shortDescription:
    'Papan Bunga Suyok mulai Rp 300.000 dan Styrofoam mulai Rp 500.000 dengan tampilan rapi dan elegan. Buka 24 jam untuk Pekanbaru hingga seluruh Indonesia.',
  address: {
    street: 'Jl. Paus, Tangkerang Tengah',
    district: 'Marpoyan Damai',
    city: 'Pekanbaru',
    province: 'Riau',
    full: 'Jl. Paus, Tangkerang Tengah, Marpoyan Damai, Pekanbaru, Riau',
    plusCode: 'FCQQ+PG Tangkerang Tengah, Kota Pekanbaru, Riau',
  },
  googleMapsUrl: 'https://maps.app.goo.gl/5UgCAH64JpRTcbU77',
  // Exact resolved pin and coordinates from https://maps.app.goo.gl/5UgCAH64JpRTcbU77
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Toko+Papan+Bunga+Pekanbaru+(Kaciow+Florist),+FCQQ%2BPG+Tangkerang+Tengah,+Kota+Pekanbaru,+Riau&ll=0.4893316,101.4388622&z=17&output=embed',
  operatingHours: 'Buka 24 Jam Setiap Hari (Melayani order mendadak / tengah malam)',
  operatingHoursShort: 'Buka 24 Jam Setiap Hari',
  whatsapp: {
    display: '0821-7448-9385',
    number: '6282174489385',
    telLink: '+6282174489385',
  },
  reputation: {
    score: '5.0',
    maxScore: '5.0',
    reviewCount: 62,
    source: 'Google Maps',
  },
  guaranteeSummary: 'Bukti foto hasil jadi sebelum kirim dan foto terpasang di lokasi.',
  navLinks: [
    { label: 'Katalog', href: '#katalog' },
    { label: 'Galeri', href: '#galeri' },
    { label: 'Testimoni', href: '#testimoni' },
    { label: 'Cara Pesan', href: '#cara-pesan' },
    { label: 'Form Pesan', href: '#form-pesan' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Lokasi', href: '#lokasi' },
  ] satisfies NavLink[],
  marqueeItems: [
    'PAPAN BUNGA PREMIUM',
    'SUYOK MULAI RP 300.000',
    'STYROFOAM MULAI RP 500.000',
    'BUKA 24 JAM SETIAP HARI',
    'CUSTOM LOGO INSTANSI',
    'BUKTI FOTO JADI & TERPASANG',
    'PEKANBARU & SELURUH INDONESIA',
  ],
} as const;
