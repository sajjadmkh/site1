import { useId, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { products } from '../data/products';
import { site } from '../data/site';

type Variant = 'quote' | 'contact';
type Errors = Partial<Record<'name' | 'phone' | 'email' | 'message', string>>;

const emptyValues = {
  name: '',
  phone: '',
  email: '',
  product: products[0]?.name ?? 'سایر سنگ‌ها',
  message: '',
};

const toLatinDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

export function InquiryForm({ variant = 'quote' }: { variant?: Variant }) {
  const fieldId = useId();
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const isQuote = variant === 'quote';

  const update = (key: keyof typeof emptyValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (values.name.trim().length < 3) {
      next.name = 'نام و نام خانوادگی را کامل وارد کنید.';
    }

    const phone = toLatinDigits(values.phone).replace(/[\s-]/g, '');
    if (!/^(?:\+98|0098|0)?9\d{9}$/.test(phone)) {
      next.phone = 'شماره تماس معتبر وارد کنید. نمونه: ۰۹۱۲۱۲۳۴۵۶۷';
    }

    if (!isQuote) {
      if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        next.email = 'ایمیل وارد شده معتبر نیست.';
      }
      if (values.message.trim().length < 10) {
        next.message = 'متن پیام را کامل‌تر بنویسید.';
      }
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[3px] border border-gold/35 bg-gold/[0.06] p-6 sm:p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-gold/15">
          <CheckCircle2 className="size-6 text-gold" strokeWidth={1.7} />
        </span>
        <p className="mt-4 text-base font-bold text-brown">درخواست شما ثبت شد</p>
        <p className="mt-2 text-sm leading-relaxed text-brown/65">
          کارشناسان سنگبری فروردین در اولین فرصت کاری با شما تماس می‌گیرند. برای پیگیری سریع‌تر
          می‌توانید از واتساپ هم استفاده کنید.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-dark h-11 px-5 text-[0.85rem]"
          >
            <MessageCircle className="size-4 text-gold" strokeWidth={1.7} />
            پیگیری در واتساپ
          </a>
          <button
            type="button"
            onClick={() => {
              setValues(emptyValues);
              setErrors({});
              setSubmitted(false);
            }}
            className="text-sm text-brown/55 underline underline-offset-4 transition-colors hover:text-brown"
          >
            ارسال درخواست جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="field-label" htmlFor={`${fieldId}-name`}>
          نام و نام خانوادگی
        </label>
        <input
          id={`${fieldId}-name`}
          name="name"
          type="text"
          autoComplete="name"
          className="field-input"
          placeholder="مثلاً علی رضایی"
          value={values.name}
          onChange={(event) => update('name', event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${fieldId}-name-error` : undefined}
          required
        />
        {errors.name && (
          <p id={`${fieldId}-name-error`} className="field-error">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label className="field-label" htmlFor={`${fieldId}-phone`}>
          شماره تماس
        </label>
        <input
          id={`${fieldId}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className="field-input"
          placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷"
          value={values.phone}
          onChange={(event) => update('phone', event.target.value)}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${fieldId}-phone-error` : undefined}
          required
        />
        {errors.phone && (
          <p id={`${fieldId}-phone-error`} className="field-error">
            {errors.phone}
          </p>
        )}
      </div>

      {isQuote ? (
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={`${fieldId}-product`}>
            محصول موردنظر
          </label>
          <select
            id={`${fieldId}-product`}
            name="product"
            className="field-input"
            value={values.product}
            onChange={(event) => update('product', event.target.value)}
          >
            {products.map((product) => (
              <option key={product.slug} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value="سایر سنگ‌ها">سایر سنگ‌ها</option>
          </select>
        </div>
      ) : (
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={`${fieldId}-email`}>
            ایمیل <span className="font-normal text-brown/40">(اختیاری)</span>
          </label>
          <input
            id={`${fieldId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            className="field-input text-start"
            placeholder="name@example.com"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldId}-email-error` : undefined}
          />
          {errors.email && (
            <p id={`${fieldId}-email-error`} className="field-error">
              {errors.email}
            </p>
          )}
        </div>
      )}

      <div className="sm:col-span-2">
        <label className="field-label" htmlFor={`${fieldId}-message`}>
          توضیحات {isQuote && <span className="font-normal text-brown/40">(اختیاری)</span>}
        </label>
        <textarea
          id={`${fieldId}-message`}
          name="message"
          rows={4}
          className="field-input resize-y"
          placeholder={
            isQuote
              ? 'ابعاد، ضخامت، مقدار موردنیاز و زمان تحویل پروژه...'
              : 'متن پیام شما...'
          }
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${fieldId}-message-error` : undefined}
          required={!isQuote}
        />
        {errors.message && (
          <p id={`${fieldId}-message-error`} className="field-error">
            {errors.message}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-gold w-full">
          {isQuote ? 'ثبت درخواست استعلام قیمت' : 'ارسال پیام'}
          <ArrowLeft className="size-4" strokeWidth={2} />
        </button>
        <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-brown/45">
          اطلاعات شما فقط برای پاسخ به همین درخواست استفاده می‌شود.
        </p>
      </div>
    </form>
  );
}
