import { useEffect, useMemo, useState } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileEdit, Maximize2, MessageCircle } from 'lucide-react';
import {
  catalogCategories,
  catalogProducts,
  type BoardType,
  type CatalogProduct,
  type EventCategory,
} from '../../data/catalog';
import { useOrderDraft } from '../../providers/OrderDraftProvider';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { useToast } from '../../providers/ToastProvider';
import {
  buildCustomCategoryInquiryUrl,
  buildProductOrderUrl,
} from '../../utils/whatsapp';
import { BoardSizeComparison } from '../ui/BoardSizeComparison';
import { LightboxModal, type LightboxImageItem } from '../ui/LightboxModal';
import { SmartImage } from '../ui/SmartImage';

gsap.registerPlugin(ScrollTrigger);

type FilterTab = 'Semua' | EventCategory;
type BoardFilter = 'Semua Ukuran' | BoardType;

const boardFilterOptions: BoardFilter[] = [
  'Semua Ukuran',
  'Papan Single',
  'Papan Gandeng 2',
  'Papan Gandeng 3',
];

export function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('Semua');
  const [activeBoardType, setActiveBoardType] = useState<BoardFilter>('Semua Ukuran');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { selectCatalogProduct } = useOrderDraft();
  const { scrollTo } = useSmoothScroll();
  const { showToast } = useToast();
  const [gridRef, enableAnimations] = useAutoAnimate<HTMLDivElement>({
    duration: 280,
    easing: 'ease-out',
  });

  const handleSelectForForm = (product: CatalogProduct) => {
    selectCatalogProduct(product);
    showToast({
      title: `Model ${product.code} dipilih`,
      description: 'Silakan lengkapi teks ucapan dan alamat kirim di form pesanan.',
      variant: 'success',
    });
    scrollTo('#form-pesan', { offset: -76 });
  };

  useEffect(() => {
    enableAnimations(!shouldReduceMotion);
  }, [enableAnimations, shouldReduceMotion]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    return () => window.clearTimeout(timer);
  }, [activeBoardType, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterTab, number> = {
      Semua: catalogProducts.length,
      Wedding: 0,
      'Grand Opening': 0,
      'Duka Cita': 0,
      Wisuda: 0,
    };

    catalogProducts.forEach((item) => {
      counts[item.category] += 1;
    });

    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return catalogProducts.filter((product) => {
      const matchesCategory =
        activeCategory === 'Semua' || product.category === activeCategory;
      const matchesBoard =
        activeBoardType === 'Semua Ukuran' || product.boardType === activeBoardType;
      return matchesCategory && matchesBoard;
    });
  }, [activeBoardType, activeCategory]);

  const lightboxItems = useMemo<LightboxImageItem[]>(
    () =>
      filteredProducts.map((product) => ({
        id: product.id,
        src: product.image,
        alt: product.alt,
        title: `${product.name} (${product.code})`,
        category: `${product.category} • ${product.boardType}`,
        subtitle: `Ukuran ${product.dimensions} | ${product.priceRange}`,
        caption: product.summary,
        ctaUrl: buildProductOrderUrl(product),
        ctaLabel: 'Pesan Model Ini via WA',
      })),
    [filteredProducts],
  );

  return (
    <section
      id="katalog"
      aria-labelledby="katalog-heading"
      className="scroll-mt-20 border-t border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-ink">Katalog Papan Bunga</p>
            <h2
              id="katalog-heading"
              className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
            >
              Pilih Format Papan Sesuai Kebutuhan Acara
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Tersedia Papan Single, Gandeng 2, dan Gandeng 3 dengan warna serta logo instansi
              yang dapat disesuaikan. Klik foto untuk melihat ukuran penuh atau pesan langsung
              lewat WhatsApp.
            </p>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-xs font-semibold text-emerald-deep">
              Estimasi mulai 2-3 jam (Papan Single) • Gratis cek ejaan • Rating 5.0 Google Maps (62 ulasan)
            </p>
            <p className="mt-1 text-xs font-medium text-charcoal-muted">
              Catatan: harga yang tertera merupakan estimasi awal dan dapat dikonfirmasi ke admin WA.
            </p>
          </div>
        </div>

        <BoardSizeComparison
          activeBoardType={activeBoardType}
          onSelectBoardType={(board) => {
            setActiveBoardType((prev) => (prev === board ? 'Semua Ukuran' : board));
            setLightboxIndex(null);
          }}
        />

        <div
          role="group"
          aria-label="Filter kategori acara"
          className="glass-pill-tab mt-8 inline-flex max-w-full flex-wrap gap-1.5 rounded-xl p-1.5"
        >
          {catalogCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative inline-flex min-h-[44px] items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'text-ivory' : 'text-charcoal hover:text-emerald-deep'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="catalog-active-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-md bg-emerald-deep"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`text-xs ${
                      isActive ? 'text-gold' : 'text-charcoal-muted'
                    }`}
                  >
                    ({categoryCounts[category]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter ukuran papan"
            className="flex flex-wrap items-center gap-2"
          >
            {boardFilterOptions.map((board) => {
              const isSelected = activeBoardType === board;
              return (
                <button
                  key={board}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveBoardType(board);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex min-h-[44px] items-center rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-emerald-deep bg-emerald-deep text-ivory'
                      : 'border-border-control bg-ivory/70 text-charcoal hover:bg-ivory'
                  }`}
                >
                  {board}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="text-xs font-medium text-charcoal-muted">
            Menampilkan {filteredProducts.length} dari {catalogProducts.length} model
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="glass-surface mt-8 rounded-xl p-8 text-center">
            <p className="font-serif text-xl font-semibold text-charcoal">
              Model {activeCategory === 'Semua' ? '' : `${activeCategory} `}untuk {activeBoardType} siap dibuat custom.
            </p>
            <p className="mt-2 text-sm text-charcoal-muted">
              Kombinasi kategori dan ukuran ini dikerjakan langsung sesuai teks ucapan serta warna
              acara Anda. Hubungi admin 24 jam untuk rekomendasi desain cepat.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildCustomCategoryInquiryUrl(activeCategory, activeBoardType)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Pesan Custom via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Semua');
                  setActiveBoardType('Semua Ukuran');
                  setLightboxIndex(null);
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-control bg-ivory/80 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-ivory"
              >
                Reset Filter Katalog
              </button>
            </div>
          </div>
        ) : (
          <div ref={gridRef} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <article
                key={product.id}
                className="glass-surface group flex flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Perbesar foto ${product.name} (${product.code})`}
                  className="relative block w-full overflow-hidden text-left"
                >
                  <SmartImage
                    src={product.image}
                    alt={product.alt}
                    aspectClass="aspect-[4/3]"
                    width={900}
                    height={675}
                    hoverScale
                  />
                  <span className="glass-emerald absolute top-3 left-3 rounded-md px-2.5 py-1 text-xs font-semibold text-ivory">
                    {product.boardType}
                  </span>
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-white/20 bg-charcoal/80 px-2.5 py-1 text-xs font-medium text-ivory opacity-95 backdrop-blur-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Perbesar
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-gold-ink">{product.code}</span>
                    <span className="font-medium text-charcoal-muted">{product.category}</span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-charcoal">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {product.summary}
                  </p>

                  <dl className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-border-subtle py-2.5 text-xs">
                    <div className="flex items-center gap-1.5">
                      <dt className="text-charcoal-muted">Ukuran:</dt>
                      <dd className="font-semibold text-charcoal">{product.dimensions}</dd>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <dt className="sr-only">Kisaran harga</dt>
                      <dd className="font-semibold text-emerald-deep">{product.priceRange}</dd>
                    </div>
                  </dl>

                  <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-charcoal-muted">
                    {product.features.map((feat) => (
                      <li key={feat} className="inline-flex items-center gap-1.5">
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-ink" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => handleSelectForForm(product)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-emerald-deep px-3.5 py-2.5 text-xs font-semibold text-ivory transition-colors hover:bg-emerald-hover sm:text-sm"
                    >
                      <FileEdit className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Isi Ucapan & Pesan</span>
                    </button>
                    <a
                      href={buildProductOrderUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat WhatsApp langsung untuk ${product.name}`}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-border-control bg-ivory/80 px-3 py-2.5 text-xs font-semibold text-emerald-deep transition-colors hover:bg-ivory"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Chat WA</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Lihat pratinjau ${product.name}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border-control bg-ivory/75 text-emerald-deep transition-colors hover:bg-ivory"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
