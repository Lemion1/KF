import { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Clock, Maximize2, MessageCircle } from 'lucide-react';
import {
  boardTypeOptions,
  catalogCategories,
  catalogProducts,
  type BoardType,
  type EventCategory,
} from '../../data/catalog';
import { buildProductOrderUrl } from '../../utils/whatsapp';
import { LightboxModal, type LightboxImageItem } from '../ui/LightboxModal';
import { SmartImage } from '../ui/SmartImage';

type FilterTab = 'Semua' | EventCategory;
type BoardFilter = 'Semua Jenis' | BoardType;

const boardFilterOptions: BoardFilter[] = ['Semua Jenis', ...boardTypeOptions];

export function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('Semua');
  const [activeBoardType, setActiveBoardType] = useState<BoardFilter>('Semua Jenis');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const hasFilteredRef = useRef(false);
  const [gridRef, enableAnimations] = useAutoAnimate<HTMLDivElement>({
    duration: 280,
    easing: 'ease-out',
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobile(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  useEffect(() => {
    enableAnimations(!shouldReduceMotion);
  }, [enableAnimations, shouldReduceMotion]);

  useEffect(() => {
    setShowAllMobile(false);
  }, [activeCategory, activeBoardType]);

  useEffect(() => {
    if (!hasFilteredRef.current) {
      hasFilteredRef.current = true;
      return;
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    return () => window.clearTimeout(timer);
  }, [activeCategory, activeBoardType, showAllMobile]);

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
        activeBoardType === 'Semua Jenis' || product.boardType === activeBoardType;
      return matchesCategory && matchesBoard;
    });
  }, [activeBoardType, activeCategory]);

  const visibleProducts = useMemo(() => {
    if (isMobile && !showAllMobile && filteredProducts.length > 4) {
      return filteredProducts.slice(0, 4);
    }
    return filteredProducts;
  }, [filteredProducts, isMobile, showAllMobile]);

  const lightboxItems = useMemo<LightboxImageItem[]>(
    () =>
      visibleProducts.map((product) => ({
        id: product.id,
        src: product.image,
        alt: product.alt,
        title: product.name,
        category: `Sample Referensi • ${product.category}`,
        subtitle: `${product.boardType} | ${product.startingPrice}`,
        caption: product.summary,
        ctaUrl: buildProductOrderUrl(product),
        ctaLabel: 'Pesan Jenis Ini via WA',
      })),
    [visibleProducts],
  );

  return (
    <section
      id="katalog"
      aria-labelledby="katalog-heading"
      className="scroll-mt-20 border-y border-border-subtle bg-ivory-surface/70 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-ink">Koleksi Sample</p>
            <h2
              id="katalog-heading"
              className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
            >
              Pilih Jenis Papan Bunga
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Tersedia Papan Bunga Suyok mulai Rp 300.000 dan Papan Bunga Styrofoam mulai Rp
              500.000. Setiap papan dirangkai khusus sesuai pesanan; foto di bawah adalah sample
              referensi sesuai jenisnya.
            </p>
          </div>

          <p className="text-xs font-medium text-charcoal-muted">
            Foto adalah sample referensi. Warna, teks, dan harga akhir dikonfirmasi via WA.
          </p>
        </div>

        <ul
          aria-label="Jaminan layanan pemesanan katalog"
          className="mt-8 grid grid-cols-1 gap-y-2.5 border-y border-border-subtle py-4 text-xs font-medium text-charcoal sm:grid-cols-2 sm:gap-x-6 lg:flex lg:items-center lg:justify-between"
        >
          <li className="flex items-center gap-2 tabular-nums">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-deep" aria-hidden="true" />
            <span>Papan Bunga Suyok mulai Rp 300.000</span>
          </li>
          <li className="flex items-center gap-2 tabular-nums">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-deep" aria-hidden="true" />
            <span>Papan Bunga Styrofoam mulai Rp 500.000</span>
          </li>
          <li className="flex items-center gap-2 tabular-nums">
            <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-deep" aria-hidden="true" />
            <span>Buka 24 jam setiap hari</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-deep" aria-hidden="true" />
            <span>Bukti foto jadi dan terpasang</span>
          </li>
        </ul>

        <div
          role="group"
          aria-label="Filter kategori acara"
          className="editorial-card mt-8 grid w-full grid-cols-2 gap-1.5 rounded-xl p-1.5 md:inline-flex md:w-auto md:flex-wrap"
        >
          {catalogCategories.map((category) => {
            const isActive = activeCategory === category;
            const isAll = category === 'Semua';
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative inline-flex min-h-[44px] w-full items-center justify-center rounded-md px-2.5 py-2 text-center text-[13px] font-semibold leading-tight transition-colors md:w-auto md:px-4 md:text-sm ${
                  isAll ? 'col-span-2 md:col-span-1' : ''
                } ${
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

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter jenis papan"
            className="grid w-full grid-cols-2 gap-2 md:flex md:w-auto md:flex-wrap md:items-center"
          >
            {boardFilterOptions.map((board) => {
              const isSelected = activeBoardType === board;
              const isAllBoards = board === 'Semua Jenis';
              return (
                <button
                  key={board}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveBoardType(board);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-md border px-2.5 py-2 text-center text-xs leading-tight font-semibold transition-colors md:w-auto md:px-3.5 ${
                    isAllBoards ? 'col-span-2 md:col-span-1' : ''
                  } ${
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

          <p aria-live="polite" aria-atomic="true" className="text-xs font-medium text-charcoal-muted">
            {isMobile && !showAllMobile && filteredProducts.length > 4
              ? `Menampilkan ${visibleProducts.length} dari ${filteredProducts.length} sample`
              : `Menampilkan ${filteredProducts.length} dari ${catalogProducts.length} sample`}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="editorial-card mt-8 rounded-xl p-8 text-center">
            <p className="font-serif text-xl font-semibold text-charcoal">
              Belum ada sample untuk kombinasi kategori dan jenis papan ini.
            </p>
            <p className="mt-2 text-sm text-charcoal-muted">
              Reset filter untuk melihat seluruh sample atau hubungi admin WhatsApp untuk custom
              rangkaian sesuai kebutuhan.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Semua');
                setActiveBoardType('Semua Jenis');
                setLightboxIndex(null);
              }}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-hover"
            >
              Reset Filter Katalog
            </button>
          </div>
        ) : (
          <>
            <div ref={gridRef} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product, index) => (
              <article
                key={product.id}
                className="editorial-card group flex flex-col overflow-hidden rounded-lg transition-all duration-300 hover:border-emerald-deep/35 hover:shadow-[0_18px_40px_-24px_rgba(20,54,43,0.22)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Perbesar foto ${product.name}`}
                  className="relative block w-full overflow-hidden text-left"
                >
                  <SmartImage
                    src={product.image}
                    alt={product.alt}
                    aspectClass="aspect-[16/9]"
                    width={960}
                    height={540}
                    fit="cover"
                    imgClassName={product.imagePositionClass ?? ''}
                    hoverScale
                  />
                  <span className="absolute top-3 left-3 rounded bg-emerald-deep/92 px-2.5 py-1 text-[11px] font-semibold tracking-[0.01em] text-ivory">
                    {product.boardType}
                  </span>
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-white/20 bg-charcoal/80 px-2.5 py-1 text-xs font-medium text-ivory opacity-95 backdrop-blur-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Perbesar
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-gold-ink">Sample Referensi</span>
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
                      <dt className="text-charcoal-muted">Jenis:</dt>
                      <dd className="font-semibold text-charcoal">{product.boardType}</dd>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <dt className="sr-only">Harga mulai</dt>
                      <dd className="font-semibold text-emerald-deep tabular-nums">
                        {product.startingPrice}
                      </dd>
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
                    <a
                      href={buildProductOrderUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-emerald-deep px-4 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-hover"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Pesan Jenis Ini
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

            {isMobile && !showAllMobile && filteredProducts.length > 4 && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowAllMobile(true)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-border-control bg-white px-5 py-3 text-sm font-semibold text-emerald-deep transition-colors hover:bg-ivory-surface"
                >
                  Lihat Semua Sample ({filteredProducts.length})
                </button>
              </div>
            )}
          </>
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
