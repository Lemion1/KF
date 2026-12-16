import { useMemo, useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import { galleryItems } from '../../data/gallery';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';
import { LightboxModal, type LightboxImageItem } from '../ui/LightboxModal';
import { SmartImage } from '../ui/SmartImage';

const aspectClassMap = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
} as const;

const heightMap = {
  portrait: 1200,
  landscape: 675,
  square: 900,
} as const;

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxItems = useMemo<LightboxImageItem[]>(
    () =>
      galleryItems.map((item) => ({
        id: item.id,
        src: item.image,
        alt: item.alt,
        title: item.title,
        category: `${item.stage} • ${item.category}`,
        subtitle: item.locationArea,
        caption: item.caption,
        ctaUrl: buildGeneralInquiryUrl(`Referensi Galeri: ${item.title}`),
        ctaLabel: 'Pesan Model Serupa via WA',
      })),
    [],
  );

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-heading"
      className="scroll-mt-20 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-ink">
              Portofolio & Bukti Terpasang
            </p>
            <h2
              id="galeri-heading"
              className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
            >
              Dokumentasi Hasil Jadi di Workshop & Terpasang di Lokasi
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Setiap pesanan difoto dua kali sebelum dan sesudah terpasang di titik acara. Klik
              foto mana saja untuk membuka pratinjau penuh dan detail lokasi.
            </p>
          </div>

          <p className="inline-flex items-center gap-2 text-xs font-medium text-charcoal-muted">
            <Camera className="h-4 w-4 text-gold-ink" aria-hidden="true" />
            <span>Dokumentasi 2 tahap: foto jadi di workshop dan foto terpasang di lokasi</span>
          </p>
        </div>

        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, index) => (
            <figure key={item.id} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Buka pratinjau ${item.title} (${item.stage})`}
                className="glass-surface group block w-full overflow-hidden rounded-xl text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative">
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    aspectClass={aspectClassMap[item.aspect]}
                    width={900}
                    height={heightMap[item.aspect]}
                    hoverScale
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-white/20 bg-charcoal/80 px-2.5 py-1 text-xs font-medium text-ivory opacity-95 backdrop-blur-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Lihat Foto
                  </span>
                </div>

                <figcaption className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-gold-ink">{item.stage}</span>
                    <span className="text-charcoal-muted">{item.category}</span>
                  </div>
                  <p className="mt-1.5 font-serif text-base font-semibold text-charcoal">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-charcoal-muted">{item.locationArea}</p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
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
