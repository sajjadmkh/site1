import { products } from '../data/products';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function ProductsSection() {
  const featured = products.length === 1;

  return (
    <section id="products" className="section-pad stone-grain bg-bone">
      <div className="container-stone">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="کاتالوگ سنگ"
            title="محصولات ما"
            subtitle="تمرکز ما بر سنگ مرمریت آباده است؛ سنگی طبیعی با رگه‌های یکتا و کیفیت ماندگار."
          />
          <p className="max-w-xs text-sm leading-relaxed text-ink/55 md:text-end">
            قیمت هر سنگ بر اساس ابعاد، ضخامت و حجم سفارش تعیین می‌شود و به‌صورت عمومی اعلام
            نمی‌گردد؛ برای دریافت قیمت روز، استعلام خود را ارسال کنید.
          </p>
        </div>

        <div
          className={
            featured ? 'mt-12' : 'mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {products.map((product, index) => (
            <Reveal key={product.slug} variant="tilt" delay={index * 0.07}>
              <ProductCard product={product} featured={featured} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
