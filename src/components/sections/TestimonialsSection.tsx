import { useCallback, useEffect, useMemo, useState } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';
import { useReducedMotion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { googleMapsSummary, testimonialSlots } from '../../data/testimonials';

const verifiedTrustCards = [
  {
    id: 'trust-rating',
    title: `Rating ${googleMapsSummary.score} / ${googleMapsSummary.maxScore}`,
    description: `${googleMapsSummary.reviewCount} ulasan pelanggan terverifikasi langsung di profil Google Maps Kaciow Florist.`,
    icon: Star,
  },
  {
    id: 'trust-workshop',
    title: 'Workshop Fisik Jelas',
    description: `Dikerjakan di ${siteConfig.address.full}.`,
    icon: MapPin,
  },
  {
    id: 'trust-photo',
    title: 'Bukti Foto 2 Tahap',
    description:
      'Foto hasil jadi sebelum berangkat dan foto terpasang di lokasi dikirim via WhatsApp.',
    icon: Camera,
  },
] as const;

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(Boolean(shouldReduceMotion));

  const verifiedReviews = useMemo(
    () => testimonialSlots.filter((slot) => !slot.isPlaceholder),
    [],
  );

  const autoplayPlugin = useMemo(
    () =>
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        playOnInit: !shouldReduceMotion && verifiedReviews.length > 0,
      }),
    [shouldReduceMotion, verifiedReviews.length],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: verifiedReviews.length > 1,
      align: 'start',
    },
    [autoplayPlugin],
  );

  useEffect(() => {
    setIsAutoplayPaused(Boolean(shouldReduceMotion));
  }, [shouldReduceMotion]);

  const handlePrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const handleNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const toggleAutoplay = useCallback(() => {
    if (!emblaApi) return;
    const autoplay = emblaApi.plugins()?.autoplay;
    if (!autoplay) return;

    if (isAutoplayPaused) {
      autoplay.play();
      setIsAutoplayPaused(false);
    } else {
      autoplay.stop();
      setIsAutoplayPaused(true);
    }
  }, [emblaApi, isAutoplayPaused]);

  return (
    <section
      id="testimoni"
      aria-labelledby="testimoni-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-ink">Ulasan Pelanggan</p>
            <h2
              id="testimoni-heading"
              className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
            >
              Rating 5.0 di Google Maps
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Baca langsung {googleMapsSummary.reviewCount} ulasan asli pelanggan Pekanbaru dan luar
              kota di profil Google Maps kami.
            </p>
          </div>

          <div className="editorial-emerald flex flex-col gap-3 rounded-xl px-5 py-4 text-ivory sm:flex-row sm:items-center sm:gap-5">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <span className="font-serif text-lg font-semibold text-ivory tabular-nums">
                  {googleMapsSummary.score} / {googleMapsSummary.maxScore}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-ivory/85 tabular-nums">
                {googleMapsSummary.reviewCount} Ulasan Google Maps
              </p>
            </div>

            <a
              href={googleMapsSummary.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-on-dark inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-md bg-gold px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-[#b89242]"
            >
              <span>Baca 62 Ulasan Asli</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {verifiedReviews.length > 0 ? (
          <>
            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-charcoal-muted">
                Geser untuk melihat sorotan ulasan.
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Ulasan sebelumnya"
                  className="editorial-card inline-flex h-11 w-11 items-center justify-center rounded-md text-emerald-deep transition-colors hover:border-emerald-deep/35 hover:bg-ivory-surface/50"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Ulasan berikutnya"
                  className="editorial-card inline-flex h-11 w-11 items-center justify-center rounded-md text-emerald-deep transition-colors hover:border-emerald-deep/35 hover:bg-ivory-surface/50"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={toggleAutoplay}
                  aria-pressed={isAutoplayPaused}
                  aria-label={isAutoplayPaused ? 'Jalankan slide otomatis' : 'Jeda slide otomatis'}
                  className="editorial-card inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-xs font-semibold text-emerald-deep transition-colors hover:border-emerald-deep/35 hover:bg-ivory-surface/50"
                >
                  {isAutoplayPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Putar</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Jeda</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              ref={emblaRef}
              className="mt-5 overflow-hidden"
              role="region"
              aria-roledescription="carousel"
              aria-label="Daftar ulasan pelanggan Kaciow Florist"
            >
              <div className="-ml-5 flex">
                {verifiedReviews.map((slot) => (
                  <div
                    key={slot.id}
                    className="min-w-0 flex-[0_0_100%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                  >
                    <article className="editorial-card flex h-full flex-col justify-between rounded-xl p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5" aria-hidden="true">
                            {Array.from({ length: slot.rating }).map((_, idx) => (
                              <Star
                                key={idx}
                                className="h-4 w-4 fill-gold-ink text-gold-ink"
                              />
                            ))}
                          </div>
                          <span className="rounded bg-ivory-surface px-2.5 py-1 text-xs font-semibold text-gold-ink">
                            Google Maps
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-charcoal">
                          {slot.quote}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-border-subtle pt-4">
                        <p className="font-serif text-base font-semibold text-charcoal">
                          {slot.reviewerLabel}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-emerald-deep">
                          {slot.categoryContext}
                        </p>
                        <p className="mt-1 text-xs text-charcoal-muted">{slot.sourceLabel}</p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {verifiedTrustCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.id}
                  className="editorial-card flex flex-col justify-between rounded-lg p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-xl font-semibold text-charcoal tabular-nums">
                        {card.title}
                      </h3>
                      <Icon className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
