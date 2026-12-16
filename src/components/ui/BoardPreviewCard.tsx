interface BoardPreviewCardProps {
  eventCategory: string;
  boardType: string;
  greetingText: string;
  senderName: string;
  includeLogo: boolean;
}

interface PaletteStyle {
  bg: string;
  accent: string;
  badgeText: string;
  label: string;
}

const categoryPaletteMap: Record<string, PaletteStyle> = {
  Wedding: {
    bg: 'bg-[#4A1824]',
    accent: 'border-[#C8A252]/70',
    badgeText: 'text-[#F3DFB1]',
    label: 'Nuansa Wedding',
  },
  'Grand Opening': {
    bg: 'bg-[#14362B]',
    accent: 'border-[#C8A252]/75',
    badgeText: 'text-[#F3DFB1]',
    label: 'Nuansa Grand Opening',
  },
  'Duka Cita': {
    bg: 'bg-[#1E293B]',
    accent: 'border-[#E2E8F0]/55',
    badgeText: 'text-[#E2E8F0]',
    label: 'Nuansa Duka Cita Khidmat',
  },
  Wisuda: {
    bg: 'bg-[#14362B]',
    accent: 'border-[#C8A252]/75',
    badgeText: 'text-[#F3DFB1]',
    label: 'Nuansa Wisuda & Pelantikan',
  },
  Lainnya: {
    bg: 'bg-[#1A332B]',
    accent: 'border-[#C8A252]/70',
    badgeText: 'text-[#F3DFB1]',
    label: 'Nuansa Custom Acara',
  },
};

const boardMetaMap: Record<string, { panels: number; dimension: string }> = {
  'Papan Single': { panels: 1, dimension: '2 x 1,25 m' },
  'Papan Gandeng 2': { panels: 2, dimension: '4 x 1,25 m' },
  'Papan Gandeng 3': { panels: 3, dimension: '6 x 1,25 m' },
  'Custom Desain / Logo': { panels: 2, dimension: 'Custom Ukuran' },
};

export function BoardPreviewCard({
  eventCategory,
  boardType,
  greetingText,
  senderName,
  includeLogo,
}: BoardPreviewCardProps) {
  const palette = categoryPaletteMap[eventCategory] ?? categoryPaletteMap.Lainnya;
  const meta = boardMetaMap[boardType] ?? boardMetaMap['Papan Single'];
  const displayGreeting =
    greetingText.trim() || 'Ucapan Anda akan tampil rapi di area tengah papan bunga...';
  const displaySender = senderName.trim() || 'Nama Pengirim / Instansi Anda';

  return (
    <div className="glass-surface mt-6 rounded-xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-gold-ink">Simulasi Tampilan Papan</span>
        <span className="font-medium text-charcoal-muted">
          {boardType} ({meta.dimension})
        </span>
      </div>

      <div
        className={`relative mt-3 overflow-hidden rounded-lg border-2 ${palette.accent} ${palette.bg} p-4 text-ivory shadow-sm`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid opacity-20"
          style={{ gridTemplateColumns: `repeat(${meta.panels}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: meta.panels }).map((_, index) => (
            <div
              key={index}
              className={index > 0 ? 'border-l border-dashed border-ivory/60' : ''}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              className={`rounded border border-white/25 bg-black/25 px-2 py-0.5 text-xs font-semibold ${palette.badgeText}`}
            >
              {palette.label}
            </span>
            {includeLogo && (
              <span className="rounded border border-gold/60 bg-gold/20 px-2 py-0.5 text-xs font-semibold text-ivory">
                [SLOT LOGO INSTANSI]
              </span>
            )}
          </div>

          <p
            className={`mt-3 max-w-[34ch] font-serif text-base leading-snug font-semibold sm:text-lg ${
              greetingText.trim() ? 'text-ivory' : 'text-ivory/65 italic'
            }`}
          >
            {displayGreeting}
          </p>

          <div className="mt-3 w-full border-t border-white/20 pt-2.5">
            <p className="text-xs text-ivory/75">Dari:</p>
            <p
              className={`text-sm font-semibold ${
                senderName.trim() ? 'text-gold' : 'text-ivory/65 italic'
              }`}
            >
              {displaySender}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-charcoal-muted">
        Simulasi tata letak sementara. Desain warna, rangkaian bunga, dan huruf akhir disesuaikan
        tim workshop sebelum kirim.
      </p>
    </div>
  );
}
