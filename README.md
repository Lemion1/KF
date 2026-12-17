# Kaciow Florist | Website Papan Bunga Premium Pekanbaru 24 Jam

Website katalog dan landing page statis untuk **Kaciow Florist**, workshop papan bunga di **Jl. Paus, Tangkerang Tengah, Marpoyan Damai, Pekanbaru** (`FCQQ+PG Tangkerang Tengah, Kota Pekanbaru, Riau`). Website ini dirancang bergaya editorial minimalis dengan konversi langsung ke WhatsApp resmi **0821-7448-9385** tanpa backend maupun database, melayani pemesanan area Pekanbaru hingga pengiriman ke seluruh kota di Indonesia melalui jaringan partner florist resmi.

- **Layanan:** Buka 24 jam setiap hari (termasuk order mendadak malam dan dini hari)
- **Produk Utama:** Papan Bunga Suyok (mulai Rp 300.000) dan Papan Bunga Styrofoam (mulai Rp 500.000)
- **Google Maps:** [Toko Papan Bunga Pekanbaru (Kaciow Florist)](https://maps.app.goo.gl/5UgCAH64JpRTcbU77) (Rating 5.0 / 5.0 dari 62 ulasan)

---

## Tampilan Website (Screenshot)

### Tampilan Desktop (`1440x900`)

#### 1. Hero & Kepercayaan Awal
Menampilkan headline editorial, ringkasan jenis papan beserta harga awal, tombol aksi cepat ke WhatsApp dan Koleksi Sample, strip metrik kepercayaan, serta foto asli karya Kaciow Florist.

![Tampilan Hero Desktop Kaciow Florist](docs/screenshots/desktop-hero.png)

#### 2. Koleksi Sample Interaktif & Filter 2 Lapis
Menyajikan 9 sample referensi dari foto asli Kaciow Florist dengan filter kategori acara (`Semua`, `Wedding`, `Grand Opening`, `Duka Cita`, `Wisuda`) serta filter jenis papan (`Semua Jenis`, `Papan Bunga Suyok`, `Papan Bunga Styrofoam`).

![Tampilan Katalog Sample Desktop Kaciow Florist](docs/screenshots/desktop-catalog.png)

#### 3. Galeri Dokumentasi Asimetris (`8+4` & `4+8`)
Menampilkan dokumentasi hasil jadi di workshop dan foto terpasang di lokasi acara menggunakan 7 foto asli Kaciow Florist.

![Tampilan Galeri Dokumentasi Desktop Kaciow Florist](docs/screenshots/desktop-gallery.png)

#### 4. Form Pesanan Cepat via WhatsApp
Membantu calon customer menyusun ucapan, nama penerima, jadwal kirim, alamat acara, serta menandai kebutuhan lampiran logo perusahaan/instansi sebelum dibuka di WhatsApp admin.

![Tampilan Form Pesanan WhatsApp Desktop Kaciow Florist](docs/screenshots/desktop-order-form.png)

### Tampilan Seluler (`390x844`)

| Beranda & Aksi Cepat Seluler | Filter Simetris & Koleksi Sample Seluler |
| :---: | :---: |
| ![Tampilan Beranda Mobile Kaciow Florist](docs/screenshots/mobile-home.png) | ![Tampilan Katalog Mobile Kaciow Florist](docs/screenshots/mobile-catalog.png) |

---

## Fitur Utama

1. **Katalog Sample 100% Foto Asli & Filter Dua Lapis**
   - Menampilkan 9 sample referensi untuk **Papan Bunga Suyok** (mulai Rp 300.000) dan **Papan Bunga Styrofoam** (mulai Rp 500.000) di kategori **Wedding**, **Grand Opening**, **Duka Cita**, dan **Wisuda**.
   - Penjelasan transparan sebagai **Sample Referensi** karena setiap papan dirangkai khusus sesuai pesanan dan stok tidak dicatat sebagai barang jadi.
   - Tata letak filter simetris di layar ponsel (`col-span-2` untuk opsi `Semua` / `Semua Jenis` diikuti grid 2x2 yang sejajar) dengan tinggi sentuh minimum `44px`.
   - Mode ringkas di layar ponsel (`< 768px`): menampilkan 4 kartu awal terlebih dahulu dengan tombol **Lihat Semua Sample** untuk mengurangi kelelahan scroll.

2. **Galeri Dokumentasi 2 Tahap & LightboxModal**
   - Grid editorial asimetris 12 kolom (`8+4`, `4+8`, `4+4+4`) berisi 7 foto dokumentasi asli **Hasil Jadi Workshop** dan **Terpasang di Lokasi**, dengan mode ringkas 4 item awal di ponsel.
   - Modal pratinjau layar penuh ([LightboxModal.tsx](src/components/ui/LightboxModal.tsx)) mendukung zoom klik, geser (*touch swipe*) di ponsel, navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Escape`), *focus trap*, serta tombol pesan model serupa langsung ke WhatsApp.

3. **Template WhatsApp Kontekstual & Form Pesanan Cepat**
   - Setiap tombol WhatsApp (Hero, Navbar, Tombol Mengambang, Katalog, Lightbox Galeri, Alur Pemesanan, FAQ, Form Pesanan, dan Fallback Error) menggunakan template pesan berbahasa sehari-hari yang ringan sesuai konteks tombolnya di [whatsapp.ts](src/utils/whatsapp.ts).
   - Form pesanan ([WhatsAppOrderFormSection.tsx](src/components/sections/WhatsAppOrderFormSection.tsx)) dilengkapi validasi kolom wajib, fokus otomatis ke kolom yang belum terisi, notifikasi toast, serta opsi centang untuk melampirkan logo perusahaan/instansi.
   - Bilah aksi cepat seluler ([FloatingConversionControls.tsx](src/components/ui/FloatingConversionControls.tsx)) berubah dinamis (`Lihat Sample` / `Isi Form Pesan`) dan otomatis bersembunyi saat pengguna sudah berada di bagian Form Pesan.

4. **Alur Scroll, Navigasi Aktif, & Bukti Lokasi Akurat**
   - Urutan section disusun berorientasi konversi: `Hero` -> `Marquee` -> `Koleksi Sample` -> `Kesan Penerima` -> `Dokumentasi` -> `Ulasan Google Maps` -> `Alur Pemesanan` -> `Form Pesan WA` -> `FAQ` -> `Lokasi & Footer`.
   - Smooth scrolling dengan `Lenis` pada perangkat pointer presisi (desktop), transisi scroll halus pada tautan anchor di seluler, bilah progres baca di tepi atas ([ScrollProgressBar.tsx](src/components/ui/ScrollProgressBar.tsx)), serta penyorotan tautan menu aktif otomatis menggunakan `IntersectionObserver`.
   - Bagian lokasi dilengkapi pin Google Maps sesuai koordinat asli (`0.4893316, 101.4388622` / `FCQQ+PG Tangkerang Tengah, Kota Pekanbaru, Riau`), tombol salin alamat workshop, dan tombol salin nomor WhatsApp.
   - Bagian ulasan menampilkan ringkasan reputasi resmi Google Maps (`5.0 / 5.0` dari `62` ulasan) dan siap menampilkan carousel ulasan verbatim begitu data kutipan asli diisi di [testimonials.ts](src/data/testimonials.ts).

5. **Aksesibilitas & SEO Terstruktur**
   - Menghormati `prefers-reduced-motion` pada animasi GSAP, Framer Motion, marquee, smooth scroll, dan carousel, dilengkapi tombol jeda manual pada pita marquee, `skip-link`, indikator `:focus-visible`, dan label ARIA semantik.
   - Metadata lengkap Open Graph, Twitter Card, preload aset Hero (`fetchpriority="high"`), serta JSON-LD `Florist` (`GeoCoordinates`, `OfferCatalog`) dan `FAQPage` di [index.html](index.html).

---

## Teknologi yang Digunakan

- **Core:** React 19, TypeScript 5.8, Vite 6
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`) dengan tipografi `Playfair Display` dan `Plus Jakarta Sans`
- **Animasi & Scroll:** Framer Motion, GSAP (`ScrollTrigger`), Lenis, `@formkit/auto-animate`, SplitType
- **UI & Carousel:** Embla Carousel (`embla-carousel-react`, `embla-carousel-autoplay`), Lucide React

---

## Struktur Proyek & Pengelolaan Konten

```text
├── docs/screenshots/              # Screenshot tampilan desktop & seluler untuk dokumentasi
├── public/
│   ├── images/catalog/            # 9 foto asli papan bunga Suyok & Styrofoam Kaciow Florist
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── sections/              # Hero, Marquee, Catalog, ValueProp, Gallery, Testimonials, OrderFlow, Form, FAQ, LocationFooter, Navbar
│   │   └── ui/                    # SmartImage, LightboxModal, MagneticButton, FloatingConversionControls, ScrollProgressBar, ErrorBoundary
│   ├── data/
│   │   ├── siteConfig.ts          # Profil toko, alamat & koordinat Maps, WA, navigasi, marquee
│   │   ├── catalog.ts             # Daftar 9 sample Suyok & Styrofoam beserta harga mulai
│   │   ├── gallery.ts             # 7 dokumentasi foto hasil jadi workshop & terpasang di lokasi
│   │   ├── faq.ts                 # Pertanyaan umum pelanggan
│   │   └── testimonials.ts        # Ringkasan Google Maps & slot kutipan ulasan asli
│   ├── providers/                 # SmoothScrollProvider, ToastProvider
│   └── utils/
│       └── whatsapp.ts            # Pembangun URL & template pesan WhatsApp kontekstual
└── index.html                     # SEO meta tags, preload hero, dan schema JSON-LD
```

### Panduan Update Konten Cepat
- **Profil toko, alamat, nomor WA, atau tautan Maps:** edit `src/data/siteConfig.ts`.
- **Tambah/ubah sample papan bunga & foto:** taruh foto baru di `public/images/catalog/` lalu perbarui entri di `src/data/catalog.ts`.
- **Tambah/ubah dokumentasi galeri:** perbarui `src/data/gallery.ts`.
- **Aktifkan carousel kutipan ulasan Google Maps:** tempel kutipan ulasan verbatim di `src/data/testimonials.ts` dan ubah `isPlaceholder` menjadi `false`.
- **Update metadata SEO atau schema:** edit `index.html`, serta sesuaikan `public/robots.txt` dan `public/sitemap.xml` saat domain produksi aktif.

---

## Perintah Pengembangan

```bash
npm install       # pasang dependensi
npm run dev       # jalankan server pengembangan lokal
npm run typecheck # cek TypeScript tanpa menghasilkan file build
npm run build     # cek TypeScript dan bangun bundle produksi ke dist/
npm run preview   # pratinjau hasil build produksi secara lokal
```

## Deploy Statis (Cloudflare Pages / Vercel)

- **Build command:** `npm run build`
- **Output directory:** `dist`
