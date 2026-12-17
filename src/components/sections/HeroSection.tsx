import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';
import { MagneticButton } from '../ui/MagneticButton';
import { SmartImage } from '../ui/SmartImage';

const HERO_IMAGE_URL = '/images/catalog/sample-styrofoam-pelantikan.jpg';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    if (prefersReducedMotion || !isDesktop || !sectionRef.current || !headlineRef.current) {
      return;
    }

    let isCancelled = false;
    let split: SplitType | null = null;
    let hasReverted = false;
    let ctx: gsap.Context | null = null;

    const revertSplit = () => {
      if (hasReverted) return;
      hasReverted = true;
      split?.revert();
      split = null;
    };

    const readyPromise = document.fonts?.ready ?? Promise.resolve();

    readyPromise.then(() => {
      if (isCancelled || !sectionRef.current || !headlineRef.current) {
        return;
      }

      ctx = gsap.context(() => {
        if (headlineRef.current) {
          split = new SplitType(headlineRef.current, { types: 'lines' });

          // Wrap each generated line in an overflow-hidden mask, then revert on completion so resize reflows cleanly.
          if (split.lines && split.lines.length > 0) {
            split.lines.forEach((line) => {
              const wrapper = document.createElement('span');
              wrapper.className = 'split-line-mask';
              line.parentNode?.insertBefore(wrapper, line);
              wrapper.appendChild(line);
            });

            gsap.from(split.lines, {
              yPercent: 105,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              onComplete: revertSplit,
            });
          }
        }
      }, sectionRef);
    });

    return () => {
      isCancelled = true;
      ctx?.revert();
      revertSplit();
    };
  }, []);

  return (
    <section
      id="beranda"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip py-12 md:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="hidden h-[1px] w-8 bg-gold-ink sm:block" aria-hidden="true" />
            <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-gold-ink sm:text-sm">
              <span className="whitespace-nowrap">Marpoyan Damai, Pekanbaru</span>
              <span aria-hidden="true">•</span>
              <span className="whitespace-nowrap">
                Buka 24 Jam<span className="hidden sm:inline"> Setiap Hari</span>
              </span>
            </p>
          </div>

          <h1
            id="hero-heading"
            ref={headlineRef}
            className="mt-5 font-serif text-[2.45rem] leading-[1.04] font-semibold tracking-[-0.025em] text-charcoal sm:text-5xl lg:text-[3.85rem]"
          >
            Papan Bunga Premium, Hadir Membawa{' '}
            <em className="font-normal italic text-emerald-deep">Penghormatan.</em>
          </h1>

          <div>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
              Kami merangkai Papan Bunga Suyok (mulai Rp 300.000) dan Styrofoam (mulai Rp 500.000)
              dengan bunga penuh dan huruf rapi agar penerima langsung merasakan kehormatan dari
              ucapan Anda. Dikerjakan di workshop Jl. Paus, Pekanbaru dan melayani pengiriman ke
              seluruh Indonesia dengan bukti foto dua tahap.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                as="a"
                href={buildGeneralInquiryUrl('hero')}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Pesan via WhatsApp
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#katalog"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#katalog', { offset: -76 });
                }}
                variant="outline"
              >
                Lihat Sample
              </MagneticButton>
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-border-subtle pt-6 sm:grid-cols-3 sm:gap-8">
              <div>
                <dt className="text-xs font-medium text-charcoal-muted">Reputasi Google Maps</dt>
                <dd className="mt-1 tabular-nums">
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-lg font-semibold text-emerald-deep underline decoration-gold-ink/50 underline-offset-4 hover:decoration-emerald-deep"
                  >
                    {siteConfig.reputation.score} / {siteConfig.reputation.maxScore} (
                    {siteConfig.reputation.reviewCount} ulasan)
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-charcoal-muted">Layanan Nonstop</dt>
                <dd className="mt-1 font-serif text-lg font-semibold text-charcoal tabular-nums">
                  24 Jam Setiap Hari
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-charcoal-muted">Jaminan Transparansi</dt>
                <dd className="mt-1 font-serif text-lg font-semibold text-charcoal">
                  Bukti Foto 2 Tahap
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="editorial-card rounded-xl p-2">
            <SmartImage
              src={HERO_IMAGE_URL}
              alt="Papan bunga styrofoam Kaciow Florist bernuansa hijau emas ucapan pelantikan di Pekanbaru"
              aspectClass="aspect-[4/5]"
              width={647}
              height={686}
              priority
              className="rounded-lg"
            />
          </div>

          <div className="editorial-emerald mt-3 rounded-xl px-5 py-4 text-ivory">
            <p className="text-xs font-semibold text-gold">Standar Kaciow Florist</p>
            <p className="mt-1 font-serif text-base font-semibold text-ivory">
              Rapi Dilihat, Layak Difoto
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ivory/85">
              Foto hasil jadi dan foto terpasang dikirim langsung ke WhatsApp Anda sebelum acara
              dimulai.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
