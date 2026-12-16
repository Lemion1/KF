import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useOrderDraft } from '../../providers/OrderDraftProvider';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { useToast } from '../../providers/ToastProvider';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';
import { LiveEstimateBadge } from '../ui/LiveEstimateBadge';
import { MagneticButton } from '../ui/MagneticButton';
import { SmartImage } from '../ui/SmartImage';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85';

const quickIntents = [
  { label: 'Duka Cita (Prioritas)', category: 'Duka Cita', urgent: true },
  { label: 'Wedding', category: 'Wedding', urgent: false },
  { label: 'Grand Opening', category: 'Grand Opening', urgent: false },
  { label: 'Wisuda & Pelantikan', category: 'Wisuda', urgent: false },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { selectQuickIntent } = useOrderDraft();
  const { showToast } = useToast();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !sectionRef.current || !headlineRef.current) {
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

    const runAnimations = () => {
      if (isCancelled || !sectionRef.current || !headlineRef.current) return;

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
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(runAnimations);
    } else {
      runAnimations();
    }

    return () => {
      isCancelled = true;
      ctx?.revert();
      revertSplit();
    };
  }, []);

  const handleQuickIntent = (category: string, urgent: boolean, label: string) => {
    selectQuickIntent(category, { urgent });
    showToast({
      title: `Kategori ${category} dipilih`,
      description: urgent
        ? 'Jadwal prioritas darurat sudah disiapkan di form pesanan.'
        : `Silakan lengkapi ucapan untuk acara ${label} di bawah ini.`,
      variant: 'info',
    });
    scrollTo('#form-pesan', { offset: -76 });
  };

  return (
    <section
      id="beranda"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip py-7 md:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 lg:grid-cols-12 lg:gap-12">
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
            className="mt-3 font-serif text-[2rem] leading-[1.1] font-semibold tracking-[-0.02em] text-charcoal sm:mt-4 sm:text-5xl lg:text-[3.4rem]"
          >
            Papan Bunga Rapi & Cepat Kirim di Pekanbaru hingga Seluruh Indonesia.
          </h1>

          <div>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-charcoal-muted sm:mt-5 sm:text-lg">
              Melayani Papan Single, Gandeng 2, Gandeng 3, hingga custom logo instansi dari workshop
              Jl. Paus, Pekanbaru. Untuk kiriman ke luar kota, pesanan Anda diproses melalui jaringan
              partner florist terpercaya di seluruh kota Indonesia dengan standar bukti foto hasil
              jadi dan terpasang.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8">
              <MagneticButton
                as="a"
                href={buildGeneralInquiryUrl('Order dari Hero')}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Pesan Cepat via WA (24 Jam)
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

            <LiveEstimateBadge variant="compact" />

            <div className="mt-5">
              <p className="text-xs font-semibold text-charcoal-muted">
                Pesan cepat berdasarkan acara (langsung ke form):
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {quickIntents.map((intent) => (
                  <button
                    key={intent.label}
                    type="button"
                    onClick={() =>
                      handleQuickIntent(intent.category, intent.urgent, intent.label)
                    }
                    className={`inline-flex min-h-[44px] items-center rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      intent.urgent
                        ? 'border-emerald-deep/40 bg-emerald-deep/10 text-emerald-deep hover:bg-emerald-deep hover:text-ivory'
                        : 'border-border-control bg-ivory/80 text-charcoal hover:border-emerald-deep hover:bg-ivory'
                    }`}
                  >
                    {intent.label}
                  </button>
                ))}
              </div>
            </div>

            <dl className="glass-surface mt-6 grid grid-cols-1 gap-3.5 rounded-xl p-4 sm:mt-10 sm:grid-cols-3 sm:gap-5 sm:p-5">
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
