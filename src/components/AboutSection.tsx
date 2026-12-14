import { Link } from 'react-router-dom';
import { ArrowLeft, Factory, MapPin, ShieldCheck } from 'lucide-react';
import { site } from '../data/site';
import { Reveal } from './Reveal';

const points = [
  { icon: Factory, text: 'تولید مستقیم از بلوک تا اسلب در کارخانه' },
  { icon: ShieldCheck, text: 'کنترل کیفیت در هر مرحله از برش و پرداخت' },
  { icon: MapPin, text: 'ارسال به سراسر کشور با هماهنگی پروژه' },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-charcoal text-bone">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'url(/images/marble-macro.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-l from-charcoal via-charcoal/95 to-charcoal/85"
      />

      <div className="container-stone section-pad relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-light">درباره ما</p>
            <h2 className="mt-5 text-[clamp(1.8rem,4vw,3rem)] font-black leading-[1.2] text-bone">
              درباره سنگبری فروردین
            </h2>
            <p className="mt-6 text-[0.95rem] leading-[1.9] text-bone/70 sm:text-base">
              سنگبری فروردین با تکیه بر تجربه خانوادگی در صنعت سنگ و نگاه به کیفیت و اصالت، در
              زمینه تولید و عرضه سنگ‌های ساختمانی فعالیت می‌کند. هدف ما ارائه محصولی باکیفیت و
              ایجاد همکاری مطمئن و ماندگار با فعالان صنعت ساختمان است.
            </p>
            <p className="mt-4 text-[0.95rem] leading-[1.9] text-bone/55 sm:text-base">
              کارخانه ما در شهرک صنعتی رضوانشهر اصفهان، با تمرکز بر سنگ مرمریت آباده، بلوک‌های
              منتخب را برش می‌دهد و در قالب اسلب و تایل با پرداخت سفارشی به پروژه‌ها می‌رساند.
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

          <Reveal delay={0.12} className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 border border-gold/20 sm:-inset-4"
            />
            <figure className="relative overflow-hidden">
              <img
                src="/images/factory-hall.webp"
                alt="سالن کارخانه سنگبری فروردین با اسلب‌های سنگ مرمریت"
                loading="lazy"
                decoding="async"
                width={1400}
                height={933}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent px-6 pb-5 pt-14 text-xs tracking-[0.12em] text-bone/80">
                کارخانه سنگبری فروردین — شهرک صنعتی رضوانشهر
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
