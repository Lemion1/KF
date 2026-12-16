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
    title: 'Pilih Model Papan',
    description:
      'Tentukan format Papan Single, Gandeng 2, atau Gandeng 3 dari katalog sesuai kategori acara dan anggaran.',
    icon: LayoutGrid,
  },
  {
    number: '02',
    title: 'Kirim Teks & Logo via WA',
    description:
      'Kirim nama penerima, ucapan, pengirim atau instansi, file logo (jika ada), serta kota tujuan, alamat, dan jam kirim.',
    icon: Send,
  },
  {
    number: '03',
    title: 'Konfirmasi & Pembayaran',
    description:
      'Admin mengecek jadwal pengiriman tercepat, mengonfirmasi total biaya termasuk ongkir, lalu memproses pesanan.',
    icon: CheckCircle2,
  },
  {
    number: '04',
    title: 'Proses Cepat & Foto Bukti',
    description:
      'Anda menerima foto hasil jadi sebelum kirim dan foto ulang setelah papan terpasang di lokasi acara, baik di Pekanbaru maupun kota tujuan lainnya.',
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
      className="relative scroll-mt-20 overflow-hidden bg-emerald-deep py-16 text-ivory md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 162, 82, 0.35) 0%, rgba(200, 162, 82, 0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-96 w-96 rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(250, 249, 246, 0.16) 0%, rgba(250, 249, 246, 0) 70%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-gold">Cara Pemesanan</p>
          <h2
            id="cara-pesan-heading"
            className="mt-2 font-serif text-3xl leading-tight font-semibold text-ivory sm:text-4xl"
          >
            Empat Langkah Ringkas Dari Pesan Hingga Terpasang
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ivory/85">
            Proses pemesanan dirancang langsung lewat WhatsApp agar order mendadak di siang maupun
            tengah malam tetap tertangani cepat.
          </p>
        </div>

        <ol ref={stepsRef} className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {orderSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="glass-dark-card relative flex flex-col rounded-xl p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-serif text-lg font-semibold text-gold">
                    Langkah {step.number}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/35 bg-white/10 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                {index < orderSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-11 -right-5 hidden h-[1px] w-5 bg-gold/35 lg:block"
                  />
                )}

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
              Butuh kirim cepat di Pekanbaru atau kota lain di Indonesia?
            </p>
            <p className="mt-1 text-xs text-ivory/80">
              Admin siap koordinasikan pengiriman 24 jam lewat WhatsApp {siteConfig.whatsapp.display}.
            </p>
          </div>

          <MagneticButton
            as="a"
            href={buildGeneralInquiryUrl('Konsultasi Cara Pesan')}
            target="_blank"
            rel="noopener noreferrer"
            variant="gold"
            className="focus-on-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Konsultasi & Pesan Sekarang
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
