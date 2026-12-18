import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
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

/**
 * The hero is intentionally built as a layered stage:
 * a media layer (`HeroBackground` — photograph today, WebGL scene later) sits
 * behind a copy layer and a scroll indicator. Swapping the media layer for
 * Three.js will not require touching this layout.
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

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink-deep"
    >
      <HeroBackground
        y={reduceMotion ? undefined : mediaY}
        scale={reduceMotion ? undefined : mediaScale}
      />

      <div className="container-stone relative z-10 pb-36 pt-32 md:pb-44 md:pt-36">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          style={reduceMotion ? undefined : { y: copyY }}
        >
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="flex justify-center">
              <span className="grid size-16 place-items-center rounded-[3px] bg-bone/95 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.75)] ring-1 ring-bone/40 sm:size-[4.5rem]">
                <img
                  src="/brand/logo-mark.png"
                  alt="نشان سنگبری فروردین"
                  width={512}
                  height={512}
                  className="size-11 sm:size-12"
                />
              </span>
            </motion.div>

            <motion.p
              variants={item}
              dir="ltr"
              className="mt-7 text-[0.66rem] font-semibold tracking-[0.45em] text-gold-soft sm:text-[0.72rem]"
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
              <Link to="/#products" className="btn btn-outline-light w-full sm:w-auto">
                مشاهده محصولات
              </Link>
              <Link to="/#quote" className="btn btn-brand w-full sm:w-auto">
                استعلام قیمت
                <ArrowLeft className="size-4" strokeWidth={2} />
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
