import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { getProduct, products } from '../data/products';
import { site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProduct(slug) : undefined;

  usePageMeta(
    product ? `${product.name} | سنگبری فروردین` : 'محصول یافت نشد | سنگبری فروردین',
    product?.shortDescription,
  );

  if (!product) {
    return <NotFoundPage />;
  }

  const related = products.filter((item) => item.slug !== product.slug);

  return (
    <div className="bg-bone pb-20 pt-28 sm:pt-32">
      <div className="container-stone">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-xs text-brown/50">
          <Link to="/" className="transition-colors hover:text-gold">
            خانه
          </Link>
          <ArrowLeft className="size-3" strokeWidth={2} />
          <Link to="/#products" className="transition-colors hover:text-gold">
            محصولات
          </Link>
          <ArrowLeft className="size-3" strokeWidth={2} />
          <span className="text-brown/80">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-[3px] border border-brown/10 bg-cream">
            <img
              src={product.image}
              alt={product.imageAlt}
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-[0.68rem] font-semibold tracking-[0.24em] text-gold">
              {product.category}
            </p>
            <h1 className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-black leading-[1.15] text-brown">
              {product.name}
            </h1>
            <p className="mt-5 text-[0.95rem] leading-[1.95] text-brown/70">{product.description}</p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {product.applications.map((application) => (
                <li
                  key={application}
                  className="rounded-[2px] border border-brown/12 bg-cream px-3 py-1.5 text-xs text-brown/70"
                >
                  {application}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/#quote" className="btn btn-gold">
                استعلام قیمت
                <ArrowLeft className="size-4" strokeWidth={2} />
              </Link>
              <a href={site.phoneHref} className="btn btn-outline-dark">
                <Phone className="size-4 text-gold" strokeWidth={1.7} />
                تماس با کارخانه
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-brown/45">
              قیمت این محصول به ابعاد، ضخامت و حجم سفارش وابسته است و به‌صورت عمومی اعلام نمی‌شود.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="text-xl font-black text-brown">مشخصات فنی</h2>
            <dl className="mt-5 divide-y divide-brown/10 border-y border-brown/10">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-start justify-between gap-6 py-3.5">
                  <dt className="shrink-0 text-sm text-brown/50">{spec.label}</dt>
                  <dd className="text-end text-sm font-medium text-brown">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="text-xl font-black text-brown">مزیت‌های این سنگ</h2>
            <ul className="mt-5 space-y-3">
              {product.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-[3px] border border-brown/10 bg-cream/60 px-4 py-3.5 text-sm text-brown/75"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2} />
                  {highlight}
                </li>
              ))}
            </ul>

            {related.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm font-bold text-brown">سایر محصولات</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/products/${item.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-brown/15 px-4 text-sm text-brown/70 transition-colors hover:border-gold hover:text-brown"
                    >
                      {item.name}
                      <ArrowLeft className="size-3.5" strokeWidth={2} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-[3px] border border-brown/10 bg-cream p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-lg font-bold text-brown">نیاز به مشاوره برای انتخاب سنگ دارید؟</p>
            <p className="mt-2 text-sm text-brown/60">
              کارشناسان ما برای انتخاب سنگ مناسب پروژه شما در دسترس هستند.
            </p>
          </div>
          <Link to="/#contact" className="btn btn-gold shrink-0">
            ارتباط با ما
            <ArrowRight className="size-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  );
}
