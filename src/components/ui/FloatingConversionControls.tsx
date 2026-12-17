import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';

export function FloatingConversionControls() {
  const { scrollTo } = useSmoothScroll();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isCatalogVisible, setIsCatalogVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const formEl = document.getElementById('form-pesan');
    const catalogEl = document.getElementById('katalog');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.id === 'form-pesan') {
            setIsFormVisible(entry.isIntersecting);
          } else if (entry.target.id === 'katalog') {
            setIsCatalogVisible(entry.isIntersecting);
          }
        });
      },
      { threshold: 0.15 },
    );

    if (formEl) observer.observe(formEl);
    if (catalogEl) observer.observe(catalogEl);

    return () => observer.disconnect();
  }, []);

  const secondaryTarget = isCatalogVisible ? '#form-pesan' : '#katalog';
  const secondaryLabel = isCatalogVisible ? 'Isi Form Pesan' : 'Lihat Sample';

  return (
    <>
      <div className="fixed right-6 bottom-6 z-40 hidden md:flex">
        <a
          href={buildGeneralInquiryUrl('floating')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Admin 24 Jam via WhatsApp"
          className="focus-on-dark editorial-emerald inline-flex h-14 items-center gap-2.5 rounded-full px-5 text-sm font-semibold text-ivory shadow-[0_14px_34px_-14px_rgba(14,39,31,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-hover"
        >
          <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
          <span>Chat Admin 24 Jam</span>
        </a>
      </div>

      <div
        role="region"
        aria-label="Aksi cepat pemesanan seluler"
        aria-hidden={isFormVisible}
        className={`glass-chrome fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(20,54,43,0.08)] transition-all duration-200 md:hidden ${
          isFormVisible
            ? 'pointer-events-none translate-y-full opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={secondaryTarget}
            tabIndex={isFormVisible ? -1 : undefined}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(secondaryTarget, { offset: -76 });
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-control bg-ivory/80 px-3 py-2.5 text-sm font-semibold text-emerald-deep transition-colors hover:bg-white"
          >
            {secondaryLabel}
          </a>
          <a
            href={buildGeneralInquiryUrl('floating')}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isFormVisible ? -1 : undefined}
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
