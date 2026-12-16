import { useCallback, useEffect, useMemo, useState } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';
import { useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { googleMapsSummary, testimonialSlots } from '../../data/testimonials';

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(Boolean(shouldReduceMotion));

  const autoplayPlugin = useMemo(
    () =>
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        playOnInit: !shouldReduceMotion,
      }),
    [shouldReduceMotion],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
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
      className="scroll-mt-20 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-ink">Testimoni Pelanggan</p>
            <h2
              id="testimoni-heading"
              className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
            >
              Reputasi Terverifikasi di Google Maps Pekanbaru
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              {googleMapsSummary.note} Anda dapat membaca langsung seluruh ulasan asli pelanggan
              melalui profil Google Maps atau mengisi kutipan terpilih pada slot kartu berikut.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-gold/30 bg-emerald-deep px-5 py-4 text-ivory sm:flex-row sm:items-center sm:gap-5">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <span className="font-serif text-lg font-semibold text-ivory">
                  {googleMapsSummary.score} / {googleMapsSummary.maxScore}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-ivory/85">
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

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-xs font-medium text-charcoal-muted">
            Geser kartu atau gunakan tombol navigasi untuk melihat slot ulasan.
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Ulasan sebelumnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-control bg-ivory text-emerald-deep transition-colors hover:bg-ivory-surface"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Ulasan berikutnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-control bg-ivory text-emerald-deep transition-colors hover:bg-ivory-surface"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleAutoplay}
              aria-pressed={isAutoplayPaused}
              aria-label={isAutoplayPaused ? 'Jalankan slide otomatis' : 'Jeda slide otomatis'}
              className="inline-flex h-11 items-center gap-1.5 rounded-md border border-border-control bg-ivory px-3 text-xs font-semibold text-emerald-deep transition-colors hover:bg-ivory-surface"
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
          aria-label="Daftar slot ulasan pelanggan Kaciow Florist"
        >
          <div className="-ml-5 flex">
            {testimonialSlots.map((slot) => (
              <div
                key={slot.id}
                className="min-w-0 flex-[0_0_100%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <article className="flex h-full flex-col justify-between rounded-lg border border-border-subtle bg-ivory p-6">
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
                      <span className="rounded bg-ivory-surface px-2.5 py-1 text-[11px] font-semibold text-gold-ink">
                        {slot.isPlaceholder ? 'Slot Siap Isi' : 'Google Maps'}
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
                    <p className="mt-1 text-[11px] text-charcoal-muted">{slot.sourceLabel}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
