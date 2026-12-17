import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Camera, Clock, MapPin, Star, type LucideIcon } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

interface ValueItem {
  number: string;
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
}

const valueItems: ValueItem[] = [
  {
    number: '01',
    title: 'Rapi dari dekat, tegas dari jalan',
    description:
      'Bunga penuh, warna tenang, dan logo instansi proporsional membuat penerima langsung merasakan kesungguhan Anda.',
    detail: 'Mendukung logo PNG, PDF, CDR, AI, atau JPG beresolusi tinggi.',
    icon: Award,
  },
  {
    number: '02',
    title: 'Bukti foto dua tahap',
    description:
      'Terima foto hasil rangkai sebelum berangkat dan foto ulang setelah papan berdiri tegak di lokasi.',
    detail: 'Dikirim langsung ke WhatsApp di setiap pesanan.',
    icon: Camera,
  },
  {
    number: '03',
    title: 'Siaga 24 jam setiap hari',
    description:
      'Siap menerima pesanan mendadak malam atau dini hari agar ucapan Anda tetap tiba lebih awal.',
    detail: 'WhatsApp langsung di 0821-7448-9385.',
    icon: Clock,
  },
  {
    number: '04',
    title: 'Pekanbaru hingga seluruh Indonesia',
    description:
      'Area Pekanbaru dirangkai di workshop Jl. Paus; luar kota dikirim lewat jaringan partner florist resmi kami.',
    detail: 'Satu pintu via WhatsApp, lengkap bukti foto terpasang.',
    icon: MapPin,
  },
];

export function ValuePropositionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !sectionRef.current || !listRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const rows = listRef.current?.querySelectorAll('li');
      if (!rows || rows.length === 0) return;

      gsap.from(rows, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="keunggulan"
      ref={sectionRef}
      aria-labelledby="keunggulan-heading"
      className="py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-sm font-semibold text-gold-ink">Kesan Bagi Penerima</p>
          <h2
            id="keunggulan-heading"
            className="mt-3 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
          >
            Kiriman yang Langsung Diingat Tuan Rumah.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
            Di antara banyak ucapan, papan yang rapi dan serasi selalu ditempatkan di barisan
            depan. Setiap huruf, warna, dan logo kami kerjakan teliti agar nama Anda hadir membawa
            wibawa.
          </p>

          <div className="editorial-emerald mt-8 rounded-xl p-6 text-ivory">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-gold text-gold"
                  />
                ))}
              </div>
              <span className="font-serif text-xl font-semibold text-ivory tabular-nums">
                {siteConfig.reputation.score} / {siteConfig.reputation.maxScore}
              </span>
            </div>

            <p className="mt-2 text-sm text-ivory/90">
              Rating sempurna dari{' '}
              <strong className="font-semibold text-ivory">
                {siteConfig.reputation.reviewCount} ulasan
              </strong>{' '}
              di Google Maps.
            </p>

            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-on-dark mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-gold underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-gold"
            >
              Lihat Ulasan Google Maps
            </a>
          </div>
        </div>

        <ol
          ref={listRef}
          className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7"
        >
          {valueItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.number} className="py-6 sm:py-7">
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span className="w-10 shrink-0 font-serif text-2xl font-normal text-gold-ink tabular-nums sm:w-12 sm:text-3xl">
                    {item.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                        {item.title}
                      </h3>
                      <Icon className="h-4 w-4 shrink-0 text-emerald-deep/75" aria-hidden="true" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                      {item.description}
                    </p>
                    <p className="mt-2 text-xs font-medium text-emerald-deep">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
