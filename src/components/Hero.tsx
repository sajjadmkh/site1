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
 * a media layer (currently a photograph, later a WebGL canvas) sits behind a
 * copy layer and a scroll indicator. Swapping the media layer for Three.js
 * will not require touching the layout.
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
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-charcoal"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduceMotion ? undefined : { y: mediaY, scale: mediaScale }}
      >
        <img
          src="/images/hero-wide.webp"
          alt="بلوک‌های سنگ مرمریت در محوطه معدن با کوهستان در پس‌زمینه"
          width={2048}
          height={1152}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/25 to-charcoal/60" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bone via-bone/45 to-transparent" />
      </motion.div>

      <div className="container-stone relative z-10 pb-36 pt-28 md:pb-44 md:pt-32">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          style={reduceMotion ? undefined : { y: copyY }}
        >
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p
              variants={item}
              dir="ltr"
              className="text-[0.68rem] font-semibold tracking-[0.45em] text-gold-soft sm:text-[0.75rem]"
            >
              FARVARDIN STONE FACTORY
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-7 text-[clamp(2.6rem,8.5vw,6.8rem)] leading-[1.08] text-bone [text-shadow:0_6px_44px_rgba(18,20,22,0.5)]"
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
              {site.intro}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link to="/#quote" className="btn btn-gold w-full sm:w-auto">
                درخواست استعلام قیمت
                <ArrowLeft className="size-4" strokeWidth={2} />
              </Link>
              <Link to="/#products" className="btn btn-outline-light w-full sm:w-auto">
                مشاهده محصولات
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
            className="absolute inset-x-0 top-0 h-6 bg-gold"
            animate={reduceMotion ? undefined : { y: [-24, 60] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  );
}
