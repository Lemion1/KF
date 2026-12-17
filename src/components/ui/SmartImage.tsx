import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  hoverScale?: boolean;
  fit?: 'cover' | 'contain';
  className?: string;
  imgClassName?: string;
  sizes?: string;
}

export function SmartImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  width = 900,
  height = 675,
  priority = false,
  hoverScale = false,
  fit = 'cover',
  className = '',
  imgClassName = '',
  sizes,
}: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-ivory-surface ${aspectClass} ${className}`}
    >
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0"
        />
      )}

      {status === 'error' ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 border border-border-subtle bg-ivory-surface px-4 text-center text-charcoal-muted"
        >
          <ImageOff className="h-6 w-6 text-gold-ink" aria-hidden="true" />
          <p className="text-xs font-medium text-charcoal">Foto sedang diperbarui</p>
          <p className="max-w-[24ch] text-xs leading-snug text-charcoal-muted">
            Hubungi admin WhatsApp untuk melihat dokumentasi terbaru.
          </p>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-all duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${hoverScale ? 'group-hover:scale-105' : ''} ${imgClassName}`}
        />
      )}
    </div>
  );
}
