import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';

export interface LightboxImageItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  subtitle?: string;
  caption?: string;
  ctaUrl?: string;
  ctaLabel?: string;
}

interface LightboxModalProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { lockScroll, unlockScroll } = useSmoothScroll();

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const total = items.length;

  const handlePrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, onChangeIndex, total]);

  const handleNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, onChangeIndex, total]);

  useEffect(() => {
    setIsZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    lockScroll();

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      unlockScroll();
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, lockScroll, unlockScroll]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isOpen, onClose]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (isZoomed || total <= 1 || event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || isZoomed || total <= 1) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${activeItem.title}`}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-charcoal/88 text-ivory backdrop-blur-lg"
        >
          <div className="flex items-center justify-between gap-4 border-b border-ivory/15 bg-charcoal/65 px-4 py-3 backdrop-blur-md sm:px-6">
            <div className="min-w-0">
              <span className="text-xs font-semibold text-gold">{activeItem.category}</span>
              <p className="text-xs text-ivory/75">
                Foto {activeIndex + 1} dari {total}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                aria-pressed={isZoomed}
                aria-label={isZoomed ? 'Perkecil tampilan foto' : 'Perbesar tampilan foto'}
                className="focus-on-dark inline-flex min-h-[44px] items-center gap-2 rounded-md border border-ivory/25 bg-charcoal px-3 text-xs font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                {isZoomed ? (
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{isZoomed ? 'Normal' : 'Perbesar'}</span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau foto"
                className="focus-on-dark inline-flex h-11 w-11 items-center justify-center rounded-md border border-ivory/25 bg-charcoal text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            data-lenis-prevent
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClose();
              }
            }}
          >
            {total > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto sebelumnya"
                className="focus-on-dark fixed top-1/2 left-6 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md border border-ivory/25 bg-charcoal/90 text-ivory transition-colors hover:border-gold hover:text-gold sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <motion.div
              key={activeItem.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="relative flex max-h-full max-w-4xl items-center justify-center"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                width={1000}
                height={750}
                className={`max-h-[60vh] w-auto rounded-md object-contain transition-transform duration-300 sm:max-h-[65vh] ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed((prev) => !prev)}
              />
            </motion.div>

            {total > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto berikutnya"
                className="focus-on-dark fixed top-1/2 right-6 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md border border-ivory/25 bg-charcoal/90 text-ivory transition-colors hover:border-gold hover:text-gold sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="border-t border-ivory/15 bg-charcoal/70 px-4 py-3.5 backdrop-blur-md sm:px-6 sm:py-4">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-serif text-base font-semibold text-ivory sm:text-lg">
                  {activeItem.title}
                </h3>
                {activeItem.subtitle && (
                  <p className="mt-0.5 text-xs font-medium text-gold">{activeItem.subtitle}</p>
                )}
                {activeItem.caption && (
                  <p className="mt-1 text-xs leading-relaxed text-ivory/80">
                    {activeItem.caption}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {total > 1 && (
                  <div className="flex items-center gap-2 sm:hidden">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Foto sebelumnya"
                      className="focus-on-dark inline-flex h-11 w-11 items-center justify-center rounded-md border border-ivory/25 bg-charcoal text-ivory transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Foto berikutnya"
                      className="focus-on-dark inline-flex h-11 w-11 items-center justify-center rounded-md border border-ivory/25 bg-charcoal text-ivory transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {activeItem.ctaUrl && (
                  <a
                    href={activeItem.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-on-dark inline-flex min-h-[44px] flex-1 shrink-0 items-center justify-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-[#b89242] sm:flex-initial"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {activeItem.ctaLabel ?? 'Pesan via WhatsApp'}
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
