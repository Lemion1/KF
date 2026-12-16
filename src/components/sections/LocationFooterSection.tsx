import { Clock, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import { useToast } from '../../providers/ToastProvider';

export function LocationFooterSection() {
  const { showToast } = useToast();
  const { scrollTo } = useSmoothScroll();
  const currentYear = new Date().getFullYear();

  const copyToClipboard = async (text: string, successTitle: string, description: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast({
        title: successTitle,
        description,
        variant: 'success',
      });
    } catch {
      showToast({
        title: 'Gagal menyalin otomatis',
        description: `Silakan salin secara manual: ${text}`,
        variant: 'error',
      });
    }
  };

  return (
    <>
      <section
        id="lokasi"
        aria-labelledby="lokasi-heading"
        className="scroll-mt-20 border-t border-border-subtle bg-ivory-surface/75 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-ink">Workshop & Area Layanan</p>
            <h2
              id="lokasi-heading"
              className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
            >
              Lokasi Workshop di Marpoyan Damai, Pekanbaru
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Pemesanan dilayani penuh secara online via WhatsApp 24 jam, maupun datang langsung
              ke workshop kami di Jl. Paus.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-lg border border-border-subtle bg-ivory p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ivory-surface text-emerald-deep">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      Alamat Workshop
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal-muted">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ivory-surface text-emerald-deep">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      Jam Operasional
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal-muted">
                      {siteConfig.operatingHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ivory-surface text-emerald-deep">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      Nomor WhatsApp 24 Jam
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-emerald-deep">
                      {siteConfig.whatsapp.display}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5 border-t border-border-subtle pt-6">
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      siteConfig.address.full,
                      'Alamat berhasil disalin',
                      siteConfig.address.full,
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border-control bg-ivory px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-ivory-surface"
                >
                  <Copy className="h-3.5 w-3.5 text-emerald-deep" aria-hidden="true" />
                  Salin Alamat
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      siteConfig.whatsapp.display,
                      'Nomor WhatsApp disalin',
                      siteConfig.whatsapp.display,
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border-control bg-ivory px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-ivory-surface"
                >
                  <Copy className="h-3.5 w-3.5 text-emerald-deep" aria-hidden="true" />
                  Salin Nomor WA
                </button>

                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-emerald-deep px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-emerald-hover"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden rounded-lg border border-border-subtle bg-ivory-surface sm:aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
              <iframe
                src={siteConfig.googleMapsEmbedUrl}
                title="Peta lokasi Kaciow Florist di Jl. Paus, Tangkerang Tengah, Marpoyan Damai, Pekanbaru"
                width="800"
                height="500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-emerald-deep pt-14 pb-24 text-ivory md:pb-10">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-ivory">
                {siteConfig.brandName}
              </p>
              <p className="mt-1 text-xs font-semibold text-gold">
                {siteConfig.brandTagline}
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80">
                {siteConfig.shortDescription}
              </p>
              <p className="mt-4 text-xs font-semibold text-gold">
                {siteConfig.operatingHoursShort}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-serif text-base font-semibold text-ivory">Navigasi</h3>
              <ul className="mt-3 space-y-1">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href, { offset: -76 });
                      }}
                      className="focus-on-dark inline-flex min-h-[36px] items-center text-sm text-ivory/80 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#form-pesan"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#form-pesan', { offset: -76 });
                    }}
                    className="focus-on-dark inline-flex min-h-[36px] items-center text-sm text-ivory/80 transition-colors hover:text-gold"
                  >
                    Form Pesan WA
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-serif text-base font-semibold text-ivory">
                Kontak & Reputasi
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                {siteConfig.address.full}
              </p>
              <p className="mt-2 text-sm font-semibold text-ivory">
                WhatsApp: {siteConfig.whatsapp.display}
              </p>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-on-dark mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-gold underline decoration-gold/50 underline-offset-4 hover:decoration-gold"
              >
                <span>
                  Rating {siteConfig.reputation.score} / {siteConfig.reputation.maxScore} (
                  {siteConfig.reputation.reviewCount} Ulasan Google Maps)
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-gold/25 pt-6 text-xs text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
            <span>
              &copy; {currentYear} {siteConfig.brandName}. Seluruh hak cipta dilindungi.
            </span>
            <span>Papan Bunga Pekanbaru 24 Jam | Jl. Paus, Marpoyan Damai</span>
          </div>
        </div>
      </footer>
    </>
  );
}
