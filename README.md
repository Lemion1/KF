# Kaciow Florist | Landing Page Toko Papan Bunga Pekanbaru

Website landing page statis (React + TypeScript + Vite + Tailwind CSS) untuk **Kaciow Florist** Pekanbaru. Seluruh konversi diarahkan langsung ke WhatsApp resmi `0821-7448-9385` tanpa backend maupun database.

## Perintah Pengembangan

```bash
npm install       # pasang dependensi
npm run dev       # jalankan server pengembangan lokal
npm run typecheck # cek TypeScript tanpa menghasilkan file build
npm run build     # cek TypeScript dan bangun bundle produksi ke dist/
npm run preview   # pratinjau hasil build produksi secara lokal
```

## Struktur Data & Pengisian Konten Akhir

Saat siap mengganti data contoh dengan data toko yang lengkap, cukup edit berkas di bawah ini tanpa perlu mengubah logika komponen utama:

1. **Profil Toko, Alamat & Embed Google Maps:**
   - Edit `src/data/siteConfig.ts` (ganti `googleMapsEmbedUrl` dengan URL embed pin Google Maps resmi toko).
2. **Katalog Produk, Harga, Kategori & Foto Lokal:**
   - Simpan foto produk berformat `.webp` di `public/images/catalog/`.
   - Edit daftar produk, kode, ukuran, kategori acara, jenis papan, dan harga resmi di `src/data/catalog.ts`.
3. **Galeri Portofolio & Bukti Terpasang:**
   - Simpan foto dokumentasi di `public/images/gallery/`.
   - Perbarui daftar item di `src/data/gallery.ts`, lalu hapus catatan placeholder pada `src/components/sections/GallerySection.tsx`.
4. **Ulasan Pelanggan Google Maps:**
   - Tempel kutipan ulasan asli dari Google Maps ke `src/data/testimonials.ts` dan ubah `isPlaceholder` menjadi `false`.
5. **Metadata SEO, Open Graph & Domain Live:**
   - Perbarui gambar OG (`1200x630`, disarankan `.jpg` agar kompatibel penuh di WhatsApp share preview), tambahkan `<link rel="canonical" ... />`, serta lengkapi `url` dan `geo` JSON-LD di `index.html`.
   - Aktifkan URL domain resmi pada `public/robots.txt` dan `public/sitemap.xml`.

## Deploy Statis (Cloudflare Pages / Vercel)

- **Build command:** `npm run build`
- **Output directory:** `dist`
