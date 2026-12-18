import { Link } from 'react-router-dom';
import { ArrowLeft, Factory, MapPin, ShieldCheck } from 'lucide-react';
import { site } from '../data/site';
import { Tilt3D } from './motion/Tilt3D';
import { Reveal } from './Reveal';

const points = [
  { icon: Factory, text: 'تولید مستقیم از بلوک تا اسلب در کارخانه' },
  { icon: ShieldCheck, text: 'کنترل کیفیت در هر مرحله از برش و پرداخت' },
  { icon: MapPin, text: 'ارسال به سراسر کشور با هماهنگی پروژه' },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink text-bone">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: 'url(/images/real/slabs-2.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-l from-ink via-ink/95 to-ink/88"
      />

      <div className="container-stone section-pad relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-light">درباره ما</p>
            <h2 className="mt-5 text-[clamp(1.8rem,4vw,3rem)] font-black leading-[1.2] text-bone">
              کارخانه سنگبری فروردین
            </h2>
            <p className="mt-6 text-[0.95rem] leading-[1.9] text-bone/72 sm:text-base">
              سنگبری فروردین با تکیه بر تجربه خانوادگی در صنعت سنگ، در شهرک صنعتی رضوانشهر
              اصفهان فعالیت می‌کند. ما بلوک‌های منتخب مرمریت آباده را در کارخانه خود برش
              می‌دهیم و در قالب اسلب و تایل با پرداخت سفارشی به پروژه‌ها می‌رسانیم.
            </p>
            <p className="mt-4 text-[0.95rem] leading-[1.9] text-bone/55 sm:text-base">
              برای ما هر سنگ پیش از آنکه یک محصول باشد، بخشی از طبیعت است؛ به همین دلیل انتخاب
              بلوک، برش و پرداخت را با دقت و حوصله انجام می‌دهیم تا نتیجه، سطحی یکدست و ماندگار
              باشد.
            </p>

            <ul className="mt-8 space-y-3.5">
              {points.map((point) => (
                <li key={point.text} className="flex items-center gap-3 text-sm text-bone/75">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-[2px] border border-gold/30 bg-gold/10">
                    <point.icon className="size-4 text-gold" strokeWidth={1.5} />
                  </span>
                  {point.text}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/#gallery" className="btn btn-outline-light h-11 px-5 text-[0.85rem]">
                مشاهده گالری کارخانه
                <ArrowLeft className="size-4" strokeWidth={2} />
              </Link>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-bone/60 underline-offset-4 transition-colors hover:text-gold hover:underline"
              >
                مسیریابی به کارخانه
              </a>
            </div>
          </Reveal>

          <Reveal variant="tilt" delay={0.12} className="relative pb-8">
            <span
              aria-hidden="true"
              className="absolute -bottom-4 -start-4 h-24 w-24 bg-brand/90 [clip-path:polygon(0_100%,100%_100%,0_0)]"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-3 border border-brand/30 sm:-inset-4"
            />
            <Tilt3D className="relative" max={6} depth={16}>
            <figure className="relative overflow-hidden rounded-[2px]">
              <img
                src="/images/real/factory-entrance.webp"
                alt="سردر کارخانه سنگبری فروردین در شهرک صنعتی رضوانشهر اصفهان"
                loading="lazy"
                decoding="async"
                width={1400}
                height={933}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-deep/85 to-transparent px-6 pb-5 pt-14 text-xs tracking-[0.1em] text-bone/85">
                سردر کارخانه سنگبری فروردین — شهرک صنعتی رضوانشهر
              </figcaption>
            </figure>
            </Tilt3D>

            <figure className="absolute -bottom-2 start-4 hidden w-40 overflow-hidden rounded-[2px] border-4 border-ink shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] sm:block lg:w-48">
              <img
                src="/images/real/factory-hall-1.webp"
                alt="سالن تولید کارخانه با اسلب‌های مرمریت آباده"
                loading="lazy"
                decoding="async"
                width={700}
                height={700}
                className="aspect-square w-full object-cover"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
