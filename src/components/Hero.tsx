import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { site } from '../data/site';
import { HeroBackground } from './hero/HeroBackground';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const tiltSpring = { stiffness: 110, damping: 22, mass: 0.7 };

/**
 * The hero is intentionally built as a layered stage:
 * a media layer (`HeroBackground` — photograph today, WebGL scene later) sits
 * behind a copy layer and a scroll indicator. The copy leans in 3D towards the
 * pointer and drifts on scroll, so the stage reads as depth rather than a flat
 * banner. Swapping the media layer for Three.js will not touch this layout.
 */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-4, 4]), tiltSpring);
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [3.5, -3.5]), tiltSpring);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink-deep"
    >
      <HeroBackground
        y={reduceMotion ? undefined : mediaY}
        scale={reduceMotion ? undefined : mediaScale}
      />

      <div className="container-stone relative z-10 pb-36 pt-32 md:pb-44 md:pt-36">
        <motion.div
          className="mx-auto max-w-4xl text-center [will-change:transform]"
          style={
            reduceMotion
              ? undefined
              : {
                  y: copyY,
                  rotateX,
                  rotateY,
                  transformPerspective: 1200,
                  transformStyle: 'preserve-3d',
                }
          }
        >
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p
              variants={item}
              dir="ltr"
              className="text-[0.66rem] font-semibold tracking-[0.45em] text-gold-soft sm:text-[0.72rem]"
            >
              FARVARDIN STONE · ISFAHAN
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-5 text-[clamp(2.6rem,8.5vw,6.8rem)] leading-[1.08] text-bone [text-shadow:0_6px_44px_rgba(18,20,22,0.55)]"
            >
              <span className="font-light">سنگبری</span>{' '}
              <span className="font-black">فروردین</span>
            </motion.h1>

            <motion.div
              variants={item}
              className="mt-7 flex items-center justify-center gap-4"
            >
              <span aria-hidden="true" className="h-px w-10 bg-gold/70 sm:w-16" />
              <p className="text-sm font-light tracking-[0.06em] text-bone/90 sm:text-lg">
                {site.role}
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-gold/70 sm:w-16" />
            </motion.div>

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-xl text-[0.9rem] leading-relaxed text-bone/75 sm:text-base"
            >
              {site.heroDescription}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link to="/#products" className="btn btn-brand w-full sm:w-auto">
                مشاهده محصولات
                <ArrowLeft className="size-4" strokeWidth={2} />
              </Link>
              <Link to="/#quote" className="btn btn-outline-light w-full sm:w-auto">
                استعلام قیمت
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#features"
        className="group absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-bone/70 transition-colors hover:text-bone"
        aria-label="اسکرول به پایین"
      >
        <span className="text-[0.6rem] font-medium tracking-[0.35em]">اسکرول</span>
        <span className="relative h-14 w-px overflow-hidden bg-bone/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-6 bg-brand"
            animate={reduceMotion ? undefined : { y: [-24, 60] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  );
}
