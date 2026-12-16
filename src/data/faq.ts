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
      'Untuk papan single standar, pengerjaan rata-rata memakan waktu sekitar 2 hingga 3 jam sejak teks ucapan dan pembayaran dikonfirmasi. Untuk papan gandeng 2, gandeng 3, atau custom logo instansi, admin akan menginformasikan jadwal siap kirim sesuai antrean hari tersebut.',
  },
  {
    id: 'faq-24jam',
    question: 'Apakah benar bisa pesan mendadak di malam hari atau dini hari?',
    answer:
      'Ya. Kaciow Florist beroperasi 24 jam setiap hari, termasuk akhir pekan dan dini hari. Pesanan mendesak seperti kabar duka cita atau acara pagi hari bisa langsung dikonsultasikan melalui WhatsApp 0821-7448-9385.',
  },
  {
    id: 'faq-ongkir',
    question: 'Apakah Kaciow Florist hanya melayani Pekanbaru atau bisa kirim ke luar kota?',
    answer:
      'Kami melayani pengiriman di area Pekanbaru langsung dari workshop Jl. Paus, Marpoyan Damai, serta pengiriman ke seluruh kota di Indonesia melalui jaringan partner florist resmi kami. Semua pesanan tetap diproses satu pintu lewat WhatsApp Kaciow Florist dan tetap mendapatkan bukti foto hasil jadi maupun foto terpasang di lokasi kota tujuan.',
  },
  {
    id: 'faq-logo',
    question: 'Format file apa yang dibutuhkan untuk pasang logo instansi atau perusahaan?',
    answer:
      'Anda dapat mengirimkan file logo beresolusi tinggi dalam format PNG (latar transparan), PDF, CDR, AI, atau JPG yang jelas. Tim kami akan membantu menyesuaikan posisi logo pada bagian atas papan sebelum proses cetak atau pasang.',
  },
  {
    id: 'faq-bukti-foto',
    question: 'Bagaimana cara memastikan pesanan benar-benar jadi dan terpasang di lokasi?',
    answer:
      'Kami menerapkan bukti foto 2 tahap: pertama foto papan bunga yang sudah selesai dirangkai di workshop sebelum berangkat, dan kedua foto papan bunga setelah berdiri di lokasi acara lengkap dengan suasana sekitar.',
  },
  {
    id: 'faq-ukuran',
    question: 'Apa bedanya Papan Single, Papan Gandeng 2, dan Papan Gandeng 3?',
    answer:
      'Papan Single menggunakan satu rangka standar (sekitar 2 x 1,25 m), cocok untuk ucapan personal atau keluarga. Papan Gandeng 2 (sekitar 4 x 1,25 m) dan Gandeng 3 (sekitar 6 x 1,25 m) menggabungkan dua atau tiga papan sambung sehingga lebih lega untuk nama instansi, banyak pengirim, atau logo berukuran besar.',
  },
];
