import { useRef, type PointerEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

type Tilt3DProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation on each axis, in degrees. */
  max?: number;
  /** Depth of the content layer inside the tilt, in pixels. */
  depth?: number;
  /** Soft light sweep that follows the pointer. */
  glare?: boolean;
};

const spring = { stiffness: 170, damping: 20, mass: 0.6 };

/**
 * Pointer-driven 3D tilt: the surface leans towards the cursor, its content
 * floats on a deeper layer and a light sweep follows the pointer. Touch and
 * reduced-motion users get the untouched surface.
 */
export function Tilt3D({
  children,
  className = '',
  max = 8,
  depth = 20,
  glare = true,
}: Tilt3DProps) {
  const frame = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(tiltX, spring);
  const rotateY = useSpring(tiltY, spring);
  const glowX = useSpring(glareX, spring);
  const glowY = useSpring(glareY, spring);
  const glow = useSpring(glareOpacity, { stiffness: 120, damping: 24 });

  const glowXPercent = useTransform(glowX, (value) => `${value}%`);
  const glowYPercent = useTransform(glowY, (value) => `${value}%`);
  const glareGradient = useMotionTemplate`radial-gradient(58% 58% at ${glowXPercent} ${glowYPercent}, rgb(255 255 255 / 0.42), transparent 72%)`;

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = frame.current;
    if (!element || reduceMotion || event.pointerType === 'touch') return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    tiltY.set((x - 0.5) * 2 * max);
    tiltX.set(-(y - 0.5) * 2 * max);
    glareX.set(x * 100);
    glareY.set(y * 100);
    glareOpacity.set(1);
  };

  const handleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div
      ref={frame}
      className={`relative ${className}`}
      style={{ perspective: 1100 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        className="relative h-full w-full rounded-[inherit]"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        <div
          className="h-full w-full"
          style={{ transform: `translateZ(${depth}px)` }}
        >
          {children}
        </div>
        {glare && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ opacity: glow, background: glareGradient }}
          />
        )}
      </motion.div>
    </div>
  );
}
