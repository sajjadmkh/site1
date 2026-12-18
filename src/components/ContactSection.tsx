import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { site } from '../data/site';
import { InquiryForm } from './InquiryForm';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type ContactCard = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const contactCards: ContactCard[] = [
  {
    icon: MapPin,
    label: 'نشانی کارخانه',
    value: site.address,
    href: site.mapLink,
    external: true,
  },
  { icon: Phone, label: 'تلفن تماس', value: site.phoneLabel, href: site.phoneHref },
  {
    icon: MessageCircle,
    label: 'واتساپ',
    value: site.whatsappLabel,
    href: site.whatsappHref,
    external: true,
  },
  { icon: Clock, label: 'ساعات کاری', value: site.hours },
];

export function ContactSection() {
  return (
    <section id="contact" className="section-pad bg-sand">
      <div className="container-stone">
        <SectionHeading
          eyebrow="ارتباط با ما"
          title="تماس با ما"
          subtitle="برای مشاوره، بازدید از کارخانه یا دریافت قیمت روز، با ما در ارتباط باشید."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card, index) => {
            const content = (
              <>
                <span className="flex size-10 items-center justify-center rounded-[2px] border border-gold/30 bg-gold/[0.07]">
                  <card.icon className="size-4.5 text-gold" strokeWidth={1.5} />
                </span>
                <span className="mt-4 block text-[0.7rem] font-semibold tracking-[0.14em] text-ink/45">
                  {card.label}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink">{card.value}</span>
              </>
            );

            const cardClass =
              'block rounded-[3px] border border-ink/10 bg-bone p-5 transition-colors duration-300 hover:border-gold/45';

            return (
              <Reveal key={card.label} variant="tilt" delay={index * 0.05}>
                {card.href ? (
                  <a
                    href={card.href}
                    {...(card.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className={cardClass}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={cardClass}>{content}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14">
          <div
            id="quote"
            className="grid scroll-mt-28 overflow-hidden rounded-[3px] border border-ink/10 bg-bone lg:grid-cols-2"
          >
            <div className="relative order-first min-h-[18rem] overflow-hidden lg:order-last lg:min-h-full">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-1 bg-brand"
              />
              <img
                src="/images/real/slabs-2.webp"
                alt="اسلب‌های صیقلی سنگ مرمریت آباده در کارخانه فروردین"
                loading="lazy"
                decoding="async"
                width={1400}
                height={933}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10" />
              <div className="absolute inset-x-6 bottom-7 sm:inset-x-9">
                <p className="text-[0.65rem] font-semibold tracking-[0.3em] text-gold-soft">
                  FARVARDIN STONE
                </p>
                <p className="mt-3 max-w-xs text-lg font-bold leading-relaxed text-bone">
                  «اصالت در دل سنگ»
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-bone/65">
                  مشاوره تخصصی انتخاب سنگ، پیش از سفارش.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-9 lg:p-10">
              <p className="eyebrow">استعلام قیمت</p>
              <h3 className="mt-4 text-2xl font-black text-ink">درخواست استعلام قیمت</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                مشخصات موردنیاز پروژه را وارد کنید؛ قیمت روز و زمان تحویل برای شما ارسال می‌شود.
              </p>
              <div className="mt-7">
                <InquiryForm variant="quote" />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="overflow-hidden rounded-[3px] border border-ink/10 bg-bone">
            <div className="relative h-full min-h-[22rem]">
              <iframe
                src={site.mapEmbed}
                title="موقعیت کارخانه سنگبری فروردین روی نقشه"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 end-4 inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-bone/95 px-4 text-xs font-semibold text-ink shadow-lg backdrop-blur transition-colors hover:bg-bone"
              >
                <MapPin className="size-4 text-gold" strokeWidth={1.6} />
                مسیریابی به کارخانه
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-[3px] border border-ink/10 bg-bone p-6 sm:p-9">
            <p className="eyebrow">ارسال پیام</p>
            <h3 className="mt-4 text-2xl font-black text-ink">فرم تماس با ما</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">
              سؤال یا درخواست همکاری دارید؟ پیام خود را بنویسید.
            </p>
            <div className="mt-7">
              <InquiryForm variant="contact" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
