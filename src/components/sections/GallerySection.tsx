import { useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, Maximize2 } from 'lucide-react';
import { galleryItems } from '../../data/gallery';
import { buildGalleryInquiryUrl } from '../../utils/whatsapp';
import { LightboxModal, type LightboxImageItem } from '../ui/LightboxModal';
import { SmartImage } from '../ui/SmartImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobile(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  const visibleItems = useMemo(() => {
    if (isMobile && !showAllMobile && galleryItems.length > 4) {
      return galleryItems.slice(0, 4);
    }
    return galleryItems;
  }, [isMobile, showAllMobile]);

  const lightboxItems = useMemo<LightboxImageItem[]>(
    () =>
      visibleItems.map((item) => ({
        id: item.id,
        src: item.image,
        alt: item.alt,
        title: item.title,
        category: `${item.stage} • ${item.category}`,
        subtitle: item.locationArea,
        caption: item.caption,
        ctaUrl: buildGalleryInquiryUrl(item.title, item.category),
        ctaLabel: 'Pesan Model Serupa via WA',
      })),
    [visibleItems],
  );

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-ink">Dokumentasi</p>
            <h2
              id="galeri-heading"
              className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
            >
              Hasil Jadi &amp; Terpasang
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Setiap pesanan didokumentasikan sebelum berangkat dan setelah berdiri di lokasi.
              Klik foto untuk memperbesar.
            </p>
          </div>

          <p className="inline-flex items-center gap-2 text-xs font-medium text-charcoal-muted">
            <Camera className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
            <span>Bukti foto 2 tahap dikirim langsung ke WhatsApp</span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {visibleItems.map((item, index) => {
            const isWideLead = index === 0 || index === 3;
            const isRowPartner = index === 1 || index === 2;
            return (
              <figure
                key={item.id}
                className={isWideLead ? 'md:col-span-8' : 'md:col-span-4'}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Buka pratinjau ${item.title} (${item.stage})`}
                  className={`editorial-card group block w-full overflow-hidden rounded-lg text-left transition-all duration-300 hover:border-emerald-deep/35 hover:shadow-[0_16px_36px_-22px_rgba(20,54,43,0.2)] ${
                    isRowPartner ? 'md:flex md:h-full md:flex-col' : ''
                  }`}
                >
                  <div
                    className={`relative w-full ${
                      isRowPartner ? 'md:flex-1' : ''
                    }`}
                  >
                    <SmartImage
                      src={item.image}
                      alt={item.alt}
                      aspectClass={isWideLead ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                      width={isWideLead ? 1200 : 900}
                      height={675}
                      imgClassName={item.imagePositionClass ?? ''}
                      className={isRowPartner ? 'md:h-full md:aspect-auto' : ''}
                      hoverScale
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-white/20 bg-charcoal/80 px-2.5 py-1 text-xs font-medium text-ivory opacity-95 backdrop-blur-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Lihat Foto
                    </span>
                  </div>

                  <figcaption className="flex w-full items-baseline justify-between gap-3 border-t border-border-subtle/70 px-4 py-3">
                    <span className="min-w-0 truncate font-serif text-sm font-semibold text-charcoal sm:text-base">
                      {item.title}
                    </span>
                    <span className="shrink-0 text-[11px] font-semibold text-gold-ink">
                      {item.stage}
                    </span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>

        {isMobile && !showAllMobile && galleryItems.length > 4 && (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setShowAllMobile(true);
                window.setTimeout(() => {
                  ScrollTrigger.refresh();
                }, 100);
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-border-control bg-white px-5 py-3 text-sm font-semibold text-emerald-deep transition-colors hover:bg-ivory-surface"
            >
              Lihat Semua Dokumentasi ({galleryItems.length})
            </button>
          </div>
        )}
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
