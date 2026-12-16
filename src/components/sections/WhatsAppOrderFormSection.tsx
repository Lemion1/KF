import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Send } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useToast } from '../../providers/ToastProvider';
import { buildCustomOrderUrl, type CustomOrderPayload } from '../../utils/whatsapp';
import { MagneticButton } from '../ui/MagneticButton';

type FormField = keyof CustomOrderPayload;
type FormErrors = Partial<Record<FormField, string>>;

const eventOptions = [
  'Wedding',
  'Grand Opening',
  'Duka Cita',
  'Wisuda',
  'Lainnya',
] as const;

const boardOptions = [
  'Papan Single',
  'Papan Gandeng 2',
  'Papan Gandeng 3',
  'Custom Desain / Logo',
] as const;

export function WhatsAppOrderFormSection() {
  const { showToast } = useToast();
  const [form, setForm] = useState<CustomOrderPayload>({
    eventCategory: 'Wedding',
    boardType: 'Papan Single',
    greetingText: '',
    senderName: '',
    deliverySchedule: '',
    locationAddress: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastGeneratedUrl, setLastGeneratedUrl] = useState<string | null>(null);

  const greetingRef = useRef<HTMLTextAreaElement>(null);
  const senderRef = useRef<HTMLInputElement>(null);
  const scheduleRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLTextAreaElement>(null);

  const updateField = (field: FormField, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};

    if (!form.greetingText.trim()) {
      nextErrors.greetingText = 'Isi teks ucapan yang akan dipasang pada papan bunga.';
    }
    if (!form.senderName.trim()) {
      nextErrors.senderName = 'Isi nama pengirim, keluarga, atau nama instansi.';
    }
    if (!form.deliverySchedule.trim()) {
      nextErrors.deliverySchedule = 'Tentukan perkiraan tanggal dan jam pengiriman.';
    }
    if (!form.locationAddress.trim()) {
      nextErrors.locationAddress = 'Isi nama gedung, jalan, atau lokasi acara di Pekanbaru.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      showToast({
        title: 'Lengkapi data pesanan terlebih dahulu',
        description: 'Periksa kolom yang ditandai sebelum membuka WhatsApp.',
        variant: 'error',
      });

      if (nextErrors.greetingText) {
        greetingRef.current?.focus();
      } else if (nextErrors.senderName) {
        senderRef.current?.focus();
      } else if (nextErrors.deliverySchedule) {
        scheduleRef.current?.focus();
      } else if (nextErrors.locationAddress) {
        addressRef.current?.focus();
      }
      return;
    }

    const url = buildCustomOrderUrl(form);
    setLastGeneratedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');

    showToast({
      title: 'Format pesanan siap di WhatsApp',
      description:
        'Tab WhatsApp dibuka dengan detail pesanan rapi. Anda dapat langsung melampirkan logo instansi di chat.',
      variant: 'success',
    });
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-md border border-border-control bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/80 transition-colors focus:border-emerald-deep';

  return (
    <section
      id="form-pesan"
      aria-labelledby="form-pesan-heading"
      className="scroll-mt-20 border-y border-border-subtle bg-ivory-surface/75 py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-gold-ink">Format Pesanan Cepat</p>
          <h2
            id="form-pesan-heading"
            className="mt-2 font-serif text-3xl leading-tight font-semibold text-charcoal sm:text-4xl"
          >
            Susun Detail Pesanan, Langsung Terbuka di WhatsApp Admin
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
            Isi rincian acara di samping agar teks ucapan, nama pengirim, dan alamat kirim tersusun
            rapi sebelum dikirim ke WhatsApp {siteConfig.whatsapp.display}. Jika ingin pasang logo
            instansi, file logo dapat dilampirkan langsung di ruang chat.
          </p>

          <ul className="mt-6 space-y-3 border-t border-border-subtle pt-6 text-sm text-charcoal">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden="true" />
              <span>Admin mengecek ulang ejaan nama dan gelar sebelum proses rangkai.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden="true" />
              <span>Konfirmasi estimasi waktu tiba dan ongkos kirim area Pekanbaru.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden="true" />
              <span>Menerima foto bukti hasil jadi di workshop dan terpasang di lokasi.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-lg border border-border-subtle bg-ivory p-6 shadow-sm sm:p-8 lg:col-span-7">
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="eventCategory" className="block text-sm font-semibold text-charcoal">
                  Kategori Acara
                </label>
                <select
                  id="eventCategory"
                  value={form.eventCategory}
                  onChange={(e) => updateField('eventCategory', e.target.value)}
                  className={`${inputBaseClass} min-h-[44px]`}
                >
                  {eventOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="boardType" className="block text-sm font-semibold text-charcoal">
                  Jenis Papan
                </label>
                <select
                  id="boardType"
                  value={form.boardType}
                  onChange={(e) => updateField('boardType', e.target.value)}
                  className={`${inputBaseClass} min-h-[44px]`}
                >
                  {boardOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="greetingText" className="block text-sm font-semibold text-charcoal">
                Teks Ucapan di Papan
              </label>
              <textarea
                ref={greetingRef}
                id="greetingText"
                rows={3}
                value={form.greetingText}
                onChange={(e) => updateField('greetingText', e.target.value)}
                aria-invalid={Boolean(errors.greetingText)}
                aria-describedby={errors.greetingText ? 'greetingText-error' : undefined}
                placeholder="Tuliskan ucapan dan nama penerima lengkap beserta gelar jika ada"
                className={inputBaseClass}
              />
              {errors.greetingText && (
                <p
                  id="greetingText-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.greetingText}</span>
                </p>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="senderName" className="block text-sm font-semibold text-charcoal">
                  Nama Pengirim / Instansi
                </label>
                <input
                  ref={senderRef}
                  id="senderName"
                  type="text"
                  value={form.senderName}
                  onChange={(e) => updateField('senderName', e.target.value)}
                  aria-invalid={Boolean(errors.senderName)}
                  aria-describedby={errors.senderName ? 'senderName-error' : undefined}
                  placeholder="Nama pengirim atau instansi"
                  className={`${inputBaseClass} min-h-[44px]`}
                />
                {errors.senderName && (
                  <p
                    id="senderName-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.senderName}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="deliverySchedule"
                  className="block text-sm font-semibold text-charcoal"
                >
                  Tanggal & Jam Kirim
                </label>
                <input
                  ref={scheduleRef}
                  id="deliverySchedule"
                  type="text"
                  value={form.deliverySchedule}
                  onChange={(e) => updateField('deliverySchedule', e.target.value)}
                  aria-invalid={Boolean(errors.deliverySchedule)}
                  aria-describedby={errors.deliverySchedule ? 'deliverySchedule-error' : undefined}
                  placeholder="Contoh: Hari ini pukul 19.00 WIB"
                  className={`${inputBaseClass} min-h-[44px]`}
                />
                {errors.deliverySchedule && (
                  <p
                    id="deliverySchedule-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.deliverySchedule}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="locationAddress"
                className="block text-sm font-semibold text-charcoal"
              >
                Alamat / Lokasi Acara
              </label>
              <textarea
                ref={addressRef}
                id="locationAddress"
                rows={2}
                value={form.locationAddress}
                onChange={(e) => updateField('locationAddress', e.target.value)}
                aria-invalid={Boolean(errors.locationAddress)}
                aria-describedby={errors.locationAddress ? 'locationAddress-error' : undefined}
                placeholder="Nama gedung, jalan, atau patokan lokasi acara di Pekanbaru"
                className={inputBaseClass}
              />
              {errors.locationAddress && (
                <p
                  id="locationAddress-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.locationAddress}</span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                <Send className="h-4 w-4" aria-hidden="true" />
                Kirim Format Pesanan ke WhatsApp
              </MagneticButton>

              {lastGeneratedUrl && (
                <a
                  href={lastGeneratedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-emerald-deep underline underline-offset-4 hover:text-emerald-hover"
                >
                  <span>Buka ulang tautan WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
