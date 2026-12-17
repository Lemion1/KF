import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | HTMLElement, options?: { offset?: number }) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  lockScroll: () => {},
  unlockScroll: () => {},
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);
  const previousOverflowRef = useRef('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion || !isFinePointer) {
      return () => {
        if (lockCountRef.current > 0) {
          document.body.style.overflow = previousOverflowRef.current;
          lockCountRef.current = 0;
        }
      };
    }

    let isMounted = true;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    if (lockCountRef.current > 0) {
      lenis.stop();
    }

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => {
      if (isMounted) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      isMounted = false;
      lenis.off('scroll', ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      if (lockCountRef.current > 0) {
        document.body.style.overflow = previousOverflowRef.current;
        lockCountRef.current = 0;
      }
    };
  }, []);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    if (lockCountRef.current === 1) {
      previousOverflowRef.current = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (lockCountRef.current === 0) return;
    lockCountRef.current -= 1;
    if (lockCountRef.current === 0) {
      document.body.style.overflow = previousOverflowRef.current;
      lenisRef.current?.start();
    }
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement, options?: { offset?: number }) => {
      const offset = options?.offset ?? -80;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset });
        return;
      }

      const element =
        typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;

      if (element) {
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        const top = element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [],
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, lockScroll, unlockScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
