import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { navItems, site } from '../data/site';
import { LogoFull } from './Logo';

const persianYear = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink-deep text-bone">
      <div aria-hidden="true" className="h-1 w-full bg-brand" />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 w-full text-bone/[0.04]"
      >
        <path
          fill="currentColor"
          d="M0 240V150l150-58 140 74 170-104 150 92 160-66 190 104 180-88 160 70 140-46v112z"
        />
        <path
          fill="currentColor"
          opacity="0.7"
          d="M0 240V196l210-52 170 46 220-64 180 54 210-40 230 62 220-38v76z"
        />
      </svg>

      <div className="container-stone relative pb-8 pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr]">
          <div>
            <LogoFull className="h-16 sm:h-20" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/60">
              سنگبری فروردین، تولیدکننده سنگ مرمریت آباده برای پروژه‌های ساختمانی؛ با تمرکز بر
              کیفیت، اصالت و همکاری ماندگار با فعالان صنعت ساختمان.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.28em] text-beige/80">
              <span aria-hidden="true" className="h-px w-6 bg-brand" />
              {site.tagline}
            </p>
          </div>

          <nav aria-label="لینک‌های فوتر">
            <h2 className="text-[0.72rem] font-semibold tracking-[0.22em] text-beige/50">
              دسترسی سریع
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-bone/70 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.72rem] font-semibold tracking-[0.22em] text-beige/50">
              اطلاعات تماس
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-bone/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.6} />
                <span className="leading-relaxed">{site.address}</span>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-gold"
                >
                  <Phone className="size-4 shrink-0 text-gold" strokeWidth={1.6} />
                  <span dir="ltr">{site.phoneLabel}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-gold"
                >
                  <MessageCircle className="size-4 shrink-0 text-gold" strokeWidth={1.6} />
                  <span dir="ltr">{site.whatsappLabel}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-gold"
                >
                  <Mail className="size-4 shrink-0 text-gold" strokeWidth={1.6} />
                  <span dir="ltr">{site.email}</span>
                </a>
              </li>
            </ul>

            <Link to="/#quote" className="btn btn-brand mt-6 h-11 px-5 text-[0.85rem]">
              درخواست استعلام قیمت
              <ArrowLeft className="size-4" strokeWidth={2} />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-beige/12 pt-6 text-[0.72rem] text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {persianYear} سنگبری فروردین — تمامی حقوق محفوظ است.</p>
          <p>{site.address}</p>
        </div>
      </div>

      <div aria-hidden="true" className="overflow-hidden px-3 pb-4">
        <p
          dir="ltr"
          className="text-outline-brand select-none text-center text-[clamp(2.8rem,13vw,10.5rem)] font-black leading-[0.9] tracking-[-0.02em]"
        >
          FARVARDIN
        </p>
      </div>
    </footer>
  );
}
