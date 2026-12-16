import { useEffect, useState } from 'react';
import { FileEdit, MessageCircle } from 'lucide-react';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';

export function FloatingConversionControls() {
  const { scrollTo } = useSmoothScroll();
  const [isFormInView, setIsFormInView] = useState(false);

  useEffect(() => {
    const formSection = document.getElementById('form-pesan');
    if (!formSection || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsFormInView(entry.isIntersecting);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(formSection);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="fixed right-6 bottom-6 z-40 hidden md:flex">
        <a
          href={buildGeneralInquiryUrl('Floating Button Desktop')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Admin 24 Jam via WhatsApp"
          className="focus-on-dark glass-emerald inline-flex h-14 items-center gap-2.5 rounded-full px-5 text-sm font-semibold text-ivory transition-transform duration-200 hover:-translate-y-0.5"
        >
          <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
          <span>Chat Admin 24 Jam</span>
        </a>
      </div>

      <div
        role="region"
        aria-label="Aksi cepat pemesanan seluler"
        aria-hidden={isFormInView}
        className={`glass-surface-strong fixed inset-x-0 bottom-0 z-40 border-t px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(20,54,43,0.1)] transition-transform duration-200 md:hidden ${
          isFormInView ? 'pointer-events-none translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="#form-pesan"
            tabIndex={isFormInView ? -1 : undefined}
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#form-pesan', { offset: -76 });
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-border-control bg-ivory/85 px-3 py-2.5 text-sm font-semibold text-emerald-deep transition-colors hover:bg-white"
          >
            <FileEdit className="h-4 w-4" aria-hidden="true" />
            <span>Form Cepat</span>
          </a>
          <a
            href={buildGeneralInquiryUrl('Bottom Bar Mobile')}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isFormInView ? -1 : undefined}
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
