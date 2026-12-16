import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';
import { MagneticButton } from '../ui/MagneticButton';
import { SmartImage } from '../ui/SmartImage';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const contentBlockRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !sectionRef.current || !headlineRef.current) {
      return;
    }

    let split: SplitType | null = null;
    let hasReverted = false;

    const revertSplit = () => {
      if (hasReverted) return;
      hasReverted = true;
      split?.revert();
      split = null;
    };

    const ctx = gsap.context(() => {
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
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            onComplete: revertSplit,
          });
        }
      }

      if (contentBlockRef.current) {
        gsap.from(contentBlockRef.current, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          delay: 0.25,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }

      if (parallaxRef.current) {
        gsap.fromTo(
          parallaxRef.current,
          { yPercent: -3 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      revertSplit();
    };
  }, []);

  return (
    <section
      id="beranda"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip py-10 md:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold-ink" aria-hidden="true" />
            <p className="text-sm font-semibold text-gold-ink">
              Marpoyan Damai, Pekanbaru • Buka 24 Jam Setiap Hari
            </p>
          </div>

          <h1
            id="hero-heading"
            ref={headlineRef}
            className="mt-4 font-serif text-4xl leading-[1.08] font-semibold tracking-[-0.02em] text-charcoal sm:text-5xl lg:text-[3.4rem]"
          >
            Papan Bunga Rapi & Cepat Kirim di Pekanbaru, Kapan Pun Anda Butuh.
          </h1>

          <div ref={contentBlockRef}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
              Melayani Papan Single, Gandeng 2, Gandeng 3, hingga custom desain dan pemasangan logo
              instansi dari workshop Jl. Paus. Setiap pesanan disertai bukti foto hasil jadi sebelum
              berangkat dan foto setelah terpasang di lokasi acara.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                as="a"
                href={buildGeneralInquiryUrl('Order dari Hero')}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order via WhatsApp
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
                Lihat Katalog
              </MagneticButton>
            </div>

            <dl className="glass-surface mt-10 grid grid-cols-1 gap-5 rounded-xl p-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-charcoal-muted">Reputasi Google Maps</dt>
                <dd className="mt-1">
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-lg font-semibold text-emerald-deep underline decoration-gold-ink/50 underline-offset-4 hover:decoration-emerald-deep"
                  >
                    {siteConfig.reputation.score} / {siteConfig.reputation.maxScore} ({siteConfig.reputation.reviewCount} ulasan)
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-charcoal-muted">Layanan Nonstop</dt>
                <dd className="mt-1 font-serif text-lg font-semibold text-charcoal">
                  24 Jam Setiap Hari
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-charcoal-muted">Transparansi Kirim</dt>
                <dd className="mt-1 font-serif text-lg font-semibold text-charcoal">
                  Bukti Foto 2 Tahap
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative">
            <div ref={parallaxRef} className="glass-surface rounded-xl p-2.5 will-change-transform">
              <SmartImage
                src={HERO_IMAGE_URL}
                alt="Rangkaian papan bunga ucapan acara di Pekanbaru oleh Kaciow Florist"
                aspectClass="aspect-[4/5]"
                width={800}
                height={1000}
                priority
                className="rounded-lg"
              />
            </div>

            <div className="glass-emerald relative mt-4 rounded-xl px-5 py-4 text-ivory sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-xs">
              <p className="text-xs font-semibold text-gold">Jaminan Kaciow Florist</p>
              <p className="mt-1 font-serif text-base font-semibold text-ivory">
                Bukti Foto Hasil Jadi & Terpasang
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/85">
                Foto dikirim langsung ke WhatsApp Anda sebelum armada berangkat dan setelah papan
                berdiri rapi di lokasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
