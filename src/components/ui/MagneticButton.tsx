import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

type Variant = 'primary' | 'gold' | 'outline';

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  strength?: number;
}

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    as?: 'button';
  };

type AnchorProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    as: 'a';
    href: string;
  };

export type MagneticButtonProps = ButtonProps | AnchorProps;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-emerald-deep text-ivory hover:bg-emerald-hover active:scale-[0.98] border border-emerald-deep shadow-[0_1px_2px_rgba(20,54,43,0.12)]',
  gold:
    'bg-gold text-charcoal hover:bg-[#b89242] active:scale-[0.98] border border-gold font-semibold shadow-[0_1px_2px_rgba(20,54,43,0.12)]',
  outline:
    'bg-transparent text-emerald-deep border border-border-control hover:bg-ivory-surface active:scale-[0.98]',
};

const baseClasses =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold tracking-[0.01em] transition-colors disabled:opacity-50 disabled:pointer-events-none';

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    strength = 0.22,
    as = 'button',
    ...rest
  } = props;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const combinedClass = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x, y }}
      className="inline-flex"
    >
      {as === 'a' ? (
        <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={combinedClass}>
          {children}
        </a>
      ) : (
        <button
          type={(rest as ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
          {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
          className={combinedClass}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
