import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';
import { MagneticButton } from '../ui/MagneticButton';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo, lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
      if (window.scrollY < 160) {
        setActiveHref('');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionEntries = siteConfig.navLinks
      .map((link) => {
        const el = document.getElementById(link.href.replace('#', ''));
        return el ? { href: link.href, el } : null;
      })
      .filter((entry): entry is { href: string; el: HTMLElement } => entry !== null);

    if (sectionEntries.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    sectionEntries.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    lockScroll();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();
    };
  }, [isOpen, lockScroll, unlockScroll]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    scrollTo(href, { offset: -76 });
  };

  return (
    <>
      <header
        className={`glass-chrome sticky top-0 z-30 border-b transition-all duration-300 ${
          isScrolled
            ? 'border-border-subtle shadow-[0_1px_0_rgba(20,54,43,0.06)]'
            : 'border-border-subtle/60'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#beranda', { offset: 0 });
            }}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md pr-2 text-emerald-deep"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="shrink-0"
            >
              <rect
                x="3"
                y="4"
                width="18"
                height="13"
                rx="2"
                stroke="#14362B"
                strokeWidth="1.6"
              />
              <path
                d="M7 20L9 17M17 20L15 17"
                stroke="#14362B"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M12 7C10.5 9 10.5 11.5 12 13.5C13.5 11.5 13.5 9 12 7Z"
                stroke="#C8A252"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 10.5C10 10.2 11 11 12 13.5M15.5 10.5C14 10.2 13 11 12 13.5"
                stroke="#C8A252"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-serif text-xl font-semibold tracking-tight text-emerald-deep">
              {siteConfig.brandName}
            </span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {siteConfig.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`inline-flex min-h-[44px] items-center rounded-md px-3 text-sm transition-colors hover:bg-ivory-surface hover:text-emerald-deep ${
                    isActive
                      ? 'bg-ivory-surface font-semibold text-emerald-deep'
                      : 'font-medium text-charcoal'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:inline-flex">
              <MagneticButton
                as="a"
                href={buildGeneralInquiryUrl('navbar')}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Pesan WA
              </MagneticButton>
            </div>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Buka menu navigasi"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-subtle bg-ivory text-charcoal transition-colors hover:bg-ivory-surface lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              className="fixed inset-0 bg-charcoal/45 backdrop-blur-sm"
            />

            <motion.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              data-lenis-prevent
              initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: 0, opacity: 0 } : { x: '100%' }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-border-subtle bg-ivory p-5 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <span className="font-serif text-lg font-semibold text-emerald-deep">
                    {siteConfig.brandName}
                  </span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      triggerRef.current?.focus();
                    }}
                    aria-label="Tutup menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-subtle text-charcoal transition-colors hover:bg-ivory-surface"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Menu seluler" className="mt-4 flex flex-col gap-1">
                  {siteConfig.navLinks.map((link) => {
                    const isActive = activeHref === link.href;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                        className={`flex min-h-[44px] items-center rounded-md px-3 text-base transition-colors hover:bg-ivory-surface hover:text-emerald-deep ${
                          isActive
                            ? 'bg-ivory-surface font-semibold text-emerald-deep'
                            : 'font-medium text-charcoal'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-border-subtle pt-5">
                <p className="text-xs font-semibold text-gold-ink">
                  {siteConfig.operatingHoursShort}
                </p>
                <p className="mt-1 text-sm font-semibold text-charcoal">
                  WhatsApp: {siteConfig.whatsapp.display}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                  {siteConfig.address.full}
                </p>

                <a
                  href={buildGeneralInquiryUrl('navbar')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-emerald-deep px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-emerald-hover"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Order via WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
