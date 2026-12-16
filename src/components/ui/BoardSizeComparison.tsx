import type { BoardType } from '../../data/catalog';

interface BoardSizeComparisonProps {
  activeBoardType: 'Semua Ukuran' | BoardType;
  onSelectBoardType: (board: BoardType) => void;
}

interface SizeGuideItem {
  boardType: BoardType;
  widthMeters: number;
  dimensions: string;
  panels: number;
  recommendation: string;
  capacityHint: string;
}

const sizeGuideItems: SizeGuideItem[] = [
  {
    boardType: 'Papan Single',
    widthMeters: 2,
    dimensions: '2 x 1,25 m',
    panels: 1,
    recommendation: 'Ucapan personal, sahabat, atau keluarga inti',
    capacityHint: 'Pas untuk ucapan ringkas dan 1-2 nama pengirim.',
  },
  {
    boardType: 'Papan Gandeng 2',
    widthMeters: 4,
    dimensions: '4 x 1,25 m',
    panels: 2,
    recommendation: 'Keluarga besar, rekan bisnis, atau kantor cabang',
    capacityHint: 'Lega untuk gelar lengkap, daftar pengirim, dan logo.',
  },
  {
    boardType: 'Papan Gandeng 3',
    widthMeters: 6,
    dimensions: '6 x 1,25 m',
    panels: 3,
    recommendation: 'Tamu VIP, pejabat, dan ucapan resmi korporasi',
    capacityHint: 'Bentangan maksimal 6 meter, paling mencolok dari jalan.',
  },
];

export function BoardSizeComparison({
  activeBoardType,
  onSelectBoardType,
}: BoardSizeComparisonProps) {
  return (
    <div className="glass-surface mt-8 rounded-xl p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-gold-ink">
            Panduan Proporsi Ukuran Papan
          </p>
          <h3 className="mt-1 font-serif text-lg font-semibold text-charcoal sm:text-xl">
            Bandingkan Lebar Papan Single vs Gandeng 2 vs Gandeng 3
          </h3>
        </div>
        <p className="text-xs text-charcoal-muted">
          Klik salah satu ukuran untuk langsung memfilter katalog.
        </p>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {sizeGuideItems.map((item) => {
          const isSelected = activeBoardType === item.boardType;
          const boardWidthPct = (item.widthMeters / 6) * 76;

          return (
            <button
              key={item.boardType}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectBoardType(item.boardType)}
              className={`flex min-h-[44px] flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? 'border-emerald-deep bg-emerald-deep text-ivory shadow-sm'
                  : 'border-border-subtle bg-ivory/75 text-charcoal hover:border-emerald-deep/60 hover:bg-ivory'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-base font-semibold">
                    {item.boardType}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-semibold ${
                      isSelected
                        ? 'bg-gold text-charcoal'
                        : 'bg-ivory-surface text-emerald-deep'
                    }`}
                  >
                    {item.dimensions}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className={`mt-3 flex h-16 items-end gap-2 rounded-md border px-3 py-2 ${
                    isSelected
                      ? 'border-white/20 bg-black/20'
                      : 'border-border-subtle bg-ivory-surface/70'
                  }`}
                >
                  <svg
                    viewBox="0 0 18 36"
                    className={`h-10 w-4 shrink-0 ${
                      isSelected ? 'text-gold' : 'text-charcoal-muted'
                    }`}
                    fill="currentColor"
                  >
                    <circle cx="9" cy="5" r="3.5" />
                    <path d="M4 13c0-2 2-3 5-3s5 1 5 3v9h-2.2v12h-2.2V23H8.4v11H6.2V22H4v-9z" />
                  </svg>

                  <div
                    className="flex h-8 items-stretch gap-0.5"
                    style={{ width: `${boardWidthPct}%` }}
                  >
                    {Array.from({ length: item.panels }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`flex-1 rounded-[3px] border ${
                          isSelected
                            ? 'border-gold/80 bg-white/15'
                            : 'border-emerald-deep/50 bg-emerald-deep/15'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p
                  className={`mt-2.5 text-xs font-semibold ${
                    isSelected ? 'text-gold' : 'text-emerald-deep'
                  }`}
                >
                  {item.recommendation}
                </p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isSelected ? 'text-ivory/85' : 'text-charcoal-muted'
                  }`}
                >
                  {item.capacityHint}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
