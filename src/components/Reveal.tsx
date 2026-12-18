import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type RevealVariant = 'rise' | 'tilt' | 'zoom';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** `tilt` swings the block up out of the page, `zoom` scales it in. */
  variant?: RevealVariant;
};

/** Scroll entrance, disabled when the user prefers less motion. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  variant = 'rise',
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const hidden =
    variant === 'zoom'
      ? { opacity: 0, scale: 0.94 }
      : variant === 'tilt'
        ? { opacity: 0, y: y + 18, rotateX: 14, scale: 0.97 }
        : { opacity: 0, y };

  const show =
    variant === 'zoom'
      ? { opacity: 1, scale: 1 }
      : variant === 'tilt'
        ? { opacity: 1, y: 0, rotateX: 0, scale: 1 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      style={
        variant === 'rise'
          ? undefined
          : { transformPerspective: 1000, transformOrigin: 'center bottom' }
      }
      initial={hidden}
      whileInView={show}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
