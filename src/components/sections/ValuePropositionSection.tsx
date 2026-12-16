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
    title: 'Operasional 24 Jam Nonstop',
    description:
      'Siap menerima pesanan mendadak malam hari, akhir pekan, maupun dini hari untuk kabar duka cita atau acara pagi.',
    detail: 'Respon admin langsung via WhatsApp 0821-7448-9385.',
    icon: Clock,
  },
  {
    number: '02',
    title: 'Jaminan Foto Bukti 2 Tahap',
    description:
      'Setiap pemesan menerima foto papan bunga yang sudah selesai dirangkai di workshop dan foto ulang setelah berdiri di lokasi.',
    detail: 'Memastikan ejaan nama, gelar, dan posisi terpasang sesuai permintaan.',
    icon: Camera,
  },
  {
    number: '03',
    title: 'Bebas Custom Desain & Logo Instansi',
    description:
      'Pilihan warna latar, susunan huruf rapi, serta pemasangan logo perusahaan atau instansi untuk Papan Single maupun Gandeng 2 dan 3.',
    detail: 'Mendukung file logo PNG transparan, PDF, CDR, AI, atau JPG resolusi tinggi.',
    icon: Award,
  },
  {
    number: '04',
    title: 'Kirim Cepat Pekanbaru & Seluruh Indonesia',
    description:
      'Untuk area Pekanbaru dikirim langsung dari workshop Jl. Paus, Marpoyan Damai. Pesanan luar kota dikerjakan lewat jaringan partner florist kami di seluruh kota Indonesia agar lebih cepat tiba di lokasi.',
    detail:
      'Satu pintu via WhatsApp 0821-7448-9385, tetap mendapat bukti foto hasil jadi dan terpasang di kota tujuan.',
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
      className="py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-sm font-semibold text-gold-ink">Kenapa Kaciow Florist</p>
          <h2
            id="keunggulan-heading"
            className="mt-3 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
          >
            Dikerjakan di Workshop Sendiri, Dikirim Tepat Waktu ke Lokasi Acara.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
            Berbasis di Jl. Paus, Tangkerang Tengah, Marpoyan Damai, kami merangkai langsung
            pesanan area Pekanbaru sekaligus melayani pengiriman ke seluruh kota di Indonesia
            melalui jaringan partner florist terkoordinasi.
          </p>

          <div className="glass-emerald mt-8 rounded-xl p-6 text-ivory">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-gold text-gold"
                  />
                ))}
              </div>
              <span className="font-serif text-xl font-semibold text-ivory">
                {siteConfig.reputation.score} / {siteConfig.reputation.maxScore}
              </span>
            </div>

            <p className="mt-2 text-sm text-ivory/90">
              Rating sempurna dari{' '}
              <strong className="font-semibold text-ivory">
                {siteConfig.reputation.reviewCount} ulasan pelanggan
              </strong>{' '}
              di Google Maps.
            </p>

            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-on-dark mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-gold underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-gold"
            >
              Lihat Profil & Ulasan di Google Maps
            </a>
          </div>
        </div>

        <ol ref={listRef} className="space-y-4 lg:col-span-7">
          {valueItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.number} className="glass-surface rounded-xl p-5 sm:p-6">
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex shrink-0 flex-col items-center gap-2 pt-1">
                    <span className="font-serif text-sm font-semibold text-gold-ink">
                      {item.number}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/75 bg-ivory/75 text-emerald-deep shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                      {item.title}
                    </h3>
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
