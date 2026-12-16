import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export function MarqueeTicker() {
  const [isPaused, setIsPaused] = useState(false);

  const renderSequence = (hidden: boolean) => (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {siteConfig.marqueeItems.map((item) => (
        <span
          key={`${hidden ? 'dup' : 'main'}-${item}`}
          className="inline-flex items-center py-3.5 text-xs font-semibold tracking-[0.14em] text-ivory"
        >
          <span className="px-4">{item}</span>
          <span aria-hidden="true" className="text-gold">
            •
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Sorotan layanan Kaciow Florist"
      className="marquee-container relative overflow-hidden border-y border-gold/25 bg-emerald-deep text-ivory"
    >
      <div className="flex items-center">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="marquee-track" data-paused={isPaused ? 'true' : 'false'}>
            {renderSequence(false)}
            {renderSequence(true)}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Jalankan pita layanan' : 'Jeda pita layanan'}
          className="focus-on-dark relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center border-l border-gold/25 bg-emerald-deep text-gold transition-colors hover:bg-emerald-hover"
        >
          {isPaused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
