import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { faqItems } from '../../data/faq';
import { siteConfig } from '../../data/siteConfig';
import { buildGeneralInquiryUrl } from '../../utils/whatsapp';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <p className="text-sm font-semibold text-gold-ink">Pertanyaan Umum</p>
          <h2
            id="faq-heading"
            className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
          >
            Hal yang Sering Ditanyakan Sebelum Memesan
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
            Informasi seputar lama pengerjaan, pemesanan tengah malam, format logo instansi, serta
            bukti foto pengiriman di Pekanbaru.
          </p>

          <a
            href={buildGeneralInquiryUrl('Tanya FAQ')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border-control bg-ivory px-4 py-2.5 text-sm font-semibold text-emerald-deep transition-colors hover:bg-ivory-surface"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Tanya Langsung Admin ({siteConfig.whatsapp.display})
          </a>
        </div>

        <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-8">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-emerald-deep"
                  >
                    <span className="font-serif text-lg font-semibold text-charcoal sm:text-xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-emerald-deep transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
