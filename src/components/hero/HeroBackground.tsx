import type { ReactNode } from 'react';
import { motion, type MotionValue } from 'framer-motion';

type HeroBackgroundProps = {
  /** Parallax offset from the hero's scroll progress. */
  y?: MotionValue<string>;
  /** Slow zoom from the hero's scroll progress. */
  scale?: MotionValue<number>;
  /** Optional media layer — a future WebGL scene replaces the photograph. */
  children?: ReactNode;
};

/**
 * Media layer of the hero.
 *
 * The photograph is the fallback and stays in place: when the cinematic 3D
 * scene lands, it renders inside this layer (e.g. a `<HeroScene />` canvas
 * from React Three Fiber) and the image below becomes its loading/poster
 * fallback. Copy, layout and scroll behaviour live in `Hero.tsx`, so the swap
 * never touches the page structure.
 */
export function HeroBackground({ y, scale, children }: HeroBackgroundProps) {
  return (
    <motion.div
      className="absolute inset-0 -z-10"
      style={y && scale ? { y, scale } : undefined}
    >
      {children ?? (
        <img
          src="/images/real/quarry.webp"
          srcSet="/images/real/quarry-sm.webp 1100w, /images/real/quarry.webp 2200w"
          sizes="100vw"
          alt="بلوک‌های سنگ مرمریت در محوطه معدن با کوهستان در پس‌زمینه"
          width={2200}
          height={1238}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/72 via-ink-deep/28 to-ink-deep/62" />
      <div className="absolute inset-0 bg-gradient-to-l from-ink-deep/55 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-bone via-bone/40 to-transparent" />
    </motion.div>
  );
}
