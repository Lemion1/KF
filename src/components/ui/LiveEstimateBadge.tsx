import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import type { DestinationScope } from '../../providers/OrderDraftProvider';

interface LiveEstimateBadgeProps {
  variant?: 'compact' | 'detailed';
  boardType?: string;
  includeLogo?: boolean;
  destinationScope?: DestinationScope;
}

function getWibClock(now: Date): { hour: number; minute: number; formatted: string } {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const formatted = `${String(hour).padStart(2, '0')}.${String(minute).padStart(2, '0')}`;
  return { hour, minute, formatted };
}

function formatWibOffset(now: Date, addHours: number): string {
  const target = new Date(now.getTime() + addHours * 60 * 60 * 1000);
  return getWibClock(target).formatted;
}

function getDurationRange(boardType: string, includeLogo: boolean): [number, number] {
  let minHours = 2;
  let maxHours = 3;

  if (boardType === 'Papan Gandeng 2') {
    minHours = 3;
    maxHours = 4;
  } else if (boardType === 'Papan Gandeng 3' || boardType === 'Custom Desain / Logo') {
    minHours = 4;
    maxHours = 5;
  }

  if (includeLogo && boardType === 'Papan Single') {
    maxHours += 1;
  }

  return [minHours, maxHours];
}

export function LiveEstimateBadge({
  variant = 'compact',
  boardType = 'Papan Single',
  includeLogo = false,
  destinationScope = 'pekanbaru',
}: LiveEstimateBadgeProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 60000);

    return () => window.clearInterval(timer);
  }, []);

  const currentWib = getWibClock(now).formatted;
  const [minHours, maxHours] = getDurationRange(boardType, includeLogo);
  const readyFrom = formatWibOffset(now, minHours);
  const readyTo = formatWibOffset(now, maxHours);

  if (variant === 'compact') {
    return (
      <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-lg border border-emerald-deep/20 bg-ivory-surface/90 px-3 py-2 text-xs text-charcoal">
        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-deep">
          <span className="h-2 w-2 rounded-full bg-emerald-deep" aria-hidden="true" />
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Workshop 24 Jam Aktif</span>
        </span>
        <span aria-hidden="true" className="text-charcoal-muted">
          •
        </span>
        <span>Sekarang {currentWib} WIB</span>
        <span aria-hidden="true" className="text-charcoal-muted">
          •
        </span>
        <span className="font-medium text-gold-ink">Estimasi Single siap 2-3 jam</span>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-emerald-deep/25 bg-emerald-deep/8 p-4 text-xs text-charcoal">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-deep">
          <span className="h-2 w-2 rounded-full bg-emerald-deep" aria-hidden="true" />
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Admin & Workshop Online 24 Jam</span>
        </span>
        <span className="font-semibold text-gold-ink">Waktu WIB: {currentWib} WIB</span>
      </div>

      {destinationScope === 'luar-kota' ? (
        <p className="mt-2 leading-relaxed text-charcoal-muted">
          Untuk kiriman luar kota melalui jaringan partner florist Indonesia, estimasi jadwal tiba
          dikonfirmasi admin dalam hitungan menit sesuai kota tujuan dan antrean setempat.
        </p>
      ) : (
        <p className="mt-2 leading-relaxed text-charcoal-muted">
          Jika konfirmasi & pembayaran masuk sekarang ({currentWib} WIB), estimasi{' '}
          <strong className="font-semibold text-charcoal">{boardType}</strong>
          {includeLogo ? ' dengan logo instansi' : ''} siap berangkat sekitar pukul{' '}
          <strong className="font-semibold text-emerald-deep">
            {readyFrom} - {readyTo} WIB
          </strong>{' '}
          (area Pekanbaru, menyesuaikan antrean hari ini).
        </p>
      )}
    </div>
  );
}
