import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  analyzeGreetingLength,
  greetingTemplatesByCategory,
} from '../../data/greetingTemplates';
import { siteConfig } from '../../data/siteConfig';
import {
  useOrderDraft,
  type DestinationScope,
  type OrderDraftState,
} from '../../providers/OrderDraftProvider';
import { useToast } from '../../providers/ToastProvider';
import {
  buildCustomOrderMessage,
  buildCustomOrderUrl,
  type CustomOrderPayload,
} from '../../utils/whatsapp';
import { BoardPreviewCard } from '../ui/BoardPreviewCard';
import { LiveEstimateBadge } from '../ui/LiveEstimateBadge';
import { MagneticButton } from '../ui/MagneticButton';

type FormField = keyof OrderDraftState;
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

const schedulePresets = [
  'Secepatnya (Darurat)',
  'Hari Ini',
  'Besok Pagi',
  'Besok Siang',
] as const;

const pekanbaruAreas = [
  'Marpoyan Damai',
  'Panam',
  'Sudirman',
  'Gobah',
  'Sukajadi',
  'Rumbai',
  'Harapan Raya',
  'Tampan',
] as const;

export function WhatsAppOrderFormSection() {
  const { showToast } = useToast();
  const { draft, updateDraft, resetDraft, clearSelectedProduct } = useOrderDraft();
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastGeneratedUrl, setLastGeneratedUrl] = useState<string | null>(null);
  const [wasPopupBlocked, setWasPopupBlocked] = useState(false);
  const [isMessagePreviewOpen, setIsMessagePreviewOpen] = useState(false);

  const greetingRef = useRef<HTMLTextAreaElement>(null);
  const senderRef = useRef<HTMLInputElement>(null);
  const scheduleRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLTextAreaElement>(null);

  const templates = useMemo(
    () => greetingTemplatesByCategory[draft.eventCategory] ?? greetingTemplatesByCategory.Lainnya,
    [draft.eventCategory],
  );

  const lengthAnalysis = useMemo(
    () => analyzeGreetingLength(draft.greetingText, draft.senderName, draft.boardType),
    [draft.boardType, draft.greetingText, draft.senderName],
  );

  const orderPayload = useMemo<CustomOrderPayload>(
    () => ({
      eventCategory: draft.eventCategory,
      boardType: draft.boardType,
      greetingText: draft.greetingText,
      senderName: draft.senderName,
      deliverySchedule: draft.deliverySchedule,
      locationAddress: draft.locationAddress,
      productCode: draft.selectedProductCode || undefined,
      productName: draft.selectedProductName || undefined,
      destinationScope: draft.destinationScope,
      pekanbaruArea: draft.pekanbaruArea || undefined,
      includeLogo: draft.includeLogo,
      needInvoice: draft.needInvoice,
    }),
    [draft],
  );

  const previewMessage = useMemo(
    () => buildCustomOrderMessage(orderPayload),
    [orderPayload],
  );

  const updateField = <K extends FormField>(field: K, value: OrderDraftState[K]) => {
    updateDraft({ [field]: value } as Partial<OrderDraftState>);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleApplyTemplate = (text: string) => {
    updateField('greetingText', text);
    greetingRef.current?.focus();
    showToast({
      title: 'Template ucapan dimasukkan',
      description: 'Silakan sesuaikan nama penerima atau gelar di dalam tanda kurung siku.',
      variant: 'info',
    });
  };

  const handleSchedulePreset = (preset: string) => {
    const presetTextMap: Record<string, string> = {
      'Secepatnya (Darurat)': 'Secepatnya (Prioritas Darurat)',
      'Hari Ini': 'Hari ini pukul ',
      'Besok Pagi': 'Besok pagi pukul 08.00 WIB',
      'Besok Siang': 'Besok siang pukul 13.00 WIB',
    };

    updateDraft({
      deliveryPreset: preset,
      deliverySchedule: presetTextMap[preset] ?? preset,
    });

    if (errors.deliverySchedule) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.deliverySchedule;
        return next;
      });
    }

    if (preset === 'Hari Ini') {
      scheduleRef.current?.focus();
    }
  };

  const handleDestinationScope = (scope: DestinationScope) => {
    updateDraft({
      destinationScope: scope,
      ...(scope === 'luar-kota' ? { pekanbaruArea: '' } : {}),
    });
  };

  const handlePekanbaruArea = (area: string) => {
    const isSame = draft.pekanbaruArea === area;
    updateDraft({ pekanbaruArea: isSame ? '' : area });
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      showToast({
        title: 'Format pesanan berhasil disalin',
        description: 'Anda dapat meneruskannya ke grup kantor atau keluarga untuk konfirmasi ejaan.',
        variant: 'success',
      });
    } catch {
      setIsMessagePreviewOpen(true);
      showToast({
        title: 'Salin otomatis tidak tersedia',
        description: 'Pratinjau pesan dibuka agar Anda bisa menyalin teks secara manual.',
        variant: 'info',
      });
    }
  };

  const handleResetForm = () => {
    resetDraft();
    setErrors({});
    setLastGeneratedUrl(null);
    setWasPopupBlocked(false);
    showToast({
      title: 'Form pesanan direset',
      description: 'Draft isian sebelumnya sudah dibersihkan.',
      variant: 'info',
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};

    if (!draft.greetingText.trim()) {
      nextErrors.greetingText = 'Isi teks ucapan yang akan dipasang pada papan bunga.';
    }
    if (!draft.senderName.trim()) {
      nextErrors.senderName = 'Isi nama pengirim, keluarga, atau nama instansi.';
    }
    if (!draft.deliverySchedule.trim()) {
      nextErrors.deliverySchedule = 'Tentukan perkiraan tanggal dan jam pengiriman.';
    }
    if (!draft.locationAddress.trim()) {
      nextErrors.locationAddress = 'Isi nama gedung, alamat, dan kota tujuan acara.';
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

    const url = buildCustomOrderUrl(orderPayload);

    setLastGeneratedUrl(url);
    const popup = window.open(url, '_blank', 'noopener,noreferrer');

    if (!popup) {
      setWasPopupBlocked(true);
      showToast({
        title: 'Popup tab baru diblokir browser',
        description: 'Klik tombol "Lanjut ke WhatsApp Sekarang" di bawah form untuk membuka chat.',
        variant: 'info',
      });
      return;
    }

    setWasPopupBlocked(false);
    showToast({
      title: 'Format pesanan siap di WhatsApp',
      description:
        'Tab WhatsApp dibuka dengan detail pesanan rapi. Anda dapat langsung melampirkan logo instansi di chat.',
      variant: 'success',
    });
  };

  const inputBaseClass =
    'glass-input mt-1.5 block w-full rounded-md px-3.5 py-2.5 text-base sm:text-sm text-charcoal placeholder:text-charcoal-muted/85 transition-colors focus:border-emerald-deep focus:bg-white/95';

  return (
    <section
      id="form-pesan"
      aria-labelledby="form-pesan-heading"
      className="scroll-mt-20 border-y border-border-subtle/70 py-16 md:py-24"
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
            rapi sebelum dikirim ke WhatsApp {siteConfig.whatsapp.display}. Data yang Anda ketik
            tersimpan otomatis di browser agar tidak hilang saat mengecek ejaan.
          </p>

          <LiveEstimateBadge
            variant="detailed"
            boardType={draft.boardType}
            includeLogo={draft.includeLogo}
            destinationScope={draft.destinationScope}
          />

          <BoardPreviewCard
            eventCategory={draft.eventCategory}
            boardType={draft.boardType}
            greetingText={draft.greetingText}
            senderName={draft.senderName}
            includeLogo={draft.includeLogo}
          />

          <ul className="mt-6 space-y-3 border-t border-border-subtle pt-6 text-sm text-charcoal">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden="true" />
              <span>Admin mengecek ulang ejaan nama dan gelar sebelum proses rangkai.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden="true" />
              <span>
                Konfirmasi estimasi waktu tiba dan biaya kirim untuk Pekanbaru maupun kota tujuan
                lain di Indonesia.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden="true" />
              <span>Menerima foto bukti hasil jadi di workshop dan terpasang di lokasi.</span>
            </li>
          </ul>
        </div>

        <div className="glass-surface rounded-xl p-5 sm:p-8 lg:col-span-7">
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            {draft.selectedProductCode && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-deep/25 bg-emerald-deep/8 px-3.5 py-2.5 text-xs">
                <div>
                  <span className="font-semibold text-emerald-deep">
                    Model dipilih: {draft.selectedProductCode}
                  </span>
                  {draft.selectedProductName && (
                    <span className="ml-1.5 text-charcoal-muted">
                      ({draft.selectedProductName})
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={clearSelectedProduct}
                  aria-label="Hapus pilihan model katalog"
                  className="inline-flex min-h-[36px] items-center gap-1 rounded px-2 font-semibold text-charcoal-muted transition-colors hover:bg-ivory hover:text-charcoal"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hapus</span>
                </button>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="eventCategory" className="block text-sm font-semibold text-charcoal">
                  Kategori Acara
                </label>
                <select
                  id="eventCategory"
                  value={draft.eventCategory}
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
                  value={draft.boardType}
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="greetingText" className="block text-sm font-semibold text-charcoal">
                  Teks Ucapan di Papan
                </label>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-ink">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Template 1-Klik ({draft.eventCategory})</span>
                </span>
              </div>

              <div
                role="group"
                aria-label="Pilih contoh teks ucapan"
                className="mt-1.5 flex flex-wrap gap-1.5"
              >
                {templates.map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() => handleApplyTemplate(tpl.text)}
                    className="inline-flex min-h-[36px] items-center rounded border border-border-control bg-ivory/80 px-2.5 py-1 text-xs font-medium text-charcoal transition-colors hover:border-emerald-deep hover:bg-ivory hover:text-emerald-deep"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              <textarea
                ref={greetingRef}
                id="greetingText"
                rows={3}
                value={draft.greetingText}
                onChange={(e) => updateField('greetingText', e.target.value)}
                aria-invalid={Boolean(errors.greetingText)}
                aria-describedby={
                  errors.greetingText ? 'greetingText-error greetingText-advisor' : 'greetingText-advisor'
                }
                placeholder="Tuliskan ucapan dan nama penerima lengkap beserta gelar jika ada"
                className={inputBaseClass}
              />

              <div
                id="greetingText-advisor"
                className={`mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs ${
                  lengthAnalysis.suggestedBoard
                    ? 'border-gold-ink/40 bg-gold/12 text-charcoal'
                    : 'border-border-subtle bg-ivory/60 text-charcoal-muted'
                }`}
              >
                <span className="leading-snug">{lengthAnalysis.message}</span>
                {lengthAnalysis.suggestedBoard && (
                  <button
                    type="button"
                    onClick={() => {
                      if (lengthAnalysis.suggestedBoard) {
                        updateField('boardType', lengthAnalysis.suggestedBoard);
                        showToast({
                          title: `Diubah ke ${lengthAnalysis.suggestedBoard}`,
                          description: 'Tata letak papan lebih lega untuk teks ucapan Anda.',
                          variant: 'success',
                        });
                      }
                    }}
                    className="inline-flex min-h-[36px] shrink-0 items-center rounded bg-emerald-deep px-2.5 py-1 text-xs font-semibold text-ivory transition-colors hover:bg-emerald-hover"
                  >
                    Pakai {lengthAnalysis.suggestedBoard}
                  </button>
                )}
              </div>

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
                  value={draft.senderName}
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
                <div
                  className="mt-1.5 flex flex-wrap gap-1.5"
                  role="group"
                  aria-label="Pilih jadwal cepat"
                >
                  {schedulePresets.map((preset) => {
                    const isSelected = draft.deliveryPreset === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSchedulePreset(preset)}
                        className={`inline-flex min-h-[36px] items-center rounded border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-emerald-deep bg-emerald-deep text-ivory'
                            : 'border-border-control bg-ivory/75 text-charcoal hover:bg-ivory'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
                <input
                  ref={scheduleRef}
                  id="deliverySchedule"
                  type="text"
                  value={draft.deliverySchedule}
                  onChange={(e) => {
                    updateField('deliverySchedule', e.target.value);
                    if (draft.deliveryPreset) {
                      updateDraft({ deliveryPreset: '' });
                    }
                  }}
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
              <span className="block text-sm font-semibold text-charcoal">
                Wilayah Tujuan Pengiriman
              </span>
              <div
                role="group"
                aria-label="Pilih wilayah pengiriman"
                className="mt-1.5 grid grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  aria-pressed={draft.destinationScope === 'pekanbaru'}
                  onClick={() => handleDestinationScope('pekanbaru')}
                  className={`inline-flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    draft.destinationScope === 'pekanbaru'
                      ? 'border-emerald-deep bg-emerald-deep text-ivory'
                      : 'border-border-control bg-ivory/75 text-charcoal hover:bg-ivory'
                  }`}
                >
                  Dalam Kota Pekanbaru
                </button>
                <button
                  type="button"
                  aria-pressed={draft.destinationScope === 'luar-kota'}
                  onClick={() => handleDestinationScope('luar-kota')}
                  className={`inline-flex min-h-[44px] items-center justify-center rounded-md border px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    draft.destinationScope === 'luar-kota'
                      ? 'border-emerald-deep bg-emerald-deep text-ivory'
                      : 'border-border-control bg-ivory/75 text-charcoal hover:bg-ivory'
                  }`}
                >
                  Luar Kota (Indonesia)
                </button>
              </div>

              {draft.destinationScope === 'pekanbaru' && (
                <div className="mt-2.5">
                  <p className="text-xs text-charcoal-muted">
                    Pilih area Pekanbaru (opsional, untuk estimasi rute):
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {pekanbaruAreas.map((area) => {
                      const isSelected = draft.pekanbaruArea === area;
                      return (
                        <button
                          key={area}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handlePekanbaruArea(area)}
                          className={`inline-flex min-h-[36px] items-center rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                            isSelected
                              ? 'border-emerald-deep bg-emerald-deep text-ivory'
                              : 'border-border-control bg-ivory/70 text-charcoal hover:bg-ivory'
                          }`}
                        >
                          {area}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="locationAddress"
                className="block text-sm font-semibold text-charcoal"
              >
                Alamat / Kota & Lokasi Acara
              </label>
              <textarea
                ref={addressRef}
                id="locationAddress"
                rows={2}
                value={draft.locationAddress}
                onChange={(e) => updateField('locationAddress', e.target.value)}
                aria-invalid={Boolean(errors.locationAddress)}
                aria-describedby={errors.locationAddress ? 'locationAddress-error' : undefined}
                placeholder={
                  draft.destinationScope === 'luar-kota'
                    ? 'Tuliskan nama gedung, alamat lengkap, dan kota/kabupaten tujuan'
                    : 'Tuliskan nama gedung, rumah duka, kafe, atau jalan lokasi acara di Pekanbaru'
                }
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

            <div className="grid gap-2 sm:grid-cols-2">
              <label className="flex min-h-[44px] items-center gap-2.5 rounded-md border border-border-subtle bg-ivory/65 px-3 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-ivory">
                <input
                  type="checkbox"
                  checked={draft.includeLogo}
                  onChange={(e) => updateField('includeLogo', e.target.checked)}
                  className="h-4 w-4 rounded border-border-control accent-emerald-deep"
                />
                <span>Pasang Logo Instansi (kirim di chat WA)</span>
              </label>

              <label className="flex min-h-[44px] items-center gap-2.5 rounded-md border border-border-subtle bg-ivory/65 px-3 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-ivory">
                <input
                  type="checkbox"
                  checked={draft.needInvoice}
                  onChange={(e) => updateField('needInvoice', e.target.checked)}
                  className="h-4 w-4 rounded border-border-control accent-emerald-deep"
                />
                <span>Butuh Kwitansi / Invoice Kantor</span>
              </label>
            </div>

            <div className="rounded-lg border border-border-subtle bg-ivory/60">
              <button
                type="button"
                aria-expanded={isMessagePreviewOpen}
                aria-controls="wa-message-preview"
                onClick={() => setIsMessagePreviewOpen((prev) => !prev)}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-xs font-semibold text-charcoal transition-colors hover:text-emerald-deep"
              >
                <span>Lihat Pratinjau Pesan WhatsApp (untuk persetujuan keluarga / kantor)</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isMessagePreviewOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isMessagePreviewOpen && (
                <div
                  id="wa-message-preview"
                  className="border-t border-border-subtle px-3.5 py-3"
                >
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-charcoal">
                    {previewMessage}
                  </pre>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
              <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                <Send className="h-4 w-4" aria-hidden="true" />
                Kirim Format Pesanan ke WhatsApp
              </MagneticButton>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-control bg-ivory/80 px-3.5 py-2 text-xs font-semibold text-emerald-deep transition-colors hover:bg-ivory"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Salin Format</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-control bg-ivory/75 px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-ivory"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {lastGeneratedUrl && (
              <div
                className={`rounded-lg border px-4 py-3 text-xs ${
                  wasPopupBlocked
                    ? 'border-gold-ink/50 bg-gold/15 text-charcoal'
                    : 'border-emerald-deep/25 bg-emerald-deep/8 text-charcoal'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">
                    {wasPopupBlocked
                      ? 'Browser menahan pembukaan tab otomatis. Ketuk tombol di samping untuk langsung masuk ke WhatsApp:'
                      : 'Tautan pesanan siap. Jika WhatsApp belum terbuka, ketuk tautan berikut:'}
                  </span>
                  <a
                    href={lastGeneratedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-emerald-deep px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-emerald-hover"
                  >
                    <span>
                      {wasPopupBlocked ? 'Lanjut ke WhatsApp Sekarang' : 'Buka ulang tautan WhatsApp'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            <p className="border-t border-border-subtle pt-3 text-xs leading-relaxed text-charcoal-muted">
              Gratis cek ejaan sebelum rangkai • Bukti foto jadi & terpasang • Buka 24 jam •
              Rating {siteConfig.reputation.score} Google Maps ({siteConfig.reputation.reviewCount}{' '}
              ulasan)
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
