import { MessageCircle } from 'lucide-react';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';

export function FloatingConversionControls() {
  const { scrollTo } = useSmoothScroll();

  return (
    <>
      <div className="fixed right-6 bottom-6 z-40 hidden md:flex">
        <a
          href={buildGeneralInquiryUrl('Floating Button Desktop')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Admin 24 Jam via WhatsApp"
          className="focus-on-dark inline-flex h-14 items-center gap-2.5 rounded-full border border-gold/50 bg-emerald-deep px-5 text-sm font-semibold text-ivory shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-hover"
        >
          <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
          <span>Chat Admin 24 Jam</span>
        </a>
      </div>

      <div
        role="region"
        aria-label="Aksi cepat pemesanan seluler"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-ivory px-3 py-2.5 shadow-[0_-4px_16px_rgba(20,54,43,0.08)] md:hidden"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="#katalog"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#katalog', { offset: -76 });
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-control bg-ivory px-3 py-2.5 text-sm font-semibold text-emerald-deep transition-colors hover:bg-ivory-surface"
          >
            Lihat Katalog
          </a>
          <a
            href={buildGeneralInquiryUrl('Bottom Bar Mobile')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-emerald-deep px-3 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Pesan WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
