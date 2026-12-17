import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Camera,
  CheckCircle2,
  LayoutGrid,
  MessageCircle,
  Send,
  type LucideIcon,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface OrderStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const orderSteps: OrderStep[] = [
  {
    number: '01',
    title: 'Pilih jenis papan',
    description:
      'Tentukan Papan Bunga Suyok (mulai Rp 300.000) atau Styrofoam (mulai Rp 500.000) dari koleksi sample.',
    icon: LayoutGrid,
  },
  {
    number: '02',
    title: 'Kirim detail via WA',
    description:
      'Sampaikan teks ucapan, nama penerima, pengirim, file logo (jika ada), alamat, dan jam kirim.',
    icon: Send,
  },
  {
    number: '03',
    title: 'Konfirmasi pesanan',
    description:
      'Admin mengecek ulang ejaan nama lalu mengonfirmasi total biaya dan jadwal kirim tercepat.',
    icon: CheckCircle2,
  },
  {
    number: '04',
    title: 'Terima foto bukti',
    description:
      'Anda menerima foto hasil jadi di workshop dan foto ulang setelah papan berdiri di lokasi.',
    icon: Camera,
  },
];

export function OrderFlowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !sectionRef.current || !stepsRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = stepsRef.current?.querySelectorAll('li');
      if (!items || items.length === 0) return;

      gsap.from(items, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stepsRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cara-pesan"
      ref={sectionRef}
      aria-labelledby="cara-pesan-heading"
      className="relative scroll-mt-20 bg-emerald-deep py-20 text-ivory md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-gold">Alur Pemesanan</p>
          <h2
            id="cara-pesan-heading"
            className="mt-2 font-serif text-3xl leading-tight font-semibold text-ivory sm:text-4xl"
          >
            Empat Langkah Ringkas
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ivory/85">
            Pemesanan langsung lewat WhatsApp agar acara terjadwal maupun mendadak tertangani
            dengan tenang.
          </p>
        </div>

        <ol ref={stepsRef} className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {orderSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="relative flex flex-col border-t border-gold/30 pt-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-serif text-3xl font-normal text-gold tabular-nums">
                    {step.number}
                  </span>
                  <Icon className="h-4 w-4 text-gold/75" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-ivory">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/85">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-gold/25 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-ivory">
              Siap memesan untuk acara hari ini?
            </p>
            <p className="mt-1 text-xs text-ivory/80">
              Admin siaga 24 jam di WhatsApp {siteConfig.whatsapp.display} untuk Pekanbaru dan luar
              kota.
            </p>
          </div>

          <MagneticButton
            as="a"
            href={buildGeneralInquiryUrl('order-flow')}
            target="_blank"
            rel="noopener noreferrer"
            variant="gold"
            className="focus-on-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Pesan via WhatsApp
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
