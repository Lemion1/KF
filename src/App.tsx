import { siteConfig } from './data/siteConfig';
import { SmoothScrollProvider } from './providers/SmoothScrollProvider';
import { ToastProvider } from './providers/ToastProvider';
import { NoiseOverlay } from './components/ui/NoiseOverlay';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeTicker } from './components/sections/MarqueeTicker';
import { Navbar } from './components/sections/Navbar';
import { ValuePropositionSection } from './components/sections/ValuePropositionSection';

const upcomingAnchors = [
  {
    id: 'katalog',
    title: 'Katalog Produk Interaktif',
    note: 'Akan dibangun di Fase 3 (Filter kategori & pesan WhatsApp per produk).',
  },
  {
    id: 'cara-pesan',
    title: 'Alur Pemesanan 4 Langkah',
    note: 'Akan dibangun di Fase 3.',
  },
  {
    id: 'galeri',
    title: 'Galeri Portofolio & Bukti Terpasang',
    note: 'Akan dibangun di Fase 3 (Masonry Grid & Lightbox Modal).',
  },
  {
    id: 'testimoni',
    title: 'Testimoni Pelanggan Google Maps',
    note: 'Akan dibangun di Fase 4 (Embla Carousel).',
  },
  {
    id: 'faq',
    title: 'Pertanyaan Umum (FAQ)',
    note: 'Akan dibangun di Fase 4 (Accordion).',
  },
  {
    id: 'lokasi',
    title: 'Lokasi Workshop & Form Pemesanan WA',
    note: 'Akan dibangun di Fase 4.',
  },
];

export function App() {
  return (
    <SmoothScrollProvider>
      <ToastProvider>
        <div className="min-h-screen bg-ivory text-charcoal">
          <a href="#main-content" className="skip-link">
            Langsung ke konten utama
          </a>

          <ScrollProgressBar />
          <NoiseOverlay />
          <Navbar />

          <main id="main-content" tabIndex={-1}>
            <HeroSection />
            <MarqueeTicker />
            <ValuePropositionSection />

            <section
              aria-label="Daftar bagian tahap berikutnya"
              className="border-t border-border-subtle bg-ivory-surface/70 py-14"
            >
              <div className="mx-auto max-w-6xl px-5">
                <p className="text-xs font-semibold text-gold-ink">
                  Penanda Bagian Fase 3 & Fase 4
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {upcomingAnchors.map((section) => (
                    <div
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-24 rounded-lg border border-border-subtle bg-ivory p-4"
                    >
                      <h2 className="font-serif text-lg font-semibold text-charcoal">
                        {section.title}
                      </h2>
                      <p className="mt-1 text-xs text-charcoal-muted">{section.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <footer className="border-t border-border-subtle bg-ivory">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-charcoal-muted sm:flex-row sm:items-center sm:justify-between">
              <span>
                {siteConfig.brandName} | {siteConfig.address.full}
              </span>
              <span>
                {siteConfig.operatingHoursShort} | WhatsApp {siteConfig.whatsapp.display}
              </span>
            </div>
          </footer>
        </div>
      </ToastProvider>
    </SmoothScrollProvider>
  );
}

export default App;
