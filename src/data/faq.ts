export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-waktu',
    question: 'Berapa lama estimasi pengerjaan papan bunga sampai terkirim?',
    answer:
      'Lama pengerjaan mengikuti jenis papan (Suyok atau Styrofoam), custom logo, dan antrean hari itu. Hubungi WhatsApp 24 jam kami untuk jadwal siap kirim tercepat.',
  },
  {
    id: 'faq-24jam',
    question: 'Apakah benar bisa pesan mendadak di malam hari atau dini hari?',
    answer:
      'Ya, kami buka 24 jam setiap hari termasuk akhir pekan dan dini hari. Pesanan mendesak bisa langsung dikirim ke WhatsApp 0821-7448-9385.',
  },
  {
    id: 'faq-ongkir',
    question: 'Apakah Kaciow Florist hanya melayani Pekanbaru atau bisa kirim ke luar kota?',
    answer:
      'Area Pekanbaru dikirim dari workshop Jl. Paus, Marpoyan Damai, sedangkan seluruh kota lain di Indonesia melalui jaringan partner florist resmi kami. Semua tetap satu pintu lewat WhatsApp dengan bukti foto 2 tahap.',
  },
  {
    id: 'faq-logo',
    question: 'Format file apa yang dibutuhkan untuk pasang logo instansi atau perusahaan?',
    answer:
      'Kirim file logo beresolusi tinggi dalam format PNG transparan, PDF, CDR, AI, atau JPG. Tim kami menyesuaikan posisinya agar tampil jelas di papan.',
  },
  {
    id: 'faq-bukti-foto',
    question: 'Bagaimana cara memastikan pesanan benar-benar jadi dan terpasang di lokasi?',
    answer:
      'Setiap pesanan mendapat foto 2 tahap: foto hasil rangkai di workshop sebelum berangkat dan foto setelah papan berdiri di lokasi acara.',
  },
  {
    id: 'faq-jenis',
    question:
      'Apa bedanya Papan Bunga Suyok dan Styrofoam, dan apakah foto katalog stok jadi?',
    answer:
      'Papan Bunga Suyok (mulai Rp 300.000) menggunakan rangkaian huruf suyok yang tegas, sedangkan Papan Bunga Styrofoam (mulai Rp 500.000) memiliki permukaan bersih yang lega untuk teks dan logo. Karena dirangkai sesuai pesanan dan stok tidak dicatat, foto katalog adalah sample referensi sesuai jenisnya.',
  },
];
