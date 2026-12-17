import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastVariant = 'success' | 'info' | 'error';

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastItem extends ToastInput {
  id: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (toast: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

const variantStyles: Record<
  ToastVariant,
  { container: string; iconColor: string; label: string }
> = {
  success: {
    container: 'bg-white border-emerald-deep/30 text-charcoal shadow-lg',
    iconColor: 'text-emerald-deep',
    label: 'Berhasil',
  },
  info: {
    container: 'bg-white border-gold-ink/35 text-charcoal shadow-lg',
    iconColor: 'text-gold-ink',
    label: 'Informasi',
  },
  error: {
    container: 'bg-white border-red-700/40 text-charcoal shadow-lg',
    iconColor: 'text-red-700',
    label: 'Perhatian',
  },
};

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === 'success') {
    return <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />;
  }
  if (variant === 'error') {
    return <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />;
  }
  return <Info className="h-5 w-5 shrink-0" aria-hidden="true" />;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const shouldReduceMotion = useReducedMotion();

  const dismissToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, description, variant = 'success' }: ToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, variant }]);

      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
      timersRef.current.set(id, timer);
    },
    [dismissToast],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 md:right-6 md:bottom-24"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const style = variantStyles[toast.variant];
            return (
              <motion.div
                key={toast.id}
                role="status"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className={`pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg ${style.container}`}
              >
                <span className={`mt-0.5 ${style.iconColor}`}>
                  <ToastIcon variant={toast.variant} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wide text-charcoal-muted">
                    {style.label}
                  </p>
                  <p className="text-sm font-semibold text-charcoal">{toast.title}</p>
                  {toast.description && (
                    <p className="mt-0.5 text-xs leading-relaxed text-charcoal-muted">
                      {toast.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Tutup notifikasi"
                  className="-mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-charcoal-muted transition-colors hover:bg-ivory-surface hover:text-charcoal"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
