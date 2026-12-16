export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: 'Kaciow Florist',
  brandTagline: 'Toko Papan Bunga Pekanbaru',
  shortDescription:
    'Papan bunga single, gandeng 2, dan gandeng 3 dengan custom desain serta logo instansi. Kirim cepat di Pekanbaru dan seluruh kota Indonesia melalui jaringan partner florist, buka 24 jam setiap hari.',
  address: {
    street: 'Jl. Paus, Tangkerang Tengah',
    district: 'Marpoyan Damai',
    city: 'Pekanbaru',
    province: 'Riau',
    full: 'Jl. Paus, Tangkerang Tengah, Marpoyan Damai, Pekanbaru, Riau',
  },
  googleMapsUrl: 'https://maps.app.goo.gl/FyjGisYYqNgHgCSk9?g_st=ac',
  // Fallback query embed focused on Jl. Paus, Tangkerang Tengah, Marpoyan Damai, Pekanbaru
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Jl.+Paus,+Tangkerang+Tengah,+Marpoyan+Damai,+Pekanbaru,+Riau&output=embed',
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
    { label: 'Cara Pesan', href: '#cara-pesan' },
    { label: 'Galeri', href: '#galeri' },
    { label: 'Form Pesan', href: '#form-pesan' },
    { label: 'Testimoni', href: '#testimoni' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Lokasi', href: '#lokasi' },
  ] satisfies NavLink[],
  marqueeItems: [
    'BUKA 24 JAM',
    'PAPAN SINGLE',
    'PAPAN GANDENG 2 & 3',
    'CUSTOM LOGO INSTANSI',
    'KIRIM PEKANBARU & SELURUH INDONESIA',
    'BUKTI FOTO TERPASANG',
  ],
} as const;
